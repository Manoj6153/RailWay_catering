-- CreateEnum
CREATE TYPE "Role" AS ENUM ('admin', 'supplier', 'staff');

-- CreateEnum
CREATE TYPE "SupplierStatus" AS ENUM ('pending_approval', 'active', 'flagged', 'suspended');

-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('valid', 'expired', 'pending');

-- CreateEnum
CREATE TYPE "BatchStatus" AS ENUM ('prepared', 'quality_check', 'dispatched', 'in_transit', 'received', 'expired', 'discarded');

-- CreateEnum
CREATE TYPE "ComplaintStatus" AS ENUM ('open', 'investigating', 'resolved', 'dismissed');

-- CreateEnum
CREATE TYPE "Severity" AS ENUM ('low', 'medium', 'high', 'critical');

-- CreateEnum
CREATE TYPE "IncidentStatus" AS ENUM ('open', 'investigating', 'resolved', 'closed');

-- CreateTable User
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable Supplier
CREATE TABLE "Supplier" (
    "id" TEXT NOT NULL,
    "supplierId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "status" "SupplierStatus" NOT NULL DEFAULT 'pending_approval',
    "hygieneScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "contactPerson" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "registrationDate" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "lastInspection" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "Supplier_pkey" PRIMARY KEY ("id")
);

-- CreateTable SupplierDocument
CREATE TABLE "SupplierDocument" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "filePath" TEXT NOT NULL,
    "issueDate" TIMESTAMP(3) NOT NULL,
    "expiryDate" TIMESTAMP(3) NOT NULL,
    "status" "DocumentStatus" NOT NULL DEFAULT 'valid',
    "uploadedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "supplierId" TEXT NOT NULL,

    CONSTRAINT "SupplierDocument_pkey" PRIMARY KEY ("id")
);

-- CreateTable FoodBatch
CREATE TABLE "FoodBatch" (
    "id" TEXT NOT NULL,
    "batchId" TEXT NOT NULL,
    "supplierId" TEXT NOT NULL,
    "kitchenName" TEXT NOT NULL,
    "foodItems" TEXT[],
    "prepTime" TIMESTAMP(3) NOT NULL,
    "expiryTime" TIMESTAMP(3) NOT NULL,
    "status" "BatchStatus" NOT NULL DEFAULT 'prepared',
    "temperature" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "humidity" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "FoodBatch_pkey" PRIMARY KEY ("id")
);

-- CreateTable BatchQRCode
CREATE TABLE "BatchQRCode" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "qrImagePath" TEXT NOT NULL,
    "batchId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "BatchQRCode_pkey" PRIMARY KEY ("id")
);

-- CreateTable BatchTracking
CREATE TABLE "BatchTracking" (
    "id" TEXT NOT NULL,
    "event" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "location" TEXT NOT NULL,
    "staffId" TEXT,
    "staffName" TEXT,
    "temperature" DOUBLE PRECISION,
    "humidity" DOUBLE PRECISION,
    "notes" TEXT,
    "batchId" TEXT NOT NULL,

    CONSTRAINT "BatchTracking_pkey" PRIMARY KEY ("id")
);

-- CreateTable Complaint
CREATE TABLE "Complaint" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "ComplaintStatus" NOT NULL DEFAULT 'open',
    "severity" "Severity" NOT NULL DEFAULT 'medium',
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "batchId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "incidentId" TEXT,

    CONSTRAINT "Complaint_pkey" PRIMARY KEY ("id")
);

-- CreateTable Incident
CREATE TABLE "Incident" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "status" "IncidentStatus" NOT NULL DEFAULT 'open',
    "severity" "Severity" NOT NULL DEFAULT 'medium',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolvedAt" TIMESTAMP(3),
    "supplierId" TEXT NOT NULL,

    CONSTRAINT "Incident_pkey" PRIMARY KEY ("id")
);

