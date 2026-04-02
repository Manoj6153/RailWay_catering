// Mock Data for Indian Railway Catering Digital Traceability System

export type UserRole = "admin" | "supplier" | "staff";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Supplier {
  id: string;
  name: string;
  location: string;
  hygieneScore: number;
  status: "active" | "flagged" | "suspended";
  contactPerson: string;
  phone: string;
  email: string;
  registrationDate: string;
  lastInspection: string;
  certificates: Certificate[];
  inspectionHistory: Inspection[];
}

export interface Certificate {
  id: string;
  name: string;
  issueDate: string;
  expiryDate: string;
  status: "valid" | "expired" | "pending";
}

export interface FoodBatch {
  id: string;
  batchId: string;
  supplierId: string;
  supplierName: string;
  kitchenId: string;
  kitchenName: string;
  foodItems: string[];
  prepTime: string;
  expiryTime: string;
  status: "prepared" | "in-transit" | "delivered" | "expired";
  temperature: number;
  qrCode: string;
  timeline: BatchTimelineEvent[];
}

export interface BatchTimelineEvent {
  id: string;
  event: string;
  timestamp: string;
  location: string;
  staffId: string;
  staffName: string;
  notes?: string;
}

export interface Kitchen {
  id: string;
  name: string;
  location: string;
  station: string;
  zone: string;
  status: "operational" | "maintenance" | "closed";
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  kitchenId: string;
  kitchenName: string;
  phone: string;
  email: string;
  status: "on-duty" | "off-duty" | "on-leave";
  checkInTime?: string;
  checkOutTime?: string;
  activityLog: StaffActivity[];
}

export interface StaffActivity {
  id: string;
  action: string;
  timestamp: string;
  location: string;
  notes?: string;
}

export interface Inspection {
  id: string;
  inspectorName: string;
  date: string;
  location: string;
  type: "routine" | "surprise" | "complaint-based";
  status: "passed" | "warning" | "failed";
  score: number;
  findings: string[];
  photos: string[];
  geoLocation: { lat: number; lng: number };
  notes: string;
}

export interface MonitoringData {
  id: string;
  kitchenId: string;
  kitchenName: string;
  temperature: number;
  humidity: number;
  timestamp: string;
  status: "normal" | "warning" | "critical";
}

export interface ComplianceReport {
  id: string;
  month: string;
  year: number;
  totalInspections: number;
  passedInspections: number;
  failedInspections: number;
  warningInspections: number;
  averageHygieneScore: number;
  violations: Violation[];
}

export interface Violation {
  id: string;
  date: string;
  type: string;
  severity: "low" | "medium" | "high" | "critical";
  description: string;
  supplierId: string;
  supplierName: string;
  status: "open" | "resolved" | "under-review";
}

// Mock Users
export const mockUsers: User[] = [
  { id: "1", name: "Rajesh Kumar", email: "rajesh.kumar@irctc.gov.in", role: "admin" },
  { id: "2", name: "Priya Sharma", email: "priya.sharma@supplier.com", role: "supplier" },
  { id: "3", name: "Amit Singh", email: "amit.singh@catering.in", role: "staff" },
];

