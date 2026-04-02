import { prisma } from '@/database/prisma';
import {
  executeTransaction,
  transactionValidations,
  TransactionResult,
  RollbackError,
} from '@/utils/transactionHelpers';

/**
 * Complaint Service - Handles atomic complaint and incident operations
 */

interface CreateComplaintInput {
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  batchId: string;
  userId: string;
}

/**
 * Create complaint and link to related incidents atomically
 * Transaction ensures:
 * - Complaint created
 * - Related incidents updated
 * - Complaint severity properly escalated
 */
export async function createComplaintWithIncident(
  input: CreateComplaintInput
): Promise<TransactionResult<{ complaintId: string; incidentLinked: boolean }>> {
  // Pre-validate
  const [batchExists, userExists] = await Promise.all([
    transactionValidations.batchExists(input.batchId),
    transactionValidations.userExists(input.userId),
  ]);

  if (!batchExists) {
    return {
      success: false,
      error: 'Batch not found',
    };
  }

  if (!userExists) {
    return {
      success: false,
      error: 'User not found',
    };
  }

  return executeTransaction(async (tx) => {
    // Step 1: Get batch and supplier info
    const batch = await tx.foodBatch.findUnique({
      where: { id: input.batchId },
      include: { supplier: true },
    });

    if (!batch) {
      throw new RollbackError('Batch not found');
    }

    // Step 2: Create complaint
    const complaint = await tx.complaint.create({
      data: {
        title: input.title,
        description: input.description,
        severity: input.severity as any,
        status: 'open' as any,
        batchId: input.batchId,
        userId: input.userId,
      },
    });

    console.log('✅ Complaint created:', complaint.id);

    // Step 3: Check if related incident exists or create new one
    let incident = await tx.incident.findFirst({
      where: {
        supplierId: batch.supplierId,
        status: { in: ['open', 'investigating'] },
      },
      orderBy: { createdAt: 'desc' },
    });

    // If no related incident exists and severity is high/critical, create one
    if (!incident && (input.severity === 'high' || input.severity === 'critical')) {
      incident = await tx.incident.create({
        data: {
          title: `Incident from complaint: ${input.title}`,
          description: `Related batch: ${batch.batchId}\n\nComplaint: ${input.description}`,
          severity: input.severity as any,
          status: 'investigating' as any,
          supplierId: batch.supplierId,
        },
      });

      console.log('✅ Incident created and linked');
    }

    // Step 4: Link complaint to incident if exists
    if (incident) {
      await tx.complaint.update({
        where: { id: complaint.id },
        data: {
          incidentId: incident.id,
        },
      });

      // Update incident severity if complaint has higher severity
      if (
        (incident.severity === 'low' && input.severity !== 'low') ||
        (incident.severity === 'medium' &&
          (input.severity === 'high' || input.severity === 'critical')) ||
        (incident.severity === 'high' && input.severity === 'critical')
      ) {
        await tx.incident.update({
          where: { id: incident.id },
          data: {
            severity: input.severity as any,
          },
        });

        console.log(`✅ Incident severity escalated to ${input.severity}`);
      }

      console.log('✅ Complaint linked to incident');
    }

    return {
      complaintId: complaint.id,
      incidentLinked: !!incident,
    };
  });
}

/**
 * Resolve complaint and optionally close related incident atomically
 */
