import { prisma } from '@/database/prisma';

/**
 * Query Optimization Service
 * Demonstrates best practices: selective fields, pagination, batch operations
 */

/**
 * Find suppliers by status efficiently with pagination
 * Selects only necessary fields to reduce data transfer
 */
export async function findSuppliersByStatus(
  status: string,
  page: number = 1,
  pageSize: number = 10
) {
  const skip = (page - 1) * pageSize;

  const [suppliers, total] = await Promise.all([
    prisma.supplier.findMany({
      where: { status: status as any },
      select: {
        id: true,
        supplierId: true,
        name: true,
        location: true,
        hygieneScore: true,
        status: true,
        createdAt: true,
      },
      orderBy: { hygieneScore: 'desc' },
      skip,
      take: pageSize,
    }),
    prisma.supplier.count({
      where: { status: status as any },
    }),
  ]);

  const totalPages = Math.ceil(total / pageSize);

  console.log(`📊 Found ${total} suppliers (page ${page}/${totalPages})`);

  return {
    suppliers,
    pagination: {
      total,
      page,
      pageSize,
      totalPages,
    },
  };
}

/**
 * Get batch tracking timeline efficiently
 * Uses include for relationships instead of separate queries
 */
export async function getBatchTrackingTimeline(batchId: string) {
  console.time('getBatchTrackingTimeline');

  const batch = await prisma.foodBatch.findUnique({
    where: { id: batchId },
    select: {
      id: true,
      batchId: true,
      status: true,
      kitchenName: true,
      temperature: true,
      humidity: true,
      createdAt: true,
      tracking: {
        select: {
          id: true,
          event: true,
          timestamp: true,
          location: true,
          temperature: true,
          humidity: true,
          staffName: true,
          notes: true,
        },
        orderBy: { timestamp: 'asc' },
      },
    },
  });

  console.timeEnd('getBatchTrackingTimeline');
  return batch;
}

/**
 * Batch create complaints efficiently
 * Uses createMany for bulk inserts
 */
export async function createMultipleComplaints(
  complaints: Array<{
    title: string;
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    batchId: string;
    userId: string;
  }>
) {
  console.time('createMultipleComplaints');

  const created = await prisma.complaint.createMany({
    data: complaints.map((c) => ({
      ...c,
      status: 'open' as any,
    })),
  });

  console.timeEnd('createMultipleComplaints');
  console.log(`✅ Created ${created.count} complaints in batch`);

  return created;
}

/**
 * Get incidents with related data efficiently
 * Uses strategic includes and pagination
 */