// Mock Suppliers
export const mockSuppliers: Supplier[] = [
  {
    id: "SUP001",
    name: "Delhi Fresh Foods Pvt Ltd",
    location: "New Delhi",
    hygieneScore: 92,
    status: "active",
    contactPerson: "Vikram Malhotra",
    phone: "+91 9876543210",
    email: "vikram@delhifreshfoods.com",
    registrationDate: "2022-03-15",
    lastInspection: "2026-01-15",
    certificates: [
      { id: "C1", name: "FSSAI License", issueDate: "2024-01-01", expiryDate: "2027-01-01", status: "valid" },
      { id: "C2", name: "ISO 22000:2018", issueDate: "2023-06-15", expiryDate: "2026-06-15", status: "valid" },
    ],
    inspectionHistory: [],
  },
  {
    id: "SUP002",
    name: "Mumbai Kitchen Solutions",
    location: "Mumbai",
    hygieneScore: 78,
    status: "flagged",
    contactPerson: "Anjali Desai",
    phone: "+91 9876543211",
    email: "anjali@mumbaikitchen.com",
    registrationDate: "2021-08-20",
    lastInspection: "2026-01-20",
    certificates: [
      { id: "C3", name: "FSSAI License", issueDate: "2023-03-01", expiryDate: "2026-03-01", status: "valid" },
    ],
    inspectionHistory: [],
  },
  {
    id: "SUP003",
    name: "Chennai Catering Services",
    location: "Chennai",
    hygieneScore: 88,
    status: "active",
    contactPerson: "Sundar Rajan",
    phone: "+91 9876543212",
    email: "sundar@chennaicatering.com",
    registrationDate: "2020-11-10",
    lastInspection: "2026-01-18",
    certificates: [
      { id: "C4", name: "FSSAI License", issueDate: "2024-02-01", expiryDate: "2027-02-01", status: "valid" },
      { id: "C5", name: "HACCP Certification", issueDate: "2023-09-01", expiryDate: "2026-09-01", status: "valid" },
    ],
    inspectionHistory: [],
  },
  {
    id: "SUP004",
    name: "Kolkata Food Industries",
    location: "Kolkata",
    hygieneScore: 45,
    status: "suspended",
    contactPerson: "Debashish Roy",
    phone: "+91 9876543213",
    email: "debashish@kolkatafood.com",
    registrationDate: "2019-05-25",
    lastInspection: "2026-01-10",
    certificates: [
      { id: "C6", name: "FSSAI License", issueDate: "2022-01-01", expiryDate: "2025-01-01", status: "expired" },
    ],
    inspectionHistory: [],
  },
  {
    id: "SUP005",
    name: "Hyderabad Meals Hub",
    location: "Hyderabad",
    hygieneScore: 95,
    status: "active",
    contactPerson: "Lakshmi Reddy",
    phone: "+91 9876543214",
    email: "lakshmi@hydmeals.com",
    registrationDate: "2023-01-15",
    lastInspection: "2026-01-25",
    certificates: [
      { id: "C7", name: "FSSAI License", issueDate: "2024-01-15", expiryDate: "2027-01-15", status: "valid" },
      { id: "C8", name: "ISO 22000:2018", issueDate: "2024-01-15", expiryDate: "2027-01-15", status: "valid" },
      { id: "C9", name: "HACCP Certification", issueDate: "2024-01-15", expiryDate: "2027-01-15", status: "valid" },
    ],
    inspectionHistory: [],
  },
];

// Mock Kitchens
export const mockKitchens: Kitchen[] = [
  { id: "K001", name: "New Delhi Rajdhani Kitchen", location: "New Delhi Railway Station", station: "NDLS", zone: "Northern Railway", status: "operational" },
  { id: "K002", name: "Mumbai Central Kitchen", location: "Mumbai Central Station", station: "BCT", zone: "Western Railway", status: "operational" },
  { id: "K003", name: "Chennai Central Kitchen", location: "Chennai Central Station", station: "MAS", zone: "Southern Railway", status: "operational" },
  { id: "K004", name: "Howrah Kitchen Complex", location: "Howrah Junction", station: "HWH", zone: "Eastern Railway", status: "maintenance" },
  { id: "K005", name: "Secunderabad Kitchen", location: "Secunderabad Junction", station: "SC", zone: "South Central Railway", status: "operational" },
];

