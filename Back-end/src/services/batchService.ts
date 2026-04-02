import { prisma } from '@/database/prisma';
import {
  executeTransaction,
  transactionValidations,
  TransactionResult,
  RollbackError,
} from '@/utils/transactionHelpers';

/**
 * Batch Service - Handles atomic batch operations with transactions
 */

interface CreateBatchInput {
  batchId: string;
  supplierId: string;
  kitchenName: string;
  foodItems: string[];
  prepTime: Date;
  expiryTime: Date;
  temperature: number;
  humidity: number;
}

/**
 * Create food batch with QR code and initial tracking event atomically
 * Transaction ensures:
 * - FoodBatch created
 * - BatchQRCode created
 * - Initial BatchTracking event created
 * All succeed together or all rollback
 */
export async function createBatchWithQRAndTracking(
  input: CreateBatchInput,
  qrCode: string,
  qrImagePath: string,
  staffName?: string
): Promise<
  TransactionResult<{
    batchId: string;
    qrCode: string;
    trackingId: string;
  }>
> {
  // Pre-validate
  const [batchIdUnique, supplierExists] = await Promise.all([
    transactionValidations.isBatchIdUnique(input.batchId),
    transactionValidations.supplierExists(input.supplierId),
  ]);

  if (!batchIdUnique) {
    return {
      success: false,
      error: 'Batch ID already exists',
    };
  }

  if (!supplierExists) {
    return {
      success: false,
      error: 'Supplier not found',
    };
  }

  return executeTransaction(async (tx) => {
    // Step 1: Create batch
    const batch = await tx.foodBatch.create({
      data: {
        batchId: input.batchId,
        supplierId: input.supplierId,
        kitchenName: input.kitchenName,
        foodItems: input.foodItems,
        prepTime: input.prepTime,
        expiryTime: input.expiryTime,
        temperature: input.temperature,
        humidity: input.humidity,
        status: 'prepared' as any,
      },
    });

    console.log('✅ Batch created:', batch.batchId);

    // Step 2: Create QR code
    const qrRecord = await tx.batchQRCode.create({
      data: {
        code: qrCode,
        qrImagePath,
        batchId: batch.id,
      },
    });

    console.log('✅ QR code generated:', qrCode);

    // Step 3: Create initial tracking event
    const tracking = await tx.batchTracking.create({
      data: {
        batchId: batch.id,
        event: 'Batch Prepared',
        location: input.kitchenName,
        staffName: staffName || 'System',
        temperature: input.temperature,
        humidity: input.humidity,
        notes: 'Initial batch preparation',
      },
    });

    console.log('✅ Initial tracking event created');

    return {
      batchId: batch.id,
      qrCode: qrRecord.code,
      trackingId: tracking.id,
    };
  });
}

/**
 * Update batch status and add tracking event atomically
 * Ensures batch and tracking stay in sync
 */
export async function updateBatchStatusWithTracking(
  batchId: string,
  newStatus: string,
  location: string,
  temperature: number,
  humidity: number,
  staffName?: string,
  notes?: string
): Promise<
  TransactionResult<{
    batchId: string;
    newStatus: string;
    trackingId: string;
  }>
> {
  return executeTransaction(async (tx) => {
    // Step 1: Validate batch exists and get current status
    const batch = await tx.foodBatch.findUnique({
      where: { id: batchId },
    });

    if (!batch) {
      throw new RollbackError('Batch not found');
    }

    // Validate status values
    const validStatuses = [
      'prepared',
      'quality_check',
      'dispatched',
      'in_transit',
      'received',
      'expired',
      'discarded',
    ];
    if (!validStatuses.includes(newStatus)) {
      throw new RollbackError(`Invalid status: ${newStatus}`);
    }

    // Validate expiry
    if (batch.expiryTime < new Date() && newStatus !== 'expired') {
      throw new RollbackError('Batch is expired - cannot update to non-expired status');
    }

    // Step 2: Update batch status
    const updated = await tx.foodBatch.update({
      where: { id: batchId },
      data: {
        status: newStatus as any,
      },
    });

    console.log(`✅ Batch status updated: ${batch.status} → ${newStatus}`);

    // Step 3: Add tracking event
    const tracking = await tx.batchTracking.create({
      data: {
        batchId: batch.id,
        event: newStatus.toUpperCase().replace(/_/g, ' '),
        location,
        temperature,
        humidity,
        staffName: staffName || 'System',
        notes,
      },
    });

    console.log('✅ Tracking event logged');

    return {
      batchId: batch.id,
      newStatus: updated.status,
      trackingId: tracking.id,
    };
  });
}

/**
 * Quality check batch atomically
 * Updates status and records temperature/humidity readings
 */
export async function qualityCheckBatch(
  batchId: string,
  temperature: number,
  humidity: number,
  passed: boolean,
  notes: string
): Promise<TransactionResult<{ batchId: string; passed: boolean }>> {
  return executeTransaction(async (tx) => {
    const batch = await tx.foodBatch.findUnique({
      where: { id: batchId },
    });

    if (!batch) {
      throw new RollbackError('Batch not found');
    }

    if (batch.status !== 'prepared') {
      throw new RollbackError(`Batch must be in 'prepared' status, currently: ${batch.status}`);
    }

    // Update batch with readings
    const updated = await tx.foodBatch.update({
      where: { id: batchId },
      data: {
        temperature,
        humidity,
        status: passed ? ('quality_check' as any) : ('discarded' as any),
      },
    });

    // Log quality check event
    await tx.batchTracking.create({
      data: {
        batchId: batch.id,
        event: passed ? 'Quality Check Passed' : 'Quality Check Failed',
        location: batch.kitchenName,
        temperature,
        humidity,
        staffName: 'QA Inspector',
        notes,
      },
    });

    console.log(`✅ Quality check ${passed ? 'passed' : 'failed'}`);

    return {
      batchId: batch.id,
      passed,
    };
  });
}

/**
 * Dispatch batch atomically
 * Validates readiness and creates dispatch tracking
 */
export async function dispatchBatch(
  batchId: string,
  destination: string,
  dispatchedBy: string
): Promise<TransactionResult<{ batchId: string; dispatchTime: Date }>> {
  return executeTransaction(async (tx) => {
    const batch = await tx.foodBatch.findUnique({
      where: { id: batchId },
    });

    if (!batch) {
      throw new RollbackError('Batch not found');
    }

    // Quality check must be done first
    if (batch.status !== 'quality_check') {
      throw new RollbackError(
        'Batch must complete quality check before dispatch'
      );
    }

    // Verify not expired
    if (batch.expiryTime < new Date()) {
      throw new RollbackError('Cannot dispatch expired batch');
    }

    // Update status
    const updated = await tx.foodBatch.update({
      where: { id: batchId },
      data: {
        status: 'dispatched' as any,
      },
    });

    // Log dispatch
    const tracking = await tx.batchTracking.create({
      data: {
        batchId: batch.id,
        event: 'Dispatched',
        location: batch.kitchenName,
        temperature: batch.temperature,
        humidity: batch.humidity,
        staffName: dispatchedBy,
        notes: `Dispatched to ${destination}`,
      },
    });

    console.log('✅ Batch dispatched successfully');

    return {
      batchId: batch.id,
      dispatchTime: tracking.timestamp,
    };
  });
}
