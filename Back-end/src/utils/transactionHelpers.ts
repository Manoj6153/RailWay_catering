import { prisma } from '@/database/prisma';
import { Prisma } from '../generated/prisma';

/**
 * Transaction result wrapper for consistent error handling
 */
export interface TransactionResult<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * Execute a transaction with automatic rollback on error
 * @param callback Transaction callback function
 * @param timeout Transaction timeout in milliseconds (default: 10000)
 * @returns TransactionResult with data or error
 */
export async function executeTransaction<T>(
  callback: (tx: Prisma.TransactionClient) => Promise<T>,
  timeout: number = 10000
): Promise<TransactionResult<T>> {
  try {
    const data = await prisma.$transaction(callback, {
      timeout,
      maxWait: timeout,
    });

    return {
      success: true,
      data,
      message: 'Transaction completed successfully',
    };
  } catch (error) {
    console.error('❌ Transaction failed:', error);

    // Detect if error is due to constraint violation
    const errorMessage = error instanceof Error ? error.message : String(error);
    const isConstraintError = errorMessage.includes('unique');

    return {
      success: false,
      error: errorMessage,
      message: isConstraintError
        ? 'Constraint violation - data may already exist'
        : 'Transaction failed - all changes rolled back',
    };
  }
}

/**
 * Retry transaction on failure (exponential backoff)
 */
export async function retryTransaction<T>(
  callback: (tx: Prisma.TransactionClient) => Promise<T>,
  maxRetries: number = 3,
  baseDelay: number = 100
): Promise<TransactionResult<T>> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      const result = await executeTransaction(callback);
      if (result.success) {
        return result;
      }
      lastError = new Error(result.error);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error));
    }

    if (attempt < maxRetries - 1) {
      const delay = baseDelay * Math.pow(2, attempt);
      console.log(`⏳ Retrying in ${delay}ms (attempt ${attempt + 1}/${maxRetries})...`);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  return {
    success: false,
    error: lastError?.message || 'Transaction failed after all retries',
    message: `All ${maxRetries} transaction attempts failed`,
  };
}

/**
 * Log transaction timing for performance monitoring
 */
export async function transactionWithTiming<T>(
  callback: (tx: Prisma.TransactionClient) => Promise<T>,
  operationName: string = 'Transaction'
): Promise<TransactionResult<T>> {
  const startTime = performance.now();
  const result = await executeTransaction(callback);
  const duration = performance.now() - startTime;

  console.log(`⏱️  ${operationName} completed in ${duration.toFixed(2)}ms`);

  return result;
}

/**
 * Batch execute multiple operations within a single transaction
 */
export async function batchTransaction<T>(
  operations: Array<(tx: Prisma.TransactionClient) => Promise<any>>,
  operationName: string = 'Batch Operation'
): Promise<TransactionResult<any[]>> {
  return executeTransaction(async (tx) => {
    return Promise.all(operations.map((op) => op(tx)));
  });
}

/**
 * RollbackError to explicitly trigger transaction rollback
 */
export class RollbackError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'RollbackError';
  }
}

/**
 * Validations to prevent transaction failures
 */
export const transactionValidations = {
  /**
   * Check if email is unique before creating user
   */
  isEmailUnique: async (email: string, excludeId?: string): Promise<boolean> => {
    const existing = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
    if (existing && (!excludeId || existing.id !== excludeId)) {
      return false;
    }
    return true;
  },

  /**
   * Check if supplier ID is unique
   */
  isSupplierIdUnique: async (supplierId: string, excludeId?: string): Promise<boolean> => {
    const existing = await prisma.supplier.findUnique({
      where: { supplierId },
    });
    if (existing && (!excludeId || existing.id !== excludeId)) {
      return false;
    }
    return true;
  },

  /**
   * Check if batch ID is unique
   */
  isBatchIdUnique: async (batchId: string, excludeId?: string): Promise<boolean> => {
    const existing = await prisma.foodBatch.findUnique({
      where: { batchId },
    });
    if (existing && (!excludeId || existing.id !== excludeId)) {
      return false;
    }
    return true;
  },

  /**
   * Validate user exists
   */
  userExists: async (userId: string): Promise<boolean> => {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });
    return !!user;
  },

  /**
   * Validate supplier exists
   */
  supplierExists: async (supplierId: string): Promise<boolean> => {
    const supplier = await prisma.supplier.findUnique({
      where: { id: supplierId },
    });
    return !!supplier;
  },

  /**
   * Validate batch exists
   */
  batchExists: async (batchId: string): Promise<boolean> => {
    const batch = await prisma.foodBatch.findUnique({
      where: { id: batchId },
    });
    return !!batch;
  },
};