// Mock Food Batches
export const mockFoodBatches: FoodBatch[] = [
  {
    id: "FB001",
    batchId: "BATCH-2026-001542",
    supplierId: "SUP001",
    supplierName: "Delhi Fresh Foods Pvt Ltd",
    kitchenId: "K001",
    kitchenName: "New Delhi Rajdhani Kitchen",
    foodItems: ["Vegetable Biryani", "Paneer Butter Masala", "Naan", "Raita"],
    prepTime: "2026-02-02T06:00:00",
    expiryTime: "2026-02-02T18:00:00",
    status: "in-transit",
    temperature: 4.2,
    qrCode: "IRCTC-FB001-2026",
    timeline: [
      { id: "T1", event: "Batch Prepared", timestamp: "2026-02-02T06:00:00", location: "Delhi Fresh Foods Kitchen", staffId: "S001", staffName: "Ramesh Kumar" },
      { id: "T2", event: "Quality Check Passed", timestamp: "2026-02-02T06:30:00", location: "Delhi Fresh Foods Kitchen", staffId: "S002", staffName: "Suresh Yadav" },
      { id: "T3", event: "Dispatched", timestamp: "2026-02-02T07:00:00", location: "Delhi Fresh Foods Kitchen", staffId: "S003", staffName: "Mahesh Singh" },
      { id: "T4", event: "In Transit", timestamp: "2026-02-02T07:15:00", location: "En route to NDLS", staffId: "S003", staffName: "Mahesh Singh" },
    ],
  },
  {
    id: "FB002",
    batchId: "BATCH-2026-001543",
    supplierId: "SUP003",
    supplierName: "Chennai Catering Services",
    kitchenId: "K003",
    kitchenName: "Chennai Central Kitchen",
    foodItems: ["Idli", "Dosa", "Sambar", "Coconut Chutney", "Filter Coffee"],
    prepTime: "2026-02-02T05:30:00",
    expiryTime: "2026-02-02T12:00:00",
    status: "delivered",
    temperature: 65.5,
    qrCode: "IRCTC-FB002-2026",
    timeline: [
      { id: "T5", event: "Batch Prepared", timestamp: "2026-02-02T05:30:00", location: "Chennai Catering Kitchen", staffId: "S004", staffName: "Murali Krishna" },
      { id: "T6", event: "Quality Check Passed", timestamp: "2026-02-02T06:00:00", location: "Chennai Catering Kitchen", staffId: "S005", staffName: "Venkat Raman" },
      { id: "T7", event: "Dispatched", timestamp: "2026-02-02T06:15:00", location: "Chennai Catering Kitchen", staffId: "S006", staffName: "Arun Kumar" },
      { id: "T8", event: "Delivered", timestamp: "2026-02-02T06:45:00", location: "Chennai Central Kitchen", staffId: "S006", staffName: "Arun Kumar" },
    ],
  },
  {
    id: "FB003",
    batchId: "BATCH-2026-001544",
    supplierId: "SUP005",
    supplierName: "Hyderabad Meals Hub",
    kitchenId: "K005",
    kitchenName: "Secunderabad Kitchen",
    foodItems: ["Hyderabadi Biryani", "Mirchi Ka Salan", "Raita", "Gulab Jamun"],
    prepTime: "2026-02-02T08:00:00",
    expiryTime: "2026-02-02T20:00:00",
    status: "prepared",
    temperature: 5.0,
    qrCode: "IRCTC-FB003-2026",
    timeline: [
      { id: "T9", event: "Batch Prepared", timestamp: "2026-02-02T08:00:00", location: "Hyderabad Meals Hub Kitchen", staffId: "S007", staffName: "Ravi Teja" },
    ],
  },
  {
    id: "FB004",
    batchId: "BATCH-2026-001540",
    supplierId: "SUP002",
    supplierName: "Mumbai Kitchen Solutions",
    kitchenId: "K002",
    kitchenName: "Mumbai Central Kitchen",
    foodItems: ["Pav Bhaji", "Vada Pav", "Bhel Puri"],
    prepTime: "2026-02-01T14:00:00",
    expiryTime: "2026-02-01T22:00:00",
    status: "expired",
    temperature: 8.5,
    qrCode: "IRCTC-FB004-2026",
    timeline: [
      { id: "T10", event: "Batch Prepared", timestamp: "2026-02-01T14:00:00", location: "Mumbai Kitchen Solutions", staffId: "S008", staffName: "Sachin Patil" },
      { id: "T11", event: "Quality Check Passed", timestamp: "2026-02-01T14:30:00", location: "Mumbai Kitchen Solutions", staffId: "S009", staffName: "Ajay Sharma" },
      { id: "T12", event: "Expired - Not Delivered", timestamp: "2026-02-01T22:00:00", location: "Mumbai Kitchen Solutions", staffId: "SYSTEM", staffName: "System" },
    ],
  },
];

