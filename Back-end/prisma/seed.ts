import { PrismaClient } from '../generated/prisma';
import bcrypt from 'bcryptjs';

const prisma = new (PrismaClient as any)();

async function seed() {
  console.log('🌱 Starting seed...');

  try {
    // Clear existing data (be careful in production!)
    await prisma.complaint.deleteMany();
    await prisma.batchTracking.deleteMany();
    await prisma.batchQRCode.deleteMany();
    await prisma.foodBatch.deleteMany();
    await prisma.supplierDocument.deleteMany();
    await prisma.supplier.deleteMany();
    await prisma.incident.deleteMany();
    await prisma.dashboardMetrics.deleteMany();
    await prisma.user.deleteMany();

    // Create admin user
    const admin = await prisma.user.create({
      data: {
        name: 'Admin User',
        email: 'admin@irctc.gov.in',
        password: await bcrypt.hash('admin123', 10),
        role: 'admin',
      },
    });
    console.log('✅ Admin created:', admin.email);

    // Create suppliers
    const supplier1User = await prisma.user.create({
      data: {
        name: 'Priya Sharma',
        email: 'priya.sharma@supplier.com',
        password: await bcrypt.hash('supplier123', 10),
        role: 'supplier',
      },
    });

    const supplier1 = await prisma.supplier.create({
      data: {
        supplierId: 'SUP-00001',
        name: 'Delhi Fresh Foods Pvt Ltd',
        location: 'New Delhi',
        contactPerson: 'Vikram Malhotra',
        phone: '+91 9876543210',
        email: 'vikram@delhifreshfoods.com',
        status: 'active',
        hygieneScore: 92,
        userId: supplier1User.id,
      },
    });
    console.log('✅ Supplier 1 created:', supplier1.name);

    const supplier2User = await prisma.user.create({
      data: {
        name: 'Anjali Desai',
        email: 'anjali@mumbaikitchen.com',
        password: await bcrypt.hash('supplier123', 10),
        role: 'supplier',
      },
    });

    const supplier2 = await prisma.supplier.create({
      data: {
        supplierId: 'SUP-00002',
        name: 'Mumbai Kitchen Solutions',
        location: 'Mumbai',
        contactPerson: 'Anjali Desai',
        phone: '+91 9876543211',
        email: 'anjali@mumbaikitchen.com',
        status: 'active',
        hygieneScore: 85,
        userId: supplier2User.id,
      },
    });
    console.log('✅ Supplier 2 created:', supplier2.name);

    // Add documents to suppliers
    await prisma.supplierDocument.create({
      data: {
        name: 'FSSAI License',
        filePath: '/uploads/documents/fssai-001.pdf',
        issueDate: new Date('2024-01-01'),
        expiryDate: new Date('2027-01-01'),
        status: 'valid',
        supplierId: supplier1.id,
      },
    });

    console.log('✅ Supplier documents created');

    // Create batches
    const now = new Date();
    const batch1 = await prisma.foodBatch.create({
      data: {
        batchId: 'BATCH-2026-00001',
        supplierId: supplier1.id,
        kitchenName: 'New Delhi Rajdhani Kitchen',
        foodItems: ['Vegetable Biryani', 'Paneer Butter Masala', 'Naan'],
        prepTime: new Date(now.getTime() - 2 * 60 * 60 * 1000), // 2 hours ago
        expiryTime: new Date(now.getTime() + 10 * 60 * 60 * 1000), // 10 hours from now
        temperature: 4.5,
        humidity: 45,
        status: 'in_transit',
        qrCode: {
          create: {
            code: 'IRCTC-BATCH-2026-00001-001',
            qrImagePath: '/qr-codes/qr-001.png',
          },
        },
      },
    });
    console.log('✅ Batch 1 created:', batch1.batchId);

    const batch2 = await prisma.foodBatch.create({
      data: {
        batchId: 'BATCH-2026-00002',
        supplierId: supplier2.id,
        kitchenName: 'Mumbai Central Kitchen',
        foodItems: ['Pav Bhaji', 'Vada Pav'],
        prepTime: new Date(now.getTime() - 4 * 60 * 60 * 1000),
        expiryTime: new Date(now.getTime() + 8 * 60 * 60 * 1000),
        temperature: 5.0,
        humidity: 48,
        status: 'received',
        qrCode: {
          create: {
            code: 'IRCTC-BATCH-2026-00002-001',
            qrImagePath: '/qr-codes/qr-002.png',
          },
        },
      },
    });
    console.log('✅ Batch 2 created:', batch2.batchId);

    // Add tracking events
    await prisma.batchTracking.createMany({
      data: [
        {
          batchId: batch1.id,
          event: 'Batch Prepared',
          location: 'Delhi Fresh Foods Kitchen',
          staffName: 'Ramesh Kumar',
          temperature: 4.5,
        },
        {
          batchId: batch1.id,
          event: 'Quality Check Passed',
          location: 'Delhi Fresh Foods Kitchen',
          staffName: 'Suresh Yadav',
          temperature: 4.5,
        },
        {
          batchId: batch1.id,
          event: 'Dispatched',
          location: 'Delhi Fresh Foods Kitchen',
          staffName: 'Mahesh Singh',
          temperature: 4.4,
        },
        {
          batchId: batch1.id,
          event: 'In Transit',
          location: 'En route to NDLS',
          staffName: 'Delivery Partner',
          temperature: 5.0,
        },
      ],
    });

    console.log('✅ Tracking events created');

    // Create a complaint
    const complaint = await prisma.complaint.create({
      data: {
        title: 'Food quality issue',
        description: 'Biryani was not hot enough',
        severity: 'medium',
        status: 'open',
        batchId: batch1.id,
        userId: supplier1User.id,
      },
    });
    console.log('✅ Complaint created');

    // Create an incident
    const incident = await prisma.incident.create({
      data: {
        title: 'Temperature deviation incident',
        description: 'Multiple batches reported temperature issues',
        severity: 'high',
        supplierId: supplier1.id,
      },
    });
    console.log('✅ Incident created');

    // Link complaint to incident
    await prisma.complaint.update({
      where: { id: complaint.id },
      data: { incidentId: incident.id },
    });
    console.log('✅ Complaint linked to incident');

    // Create dashboard metrics
    await prisma.dashboardMetrics.create({
      data: {
        month: new Date().getMonth() + 1,
        year: new Date().getFullYear(),
        totalBatches: 2,
        deliveredBatches: 1,
        expiredBatches: 0,
        totalComplaints: 1,
        resolvedComplaints: 0,
        averageHygieneScore: 88.5,
      },
    });
    console.log('✅ Dashboard metrics created');

    console.log('\n✨ Seed completed successfully!');
    console.log('\nTest credentials:');
    console.log('Admin: admin@irctc.gov.in / admin123');
    console.log('Supplier 1: priya.sharma@supplier.com / supplier123');
    console.log('Supplier 2: anjali@mumbaikitchen.com / supplier123');
  } catch (error) {
    console.error('❌ Seed failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