export async function resolveComplaint(
  complaintId: string,
  resolutionNotes: string,
  closeIncident: boolean = false
): Promise<TransactionResult<{ complaintId: string; incidentClosed: boolean }>> {
  return executeTransaction(async (tx) => {
    // Step 1: Get complaint and incident
    const complaint = await tx.complaint.findUnique({
      where: { id: complaintId },
    });

    if (!complaint) {
      throw new RollbackError('Complaint not found');
    }

    // Step 2: Resolve complaint
    const resolved = await tx.complaint.update({
      where: { id: complaintId },
      data: {
        status: 'resolved' as any,
        resolvedAt: new Date(),
      },
    });

    console.log('✅ Complaint resolved');

    // Step 3: Handle incident
    let incidentClosed = false;

    if (complaint.incidentId && closeIncident) {
      const incident = await tx.incident.findUnique({
        where: { id: complaint.incidentId },
        include: { complaints: true },
      });

      if (incident) {
        // Check if all related complaints are resolved
        const unresolvedComplaints = incident.complaints.filter(
          (c) => c.status !== 'resolved' && c.id !== complaintId
        );

        if (unresolvedComplaints.length === 0) {
          await tx.incident.update({
            where: { id: incident.id },
            data: {
              status: 'closed' as any,
              resolvedAt: new Date(),
            },
          });

          console.log('✅ Related incident closed (all complaints resolved)');
          incidentClosed = true;
        }
      }
    }

    return {
      complaintId: resolved.id,
      incidentClosed,
    };
  });
}

/**
 * Escalate complaint to higher severity and update incident
 */
export async function escalateComplaint(
  complaintId: string,
  newSeverity: 'low' | 'medium' | 'high' | 'critical'
): Promise<TransactionResult<{ complaintId: string; newSeverity: string }>> {
  return executeTransaction(async (tx) => {
    const complaint = await tx.complaint.findUnique({
      where: { id: complaintId },
    });

    if (!complaint) {
      throw new RollbackError('Complaint not found');
    }

    const severityOrder = { low: 0, medium: 1, high: 2, critical: 3 };
    const currentLevel = severityOrder[complaint.severity as keyof typeof severityOrder];
    const newLevel = severityOrder[newSeverity as keyof typeof severityOrder];

    if (newLevel <= currentLevel) {
      throw new RollbackError(
        `Cannot escalate to ${newSeverity} - current severity is ${complaint.severity}`
      );
    }

    // Update complaint
    await tx.complaint.update({
      where: { id: complaintId },
      data: {
        severity: newSeverity as any,
        status: 'investigating' as any,
      },
    });

    console.log(`✅ Complaint escalated to ${newSeverity}`);

    // Update related incident if exists
    if (complaint.incidentId) {
      const incident = await tx.incident.findUnique({
        where: { id: complaint.incidentId },
      });

      if (incident) {
        const incidentSeverityOrder = {
          low: 0,
          medium: 1,
          high: 2,
          critical: 3,
        };
        const incidentLevel =
          incidentSeverityOrder[incident.severity as keyof typeof incidentSeverityOrder];

        if (newLevel > incidentLevel) {
          await tx.incident.update({
            where: { id: incident.id },
            data: {
              severity: newSeverity as any,
            },
          });

          console.log('✅ Related incident severity updated');
        }
      }
    }

    return {
      complaintId,
      newSeverity,
    };
  });
}

/**
 * Trace complaint to supplier and affected batches atomically
 */
export async function traceComplaintSource(
  complaintId: string
): Promise<
  TransactionResult<{
    complaintId: string;
    supplierId: string;
    batchId: string;
    affectedCount: number;
  }>
> {
  return executeTransaction(async (tx) => {
    const complaint = await tx.complaint.findUnique({
      where: { id: complaintId },
      include: { batch: { include: { supplier: true } } },
    });

    if (!complaint || !complaint.batch) {
      throw new RollbackError('Complaint or related batch not found');
    }

    const supplier = complaint.batch.supplier;

    // Find other batches from same supplier in last 7 days
    const affectedBatches = await tx.foodBatch.findMany({
      where: {
        supplierId: supplier.id,
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
    });

    // Flag supplier for inspection
    await tx.supplier.update({
      where: { id: supplier.id },
      data: {
        status: 'flagged' as any,
        lastInspection: new Date(),
      },
    });

    console.log(`✅ Supplier flagged for inspection - ${affectedBatches.length} related batches found`);

    return {
      complaintId,
      supplierId: supplier.id,
      batchId: complaint.batch.id,
      affectedCount: affectedBatches.length,
    };
  });
}