// Mock Staff
export const mockStaff: Staff[] = [
  {
    id: "S001",
    name: "Ramesh Kumar",
    role: "Kitchen Supervisor",
    kitchenId: "K001",
    kitchenName: "New Delhi Rajdhani Kitchen",
    phone: "+91 9876543220",
    email: "ramesh.kumar@irctc.gov.in",
    status: "on-duty",
    checkInTime: "2026-02-02T05:30:00",
    activityLog: [
      { id: "A1", action: "Checked In", timestamp: "2026-02-02T05:30:00", location: "New Delhi Rajdhani Kitchen" },
      { id: "A2", action: "Started Batch Preparation", timestamp: "2026-02-02T06:00:00", location: "New Delhi Rajdhani Kitchen" },
      { id: "A3", action: "Completed Batch FB001", timestamp: "2026-02-02T06:45:00", location: "New Delhi Rajdhani Kitchen" },
    ],
  },
  {
    id: "S002",
    name: "Suresh Yadav",
    role: "Quality Inspector",
    kitchenId: "K001",
    kitchenName: "New Delhi Rajdhani Kitchen",
    phone: "+91 9876543221",
    email: "suresh.yadav@irctc.gov.in",
    status: "on-duty",
    checkInTime: "2026-02-02T06:00:00",
    activityLog: [
      { id: "A4", action: "Checked In", timestamp: "2026-02-02T06:00:00", location: "New Delhi Rajdhani Kitchen" },
      { id: "A5", action: "Quality Check - Batch FB001", timestamp: "2026-02-02T06:30:00", location: "New Delhi Rajdhani Kitchen", notes: "All parameters within acceptable range" },
    ],
  },
  {
    id: "S003",
    name: "Mahesh Singh",
    role: "Delivery Coordinator",
    kitchenId: "K001",
    kitchenName: "New Delhi Rajdhani Kitchen",
    phone: "+91 9876543222",
    email: "mahesh.singh@irctc.gov.in",
    status: "on-duty",
    checkInTime: "2026-02-02T06:45:00",
    activityLog: [
      { id: "A6", action: "Checked In", timestamp: "2026-02-02T06:45:00", location: "New Delhi Rajdhani Kitchen" },
      { id: "A7", action: "Dispatched Batch FB001", timestamp: "2026-02-02T07:00:00", location: "New Delhi Rajdhani Kitchen" },
    ],
  },
  {
    id: "S004",
    name: "Murali Krishna",
    role: "Head Chef",
    kitchenId: "K003",
    kitchenName: "Chennai Central Kitchen",
    phone: "+91 9876543223",
    email: "murali.krishna@irctc.gov.in",
    status: "off-duty",
    checkInTime: "2026-02-02T04:00:00",
    checkOutTime: "2026-02-02T12:00:00",
    activityLog: [
      { id: "A8", action: "Checked In", timestamp: "2026-02-02T04:00:00", location: "Chennai Central Kitchen" },
      { id: "A9", action: "Started Batch Preparation", timestamp: "2026-02-02T04:30:00", location: "Chennai Central Kitchen" },
      { id: "A10", action: "Completed Batch FB002", timestamp: "2026-02-02T05:30:00", location: "Chennai Central Kitchen" },
      { id: "A11", action: "Checked Out", timestamp: "2026-02-02T12:00:00", location: "Chennai Central Kitchen" },
    ],
  },
  {
    id: "S005",
    name: "Priya Menon",
    role: "Kitchen Assistant",
    kitchenId: "K003",
    kitchenName: "Chennai Central Kitchen",
    phone: "+91 9876543224",
    email: "priya.menon@irctc.gov.in",
    status: "on-leave",
    activityLog: [],
  },
];

// Mock Monitoring Data
export const mockMonitoringData: MonitoringData[] = [
  { id: "M001", kitchenId: "K001", kitchenName: "New Delhi Rajdhani Kitchen", temperature: 4.2, humidity: 45, timestamp: "2026-02-02T09:00:00", status: "normal" },
  { id: "M002", kitchenId: "K002", kitchenName: "Mumbai Central Kitchen", temperature: 8.5, humidity: 65, timestamp: "2026-02-02T09:00:00", status: "warning" },
  { id: "M003", kitchenId: "K003", kitchenName: "Chennai Central Kitchen", temperature: 5.1, humidity: 50, timestamp: "2026-02-02T09:00:00", status: "normal" },
  { id: "M004", kitchenId: "K004", kitchenName: "Howrah Kitchen Complex", temperature: 12.0, humidity: 75, timestamp: "2026-02-02T09:00:00", status: "critical" },
  { id: "M005", kitchenId: "K005", kitchenName: "Secunderabad Kitchen", temperature: 4.8, humidity: 48, timestamp: "2026-02-02T09:00:00", status: "normal" },
];