export async function getIncidentsWithComplaints(
  status?: string,
  page: number = 1,
  pageSize: number = 10
) {
  const skip = (page - 1) * pageSize;
  const where = status ? { status: status as any } : undefined;

  const [incidents, total] = await Promise.all([
    prisma.incident.findMany({
      where,
      select: {
        id: true,
        title: true,
        description: true,
        status: true,
        severity: true,
        createdAt: true,
        supplier: {
          select: {
            id: true,
            name: true,
            supplierId: true,
            status: true,
          },
        },
        complaints: {
          select: {
            id: true,
            title: true,
            status: true,
            severity: true,
            submittedAt: true,
          },
          take: 5, // Limit related complaints per incident
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize,
    }),
    prisma.incident.count({ where }),
  ]);

  return {
    incidents,
    pagination: {
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}

/**
 * Get high-temperature batches for monitoring
 * Uses optimized query with date filtering
 */
export async function getHighTemperatureBatches(
  temperatureThreshold: number = 15,
  hours: number = 24
) {
  console.time('getHighTemperatureBatches');

  const cutoffDate = new Date(Date.now() - hours * 60 * 60 * 1000);

  const batches = await prisma.foodBatch.findMany({
    where: {
      temperature: { gt: temperatureThreshold },
      createdAt: { gte: cutoffDate },
      status: { in: ['in_transit', 'received'] },
    },
    select: {
      id: true,
      batchId: true,
      status: true,
      temperature: true,
      humidity: true,
      createdAt: true,
      supplier: {
        select: {
          id: true,
          name: true,
          hygieneScore: true,
        },
      },
    },
    orderBy: { temperature: 'desc' },
    take: 20,
  });

  console.timeEnd('getHighTemperatureBatches');
  console.log(`🌡️  Found ${batches.length} high-temperature batches`);

  return batches;
}

/**
 * Update multiple supplier statuses atomically
 * Uses updateMany for batch updates
 */
export async function updateSupplierStatuses(
  supplierIds: string[],
  newStatus: 'active' | 'flagged' | 'suspended'
) {
  console.time('updateSupplierStatuses');

  const updated = await prisma.supplier.updateMany({
    where: { id: { in: supplierIds } },
    data: { status: newStatus as any },
  });

  console.timeEnd('updateSupplierStatuses');
  console.log(`✅ Updated ${updated.count} suppliers to ${newStatus}`);

  return updated;
}

/**
 * Dashboard summary - aggregated data for UI
 * Minimal data transfer, uses aggregation functions
 */
export async function getDashboardSummary(month: number, year: number) {
  console.time('getDashboardSummary');

  const [activeSuppliers, batchesLastMonth, openComplaints, incidents] = await Promise.all([
    prisma.supplier.count({
      where: { status: 'active' },
    }),
    prisma.foodBatch.count({
      where: {
        createdAt: {
          gte: new Date(year, month - 1, 1),
          lt: new Date(year, month, 1),
        },
      },
    }),
    prisma.complaint.count({
      where: { status: 'open' },
    }),
    prisma.incident.count({
      where: { status: { in: ['open', 'investigating'] } },
    }),
  ]);

  // Get average hygiene score
  const supplierScores = await prisma.supplier.findMany({
    select: { hygieneScore: true },
    where: { status: 'active' },
  });

  const avgHygieneScore =
    supplierScores.length > 0
      ? supplierScores.reduce((sum, s) => sum + s.hygieneScore, 0) / supplierScores.length
      : 0;

  console.timeEnd('getDashboardSummary');

  return {
    activeSuppliers,
    batchesLastMonth,
    openComplaints,
    openIncidents: incidents,
    averageHygieneScore: parseFloat(avgHygieneScore.toFixed(2)),
  };
}

/**
 * Search batches efficiently with combined filters
 */
export async function searchBatches(filters: {
  batchIdLike?: string;
  status?: string;
  supplierId?: string;
  minTemp?: number;
  maxTemp?: number;
  page?: number;
  pageSize?: number;
}) {
  const page = filters.page || 1;
  const pageSize = filters.pageSize || 20;
  const skip = (page - 1) * pageSize;

  const where: any = {};

  if (filters.batchIdLike) {
    where.batchId = { contains: filters.batchIdLike };
  }

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.supplierId) {
    where.supplierId = filters.supplierId;
  }

  if (filters.minTemp !== undefined || filters.maxTemp !== undefined) {
    where.temperature = {};
    if (filters.minTemp !== undefined) where.temperature.gte = filters.minTemp;
    if (filters.maxTemp !== undefined) where.temperature.lte = filters.maxTemp;
  }

  const [batches, total] = await Promise.all([
    prisma.foodBatch.findMany({
      where,
      select: {
        id: true,
        batchId: true,
        status: true,
        temperature: true,
        kitchenName: true,
        createdAt: true,
        supplier: {
          select: {
            name: true,
            hygieneScore: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
      skip,
      take: pageSize,
    }),
    prisma.foodBatch.count({ where }),
  ]);

  return {
    batches,
    pagination: {
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    },
  };
}

/**
 * Get critical issues across platform
 * Efficient aggregation for monitoring
 */
export async function getCriticalIssues() {
  console.time('getCriticalIssues');

  const [criticalComplaints, criticalIncidents, expiredBatches] = await Promise.all([
    prisma.complaint.findMany({
      where: { severity: 'critical', status: { in: ['open', 'investigating'] } },
      select: {
        id: true,
        title: true,
        submittedAt: true,
        batch: { select: { batchId: true } },
      },
      orderBy: { submittedAt: 'desc' },
      take: 10,
    }),
    prisma.incident.findMany({
      where: { severity: 'critical', status: { in: ['open', 'investigating'] } },
      select: {
        id: true,
        title: true,
        createdAt: true,
        supplier: { select: { name: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 10,
    }),
    prisma.foodBatch.findMany({
      where: {
        expiryTime: { lt: new Date() },
        status: { notIn: ['received', 'expired', 'discarded'] },
      },
      select: {
        id: true,
        batchId: true,
        expiryTime: true,
        supplier: { select: { name: true } },
      },
      orderBy: { expiryTime: 'asc' },
      take: 10,
    }),
  ]);

  console.timeEnd('getCriticalIssues');

  return {
    criticalComplaints: criticalComplaints.length,
    criticalIncidents: criticalIncidents.length,
    expiredBatches: expiredBatches.length,
    issues: {
      complaints: criticalComplaints,
      incidents: criticalIncidents,
      expired: expiredBatches,
    },
  };
}