-- CreateTable DashboardMetrics
CREATE TABLE "DashboardMetrics" (
    "id" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "totalInspections" INTEGER NOT NULL DEFAULT 0,
    "passedInspections" INTEGER NOT NULL DEFAULT 0,
    "failedInspections" INTEGER NOT NULL DEFAULT 0,
    "warningInspections" INTEGER NOT NULL DEFAULT 0,
    "totalBatches" INTEGER NOT NULL DEFAULT 0,
    "deliveredBatches" INTEGER NOT NULL DEFAULT 0,
    "expiredBatches" INTEGER NOT NULL DEFAULT 0,
    "averageHygieneScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "totalComplaints" INTEGER NOT NULL DEFAULT 0,
    "resolvedComplaints" INTEGER NOT NULL DEFAULT 0,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DashboardMetrics_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE INDEX "User_email_idx" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Supplier_supplierId_key" ON "Supplier"("supplierId");

-- CreateIndex
CREATE UNIQUE INDEX "Supplier_userId_key" ON "Supplier"("userId");

-- CreateIndex
CREATE INDEX "Supplier_supplierId_idx" ON "Supplier"("supplierId");

-- CreateIndex
CREATE INDEX "Supplier_status_idx" ON "Supplier"("status");

-- CreateIndex
CREATE INDEX "SupplierDocument_supplierId_idx" ON "SupplierDocument"("supplierId");

-- CreateIndex
CREATE INDEX "SupplierDocument_expiryDate_idx" ON "SupplierDocument"("expiryDate");

-- CreateIndex
CREATE UNIQUE INDEX "FoodBatch_batchId_key" ON "FoodBatch"("batchId");

-- CreateIndex
CREATE INDEX "FoodBatch_batchId_idx" ON "FoodBatch"("batchId");

-- CreateIndex
CREATE INDEX "FoodBatch_supplierId_idx" ON "FoodBatch"("supplierId");

-- CreateIndex
CREATE INDEX "FoodBatch_status_idx" ON "FoodBatch"("status");

-- CreateIndex
CREATE UNIQUE INDEX "BatchQRCode_code_key" ON "BatchQRCode"("code");

-- CreateIndex
CREATE UNIQUE INDEX "BatchQRCode_batchId_key" ON "BatchQRCode"("batchId");

-- CreateIndex
CREATE INDEX "BatchQRCode_code_idx" ON "BatchQRCode"("code");

-- CreateIndex
CREATE INDEX "BatchTracking_batchId_idx" ON "BatchTracking"("batchId");

-- CreateIndex
CREATE INDEX "BatchTracking_timestamp_idx" ON "BatchTracking"("timestamp");

-- CreateIndex
CREATE INDEX "Complaint_batchId_idx" ON "Complaint"("batchId");

-- CreateIndex
CREATE INDEX "Complaint_status_idx" ON "Complaint"("status");

-- CreateIndex
CREATE UNIQUE INDEX "DashboardMetrics_month_year_key" ON "DashboardMetrics"("month", "year");

-- CreateIndex
CREATE INDEX "Incident_supplierId_idx" ON "Incident"("supplierId");

-- CreateIndex
CREATE INDEX "Incident_status_idx" ON "Incident"("status");

-- AddForeignKey
ALTER TABLE "Supplier" ADD CONSTRAINT "Supplier_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "SupplierDocument" ADD CONSTRAINT "SupplierDocument_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "FoodBatch" ADD CONSTRAINT "FoodBatch_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BatchQRCode" ADD CONSTRAINT "BatchQRCode_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "FoodBatch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "BatchTracking" ADD CONSTRAINT "BatchTracking_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "FoodBatch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Complaint" ADD CONSTRAINT "Complaint_batchId_fkey" FOREIGN KEY ("batchId") REFERENCES "FoodBatch"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Complaint" ADD CONSTRAINT "Complaint_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Complaint" ADD CONSTRAINT "Complaint_incidentId_fkey" FOREIGN KEY ("incidentId") REFERENCES "Incident"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Incident" ADD CONSTRAINT "Incident_supplierId_fkey" FOREIGN KEY ("supplierId") REFERENCES "Supplier"("id") ON DELETE CASCADE ON UPDATE CASCADE;