// Mock Inspections
export const mockInspections: Inspection[] = [
  {
    id: "INS001",
    inspectorName: "Dr. Anita Verma",
    date: "2026-01-25",
    location: "Hyderabad Meals Hub",
    type: "routine",
    status: "passed",
    score: 95,
    findings: ["Excellent food storage practices", "All staff properly trained", "Documentation up to date"],
    photos: ["inspection1.jpg", "inspection2.jpg"],
    geoLocation: { lat: 17.4399, lng: 78.4983 },
    notes: "Exemplary hygiene standards maintained. Recommended for excellence award.",
  },
  {
    id: "INS002",
    inspectorName: "Mr. Sanjay Gupta",
    date: "2026-01-20",
    location: "Mumbai Kitchen Solutions",
    type: "complaint-based",
    status: "warning",
    score: 78,
    findings: ["Minor temperature deviation in cold storage", "Some staff certifications expiring soon", "Cleaning schedule needs improvement"],
    photos: ["inspection3.jpg", "inspection4.jpg", "inspection5.jpg"],
    geoLocation: { lat: 19.0760, lng: 72.8777 },
    notes: "Follow-up inspection scheduled in 2 weeks. Corrective action required.",
  },
  {
    id: "INS003",
    inspectorName: "Mrs. Kavitha Rao",
    date: "2026-01-10",
    location: "Kolkata Food Industries",
    type: "surprise",
    status: "failed",
    score: 45,
    findings: ["FSSAI license expired", "Multiple temperature violations", "Pest control measures inadequate", "Staff hygiene protocols not followed"],
    photos: ["inspection6.jpg", "inspection7.jpg", "inspection8.jpg", "inspection9.jpg"],
    geoLocation: { lat: 22.5726, lng: 88.3639 },
    notes: "Operations suspended pending compliance. Critical violations require immediate attention.",
  },
  {
    id: "INS004",
    inspectorName: "Dr. Anita Verma",
    date: "2026-01-15",
    location: "Delhi Fresh Foods Pvt Ltd",
    type: "routine",
    status: "passed",
    score: 92,
    findings: ["Good overall hygiene", "Temperature logs maintained properly", "Minor improvement needed in waste disposal"],
    photos: ["inspection10.jpg", "inspection11.jpg"],
    geoLocation: { lat: 28.7041, lng: 77.1025 },
    notes: "Supplier maintains high standards. Minor recommendation for waste management improvement.",
  },
];

// Mock Compliance Reports
export const mockComplianceReports: ComplianceReport[] = [
  {
    id: "CR001",
    month: "January",
    year: 2026,
    totalInspections: 45,
    passedInspections: 32,
    failedInspections: 5,
    warningInspections: 8,
    averageHygieneScore: 82.5,
    violations: [
      { id: "V001", date: "2026-01-10", type: "License Expiry", severity: "critical", description: "FSSAI license expired", supplierId: "SUP004", supplierName: "Kolkata Food Industries", status: "open" },
      { id: "V002", date: "2026-01-20", type: "Temperature Violation", severity: "medium", description: "Cold storage temperature above threshold", supplierId: "SUP002", supplierName: "Mumbai Kitchen Solutions", status: "under-review" },
      { id: "V003", date: "2026-01-05", type: "Documentation", severity: "low", description: "Missing daily temperature logs", supplierId: "SUP002", supplierName: "Mumbai Kitchen Solutions", status: "resolved" },
    ],
  },
];

// Dashboard Statistics
export const dashboardStats = {
  totalSuppliers: 127,
  activeSuppliers: 98,
  flaggedSuppliers: 21,
  suspendedSuppliers: 8,
  totalBatches: 1542,
  activeBatches: 234,
  deliveredToday: 189,
  expiredToday: 3,
  complianceAlerts: 15,
  pendingInspections: 23,
  averageHygieneScore: 84.2,
  totalStaff: 456,
  staffOnDuty: 312,
};

// Chart Data
export const hygieneScoreTrends = [
  { month: "Aug", score: 79 },
  { month: "Sep", score: 81 },
  { month: "Oct", score: 80 },
  { month: "Nov", score: 83 },
  { month: "Dec", score: 82 },
  { month: "Jan", score: 84 },
];

export const monthlyViolations = [
  { month: "Aug", violations: 28 },
  { month: "Sep", violations: 24 },
  { month: "Oct", violations: 31 },
  { month: "Nov", violations: 19 },
  { month: "Dec", violations: 22 },
  { month: "Jan", violations: 18 },
];

export const recentActivities = [
  { id: "RA001", action: "New batch created", details: "BATCH-2026-001542 by Delhi Fresh Foods", timestamp: "2 minutes ago", type: "batch" },
  { id: "RA002", action: "Inspection completed", details: "Hyderabad Meals Hub - Passed (95/100)", timestamp: "15 minutes ago", type: "inspection" },
  { id: "RA003", action: "Supplier flagged", details: "Mumbai Kitchen Solutions - Temperature violation", timestamp: "1 hour ago", type: "alert" },
  { id: "RA004", action: "Staff check-in", details: "Ramesh Kumar at New Delhi Rajdhani Kitchen", timestamp: "2 hours ago", type: "staff" },
  { id: "RA005", action: "Batch delivered", details: "BATCH-2026-001543 to Chennai Central", timestamp: "3 hours ago", type: "batch" },
  { id: "RA006", action: "Certificate expiring", details: "Mumbai Kitchen Solutions - FSSAI in 30 days", timestamp: "4 hours ago", type: "alert" },
];
