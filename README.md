# 🚂 Digital Food Safety Traceability Platform for Railway Catering

> **A comprehensive blockchain-powered solution for end-to-end food safety traceability across railway catering operations**

[![License](https://img.shields.io/badge/license-ISC-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue.svg)](https://www.typescriptlang.org/)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)

---

## 📋 Table of Contents

- [Problem Statement](#-problem-statement)
- [Proposed Solution](#-proposed-solution)
- [Value Delivered](#-value-delivered)
- [Tech Stack](#-tech-stack)
- [System Architecture](#-system-architecture)
- [Features](#-features)
- [User Roles](#-user-roles)
- [Project Structure](#-project-structure)
- [Setup Instructions](#-setup-instructions)
- [Sprint Timeline](#-sprint-timeline)
- [Team](#-team)
- [Success Metrics](#-success-metrics)
- [License](#-license)

---

## 🚨 Problem Statement

Railway catering operations today suffer from critical gaps:

- **Low Traceability** - Manual tracking from supplier to passenger, making root cause analysis nearly impossible
- **Manual Compliance** - Paper-based records prone to tampering and loss
- **Delayed Incident Response** - Food safety incidents take days or weeks to trace back to source
- **Limited Accountability** - Poor visibility into supplier and kitchen operations
- **Audit Gaps** - Insufficient documentation for FSSAI regulatory compliance

### Impact

This directly affects:
- 🧑 **Passengers** - Health risks and loss of trust
- 🚂 **Railway Operations** - Inefficient incident handling and vendor control
- 📜 **Regulators (FSSAI)** - Delayed reporting and incomplete audit trails

---

## 💡 Proposed Solution

A **Digital Food Safety Traceability Platform** that acts as a **single source of truth** for railway catering, combining:

- 🔗 **Blockchain Technology** - Immutable supplier ledger and tamper-proof audit trails
- 📱 **QR Code System** - Batch-level tracking from procurement to serving
- 🌡️ **IoT Sensors** - Real-time temperature and hygiene monitoring
- 🚨 **Smart Alerts** - Instant notification for compliance breaches
- 📊 **Dashboards** - Role-based monitoring for all stakeholders
- 🌐 **Web Applications** - Mobile-responsive interfaces for all users

This shifts railway catering from **reactive firefighting** to **predictive risk management**.

---

## ✨ Value Delivered

| Benefit | Impact |
|---------|--------|
| ⚡ **Faster Resolution** | Trace incidents in < 60 seconds (not weeks) |
| 🔒 **Zero Tampering** | Blockchain-backed immutable records |
| 👥 **Public Trust** | Passenger transparency via QR portal |
| ✅ **Regulatory Ready** | FSSAI-compliant audit trails |
| 📉 **Risk Reduction** | Proactive compliance monitoring |
| 🎯 **Accountability** | Complete supplier-to-passenger visibility |

---

## 🛠️ Tech Stack

### Frontend (Next.js)
```
Framework:     Next.js 15 (App Router)
Language:      TypeScript
Styling:       Tailwind CSS
UI Components: shadcn/ui, Radix UI
State:         React Context / Zustand
API Client:    Axios / Fetch API
QR:            react-qr-code / qrcode.react
Charts:        Recharts / Chart.js
Forms:         React Hook Form + Zod validation
```

### Backend (Node.js + Express)
```
Runtime:       Node.js 20+
Framework:     Express.js
Language:      TypeScript
Database:      PostgreSQL
ORM:           Prisma
Cache:         Redis (ioredis)
Blockchain:    Hyperledger Fabric / Ethereum Private
Authentication: JWT (jsonwebtoken)
Security:      Helmet, CORS, bcrypt
Validation:    express-validator
IoT Protocol:  MQTT
```

### Infrastructure & DevOps
```
Containerization: Docker + Docker Compose
CI/CD:           GitHub Actions
Cloud Platform:  AWS / Azure
Monitoring:      DataDog / New Relic
Logging:         Winston / Morgan
```

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        USERS / INTERFACES                        │
├──────────┬──────────┬──────────┬──────────┬──────────┬──────────┤
│ Supplier │ Kitchen  │  Pantry  │ Railway  │Regulator │Passenger │
│   Web    │   Web    │   Web    │ Ops Web  │   Web    │  Portal  │
└──────────┴──────────┴──────────┴──────────┴──────────┴──────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────────┐
│                   FRONTEND (Next.js)                             │
│  • Dashboards  • QR Scanning  • Incident Management             │
│  • Supplier Portal  • Compliance Views  • Transparency Portal   │
└─────────────────────────────────────────────────────────────────┘
                               │
                         API Gateway
                               │
┌─────────────────────────────────────────────────────────────────┐
│                   BACKEND (Node.js + Express)                    │
├─────────────────────────────────────────────────────────────────┤
│  Authentication & Authorization (JWT + RBAC)                     │
│  ├─ Supplier APIs      ├─ Batch Management    ├─ Incident APIs  │
│  ├─ Kitchen APIs       ├─ QR Generation       ├─ IoT APIs       │
│  └─ Pantry APIs        └─ Blockchain APIs     └─ Reports APIs   │
└─────────────────────────────────────────────────────────────────┘
                               │
          ┌────────────────────┼────────────────────┐
          ▼                    ▼                    ▼
┌──────────────────┐ ┌──────────────────┐ ┌──────────────────┐
│   PostgreSQL     │ │   Redis Cache    │ │   Blockchain     │
│   (Prisma ORM)   │ │  (Session/Real-  │ │  (Hyperledger/   │
│                  │ │   time Data)     │ │   Ethereum)      │
│ • Suppliers      │ │                  │ │ • Supplier Ledger│
│ • Batches        │ │ • Active Sessions│ │ • Batch Records  │
│ • QR Scans       │ │ • IoT Readings   │ │ • Audit Trails   │
│ • Incidents      │ │ • Alerts         │ │ • Smart Contracts│
│ • Users          │ │                  │ │                  │
│ • Audit Logs     │ │                  │ │                  │
└──────────────────┘ └──────────────────┘ └──────────────────┘
          ▲
          │
┌──────────────────┐
│   IoT Sensors    │
│  (MQTT Protocol) │
│                  │
│ • Temperature    │
│ • Humidity       │
│ • Hygiene        │
└──────────────────┘
```

---

## 🎯 Features

### ✅ In Scope (MVP)

#### 1. Supplier Management
- ✅ Digital registration with FSSAI document upload
- ✅ Supplier verification & approval workflow
- ✅ Blockchain-backed supplier ledger
- ✅ Supplier performance tracking
- ✅ Blacklisting & audit management

#### 2. Batch Tracking & QR System
- ✅ Unique QR code generation for each batch
- ✅ Multi-checkpoint scanning (kitchen, pantry, passenger)
- ✅ Real-time batch status tracking
- ✅ Expiry date validation
- ✅ Cold-chain compliance monitoring

#### 3. Kitchen & Pantry Workflows
- ✅ Central kitchen validation dashboard
- ✅ Temperature & hygiene checks
- ✅ "Do Not Serve" logic for non-compliant batches
- ✅ Train pantry final validation
- ✅ Inventory management

#### 4. IoT Integration
- ✅ Temperature sensor data ingestion (MQTT)
- ✅ Real-time threshold breach alerts
- ✅ Historical sensor data visualization
- ✅ Automated compliance flagging

#### 5. Incident Management
- ✅ Instant incident reporting
- ✅ Root cause trace-back (< 60 seconds)
- ✅ Affected batch isolation
- ✅ Regulatory report generation
- ✅ Resolution tracking

#### 6. Passenger Transparency Portal
- ✅ Public QR scanning for food origin
- ✅ Supplier & batch information display
- ✅ Feedback & complaint submission
- ✅ Trust-building transparency features

#### 7. Compliance & Reporting
- ✅ Real-time compliance dashboards
- ✅ FSSAI audit-ready reports
- ✅ Blockchain-verified audit trails
- ✅ Supplier performance metrics

### ❌ Out of Scope
- ❌ Payment and billing systems
- ❌ AI-based demand forecasting
- ❌ Native mobile apps (web-first approach)
- ❌ Non-railway vendor integration

---

## 👥 User Roles

| Role | Dashboard Access | Key Capabilities |
|------|------------------|------------------|
| 🏭 **Supplier** | Supplier Portal | Register, upload docs, view batch status, receive alerts |
| 👨‍🍳 **Central Kitchen** | Kitchen Dashboard | Validate batches, record checks, reject non-compliant items |
| 🚂 **Train Pantry** | Pantry Dashboard | Final validation, scan QR, flag "Do Not Serve" |
| 🎯 **Railway Operations** | Ops Dashboard | Monitor compliance, incident management, supplier oversight |
| 📜 **Regulator (FSSAI)** | Audit Portal | Access audit trails, blockchain records, compliance reports |
| 🧑 **Passenger** | Public Portal | Scan QR, view food origin, submit feedback |

---

## 📁 Project Structure

```
S67-Jan2026-PSM-Scalable-Backend-Driven-Web-Stack-Digital-Traceability-Stack/
│
├── 📂 my-app/                          # Frontend (Next.js)
│   ├── app/
│   │   ├── (auth)/                     # Authentication pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (dashboard)/                # Protected dashboards
│   │   │   ├── supplier/
│   │   │   ├── kitchen/
│   │   │   ├── pantry/
│   │   │   ├── operations/
│   │   │   └── regulator/
│   │   ├── (public)/                   # Public pages
│   │   │   ├── transparency/           # Passenger QR portal
│   │   │   └── feedback/
│   │   ├── api/                        # Next.js API routes (proxy)
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/                         # shadcn/ui components
│   │   ├── dashboard/                  # Dashboard components
│   │   ├── qr/                         # QR components
│   │   └── charts/                     # Chart components
│   ├── lib/
│   │   ├── api.ts                      # API client
│   │   ├── auth.ts                     # Auth utilities
│   │   └── utils.ts
│   ├── hooks/                          # Custom React hooks
│   ├── types/                          # TypeScript types
│   ├── public/                         # Static assets
│   ├── next.config.ts
│   ├── tailwind.config.ts
│   ├── package.json
│   └── README.md
│
├── 📂 Back-end/                        # Backend (Node.js + Express)
│   ├── src/
│   │   ├── index.ts                    # Entry point
│   │   ├── routes/                     # API routes
│   │   │   ├── auth.routes.ts
│   │   │   ├── supplier.routes.ts
│   │   │   ├── batch.routes.ts
│   │   │   ├── kitchen.routes.ts
│   │   │   ├── pantry.routes.ts
│   │   │   ├── incident.routes.ts
│   │   │   ├── iot.routes.ts
│   │   │   └── public.routes.ts
│   │   ├── controllers/                # Business logic
│   │   ├── services/                   # Services (blockchain, IoT)
│   │   ├── models/                     # Data models
│   │   └── utils/                      # Utilities (QR, hash, etc.)
│   ├── auth/                           # Authentication
│   ├── config/                         # Configuration
│   │   ├── redis.ts
│   │   ├── blockchain.ts
│   │   └── iot.ts
│   ├── database/                       # Database
│   │   └── prisma.ts
│   ├── errorHandling/                  # Error handlers
│   ├── middleware/                     # Middleware
│   │   ├── auth.middleware.ts
│   │   ├── rbac.middleware.ts
│   │   └── validation.middleware.ts
│   ├── prisma/
│   │   ├── schema.prisma               # Database schema
│   │   └── migrations/
│   ├── blockchain/                     # Blockchain integration
│   ├── .env.example
│   ├── Dockerfile
│   ├── docker-compose.yml
│   ├── package.json
│   └── README.md
│
├── 📂 docs/                            # Documentation (to be created)
│   ├── architecture.md
│   ├── api-documentation.md
│   ├── deployment-guide.md
│   └── user-manual.md
│
├── .gitignore
└── README.md                           # This file
```

---

## � GitHub Workflow & Collaboration

We follow a professional, team-oriented GitHub workflow to ensure code quality, consistency, and smooth collaboration.

### Branch Strategy

All team members must adhere to our **branch naming conventions** and workflow:

| Type | Format | Purpose | Example |
|------|--------|---------|---------|
| Feature | `feature/xyz` | New functionality | `feature/batch-qr-generation` |
| Fix | `fix/xyz` | Bug fixes | `fix/temperature-validation-error` |
| Docs | `docs/xyz` | Documentation | `docs/update-prisma-guide` |
| Chore | `chore/xyz` | Maintenance | `chore/upgrade-dependencies` |
| Refactor | `refactor/xyz` | Code improvements | `refactor/optimize-queries` |

**See:** [.github/BRANCH_STRATEGY.md](.github/BRANCH_STRATEGY.md) for complete guidelines

### Pull Request Process

1. **Create branch** with proper naming: `feature/supplier-dashboard`
2. **Make commits** with meaningful messages:
   ```bash
   git commit -m "feat: Add supplier hygiene score display"
   ```
3. **Push and open PR** using auto-populated template
4. **Code review** by 2+ team members
5. **Address feedback** and push updates
6. **Merge** when all checks ✅ and approvals received

**See:** [.github/pull_request_template.md](.github/pull_request_template.md) for PR template

### Code Review Checklist

Every PR must satisfy:

✅ **Code Quality**
- Follows naming conventions and structure
- No hardcoded values or debug code
- DRY and SOLID principles applied

✅ **Functionality**
- Works as intended locally
- No breaking changes
- Error handling appropriate

✅ **Testing & Validation**
- All tests pass
- Linting passes
- Build succeeds

✅ **Documentation**
- README updated if needed
- Code comments for complex logic
- API/Database changes documented

✅ **Security**
- No sensitive data exposed
- Input validation implemented
- Secure authentication/authorization

**See:** [.github/CONTRIBUTING.md](.github/CONTRIBUTING.md) for detailed contribution guide

### Branch Protection Rules

**Protected branches:** `main`

**Requirements before merge:**
- ✅ 2 approvals from code reviewers
- ✅ All status checks passing (lint, test, build)
- ✅ Code owners approval (if applicable)
- ✅ Branch up-to-date with main
- ✅ No conflicts

### Code Owners & Review Assignments

Team members are auto-assigned for review based on code areas:

| Area | Owners |
|------|--------|
| Backend API | `@backend-lead` |
| Database/Prisma | `@db-specialist` |
| Frontend | `@frontend-lead` |
| DevOps/Config | `@devops` |

**See:** [.github/CODEOWNERS](.github/CODEOWNERS) for detailed ownership

### Commit Message Format

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <subject>
```

**Types:** `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `chore`

**Examples:**
```bash
git commit -m "feat(batch): Add temperature validation"
git commit -m "fix(complaint): Resolve severity escalation"
git commit -m "docs(prisma): Add transaction guide"
git commit -m "perf(query): Optimize dashboard aggregation"
```

### Workflow Example: Adding a Feature

```bash
# 1. Create feature branch
git checkout -b feature/batch-qr-generation

# 2. Make changes and commit
git commit -m "feat(batch): Generate QR code for food batches"
git commit -m "feat(batch): Link QR code to batch record"

# 3. Push to remote
git push origin feature/batch-qr-generation

# 4. Create PR on GitHub with description

# 5. Respond to review feedback
git commit -m "refactor(batch): Improve QR error handling"
git push origin feature/batch-qr-generation

# 6. After approval, merge via GitHub UI

# 7. Clean up local branch
git branch -d feature/batch-qr-generation
```

### Review Expectations

- **Response Time:** 24 hours for review feedback
- **Feedback Style:** Constructive and actionable
- **Questions:** Ask clarifying questions when needed
- **Approvals:** Clear approval or change requests only

### Responsibilities

**Developers:**
- Follow branch naming conventions
- Write quality PRs with meaningful descriptions
- Respond to feedback promptly
- Review 2+ PRs per week (minimum)

**Reviewers:**
- Provide constructive feedback
- Check code quality and security
- Verify tests and documentation
- Approve when satisfied

**Maintainers:**
- Enforce branch protection
- Monitor branch health
- Review for conflicts or blockers

---

## �🚀 Setup Instructions

### Prerequisites

- Node.js 20+
- PostgreSQL 16+
- Redis 7+
- Docker & Docker Compose (optional but recommended)
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd S67-Jan2026-PSM-Scalable-Backend-Driven-Web-Stack-Digital-Traceability-Stack
```

### 2. Backend Setup

```bash
# Navigate to backend
cd Back-end

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your configuration

# Start PostgreSQL and Redis with Docker
docker-compose up -d postgres redis

# Run database migrations
npm run prisma:migrate

# Generate Prisma Client
npm run prisma:generate

# Start development server
npm run dev
```

Backend will run on `http://localhost:3001`

### 3. Frontend Setup

```bash
# Navigate to frontend
cd my-app

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with backend API URL

# Start development server
npm run dev
```

Frontend will run on `http://localhost:3000`

### 4. Docker Setup (All Services)

```bash
# From root directory
cd Back-end
docker-compose up --build

# This will start:
# - PostgreSQL on port 5432
# - Redis on port 6379
# - Backend API on port 3001
```

---

## 📅 Sprint Timeline (4 Weeks)

| Week | Focus Area | Milestones |
|------|-----------|------------|
| **Week 1** | Setup & Design | ✅ Architecture finalized<br>✅ Data models designed<br>✅ Backend environment setup<br>⏳ Blockchain network setup<br>⏳ UX wireframes |
| **Week 2** | Core Development | ⏳ Supplier onboarding APIs<br>⏳ QR generation logic<br>⏳ Kitchen validation workflows<br>⏳ Frontend dashboards |
| **Week 3** | Integration & Testing | ⏳ IoT data ingestion<br>⏳ Blockchain hashing<br>⏳ End-to-end flow testing<br>⏳ Frontend-backend integration |
| **Week 4** | Finalization & Deployment | ⏳ MVP freeze<br>⏳ UI polish<br>⏳ Incident demo<br>⏳ Documentation<br>⏳ Production deployment |

---

## 👨‍💻 Team & Responsibilities

| Role | Team Member | Responsibilities |
|------|-------------|------------------|
| **Product & Compliance Lead** | Manoj | Business logic, FSSAI alignment, stakeholder requirements |
| **Backend Lead** | Backend Team | Blockchain integration, APIs, incident workflows |
| **Frontend Lead** | Member B | Web dashboards, QR flows, passenger portal |
| **IoT & Integration Lead** | Member C | Sensor data ingestion, alerts, cloud sync |
| **DevOps & QA** | All Members | CI/CD, deployment, testing, monitoring |

---

## 📊 Success Metrics

| Metric | Target | Status |
|--------|--------|--------|
| Supplier Onboarding Coverage | 100% in pilot zone | 🟡 Pending |
| End-to-End Trace Time | < 60 seconds | 🟡 Pending |
| Incident Resolution Time | Weeks → Minutes | 🟡 Pending |
| Compliance Overrides | Zero manual overrides | 🟡 Pending |
| Passenger Feedback | Positive via QR portal | 🟡 Pending |
| Demo Review | Mentor/regulator approval | 🟡 Pending |

---

## ⚠️ Risks & Mitigation

| Risk | Impact | Mitigation |
|------|--------|------------|
| Supplier resistance to digital onboarding | Delayed adoption | Mandatory compliance + phased rollout |
| IoT device failure | Data gaps | Redundant sensors + alerts |
| Blockchain learning curve | Dev slowdown | Pre-built frameworks + limited smart contracts |
| Connectivity issues in trains | Missed scans | Offline-first QR with delayed sync |
| Data privacy concerns | Regulatory issues | GDPR/compliance-aligned data handling |

---

## 📚 Documentation

- [Backend README](./Back-end/README.md) - Backend setup and API documentation
- [Frontend README](./my-app/README.md) - Frontend setup and component guide
- Architecture Diagram (Coming soon)
- API Documentation (Coming soon)
- Deployment Guide (Coming soon)

---

## 🔒 Security

- ✅ JWT-based authentication
- ✅ Role-based access control (RBAC)
- ✅ Password hashing with bcrypt
- ✅ Input validation on all endpoints
- ✅ CORS and Helmet security headers
- ✅ Environment variable protection
- ✅ Blockchain-backed audit trails

---

## 📜 License

ISC License - See [LICENSE](LICENSE) file for details

---

## 🤝 Contributing

This is a sprint-based project with clear ownership. For contributions:

1. Create feature branches from `develop`
2. Use conventional commits (feat:, fix:, docs:)
3. Submit PRs with clear descriptions
4. Require code review before merging

---

## 📞 Contact & Support

For questions or issues:
- **Product Lead**: Manoj
- **Team Repository**: [GitHub Repository URL]
- **Documentation**: See `/docs` folder

---

<div align="center">

**Built with ❤️ for Railway Food Safety**

*Transforming railway catering from reactive to predictive risk management*

</div>