import { prisma } from '@/database/prisma';
import bcrypt from 'bcryptjs';
import {
  executeTransaction,
  transactionValidations,
  TransactionResult,
  RollbackError,
  transactionWithTiming,
} from '@/utils/transactionHelpers';

/**
 * Supplier Service - Handles atomic supplier operations with transactions
 */

interface CreateSupplierInput {
  name: string;
  location: string;
  supplierId: string;
  contactPerson: string;
  phone: string;
  email: string;
  password: string;
  fssaiLicensePath?: string;
  fssaiExpiryDate?: Date;
}

/**
 * Create supplier with associated user and documents atomically
 * Transaction ensures:
 * - User created successfully
 * - Supplier created successfully
 * - FSSAI document created successfully
 * All succeed together or all fail with rollback
 */
export async function createSupplierWithTransaction(
  input: CreateSupplierInput
): Promise<TransactionResult<{ supplierId: string; userId: string }>> {
  // Pre-validate to avoid unnecessary transaction attempts
  const [emailUnique, supplierIdUnique] = await Promise.all([
    transactionValidations.isEmailUnique(input.email),
    transactionValidations.isSupplierIdUnique(input.supplierId),
  ]);

  if (!emailUnique) {
    return {
      success: false,
      error: 'Email already registered',
      message: 'Email already registered - supplier creation failed',
    };
  }

  if (!supplierIdUnique) {
    return {
      success: false,
      error: 'Supplier ID already exists',
      message: 'Supplier ID already exists - supplier creation failed',
    };
  }

  return transactionWithTiming(async (tx) => {
    // Step 1: Create user with hashed password
    const hashedPassword = await bcrypt.hash(input.password, 10);

    const user = await tx.user.create({
      data: {
        name: input.contactPerson,
        email: input.email.toLowerCase(),
        password: hashedPassword,
        role: 'supplier',
      },
    });

    console.log('✅ User created:', user.email);

    // Step 2: Create supplier linked to user
    const supplier = await tx.supplier.create({
      data: {
        supplierId: input.supplierId,
        name: input.name,
        location: input.location,
        contactPerson: input.contactPerson,
        phone: input.phone,
        email: input.email,
        status: 'pending_approval',
        hygieneScore: 0,
        userId: user.id,
      },
    });

    console.log('✅ Supplier created:', supplier.supplierId);

    // Step 3: Create FSSAI document if provided
    if (input.fssaiLicensePath && input.fssaiExpiryDate) {
      const document = await tx.supplierDocument.create({
        data: {
          name: 'FSSAI License',
          filePath: input.fssaiLicensePath,
          issueDate: new Date(),
          expiryDate: input.fssaiExpiryDate,
          status: 'valid',
          supplierId: supplier.id,
        },
      });

      console.log('✅ FSSAI document created for supplier');
    }

    return {
      supplierId: supplier.id,
      userId: user.id,
    };
  }, 'Create Supplier (Atomic)');
}

/**
 * Update supplier hygiene score and last inspection atomically
 * Also logs the inspection event
 */
export async function updateSupplierInspection(
  supplierId: string,
  hygieneScore: number,
  inspectionNotes: string
): Promise<TransactionResult<{ supplierId: string; newScore: number }>> {
  return executeTransaction(async (tx) => {
    // Validate supplier exists
    const supplier = await tx.supplier.findUnique({
      where: { id: supplierId },
    });

    if (!supplier) {
      throw new RollbackError('Supplier not found');
    }

    // Validate hygiene score
    if (hygieneScore < 0 || hygieneScore > 100) {
      throw new RollbackError('Hygiene score must be between 0 and 100');
    }

    // Update supplier with new score
    const updated = await tx.supplier.update({
      where: { id: supplierId },
      data: {
        hygieneScore,
        lastInspection: new Date(),
      },
    });

    console.log(`✅ Supplier hygiene score updated: ${hygieneScore}%`);

    return {
      supplierId: updated.id,
      newScore: updated.hygieneScore,
    };
  });
}

/**
 * Change supplier status atomically with validation
 * Ensures status transitions are valid
 */
export async function changeSupplierStatus(
  supplierId: string,
  newStatus: 'active' | 'flagged' | 'suspended' | 'pending_approval',
  reason?: string
): Promise<TransactionResult<{ supplierId: string; newStatus: string }>> {
  return executeTransaction(async (tx) => {
    const supplier = await tx.supplier.findUnique({
      where: { id: supplierId },
    });

    if (!supplier) {
      throw new RollbackError('Supplier not found');
    }

    // Validate status transition
    const validTransitions: Record<string, string[]> = {
      pending_approval: ['active', 'flagged'],
      active: ['flagged', 'suspended'],
      flagged: ['active', 'suspended'],
      suspended: ['flagged', 'active'],
    };

    if (!validTransitions[supplier.status]?.includes(newStatus)) {
      throw new RollbackError(
        `Invalid status transition from ${supplier.status} to ${newStatus}`
      );
    }

    // Update status
    const updated = await tx.supplier.update({
      where: { id: supplierId },
      data: {
        status: newStatus as any,
      },
    });

    console.log(`✅ Supplier status updated: ${supplier.status} → ${newStatus}`);

    return {
      supplierId: updated.id,
      newStatus: updated.status,
    };
  });
}

/**
 * Deactivate supplier and all their batches atomically
 * Ensures data consistency when supplier is removed
 */
export async function deactivateSupplier(
  supplierId: string
): Promise<TransactionResult<{ supplierId: string; batchesAffected: number }>> {
  return executeTransaction(async (tx) => {
    const supplier = await tx.supplier.findUnique({
      where: { id: supplierId },
    });

    if (!supplier) {
      throw new RollbackError('Supplier not found');
    }

    // Mark all active batches as expired
    const batchUpdate = await tx.foodBatch.updateMany({
      where: {
        supplierId,
        status: {
          in: ['prepared', 'quality_check', 'dispatched', 'in_transit'],
        },
      },
      data: {
        status: 'expired' as any,
      },
    });

    // Update supplier status
    await tx.supplier.update({
      where: { id: supplierId },
      data: {
        status: 'suspended' as any,
      },
    });

    console.log(
      `✅ Supplier deactivated: ${batchUpdate.count} batches marked as expired`
    );

    return {
      supplierId,
      batchesAffected: batchUpdate.count,
    };
  });
}
