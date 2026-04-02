# Contributing Guidelines

Welcome to the Digital Food Safety Traceability Platform! This guide will help you contribute effectively and maintain code quality.

## 🚀 Quick Start

### 1. Fork & Clone
```bash
git clone https://github.com/kalviumcommunity/S67-Jan2026-PSM-Scalable-Backend-Driven-Web-Stack.git
cd S67-Jan2026-PSM-Scalable-Backend-Driven-Web-Stack
```

### 2. Create Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Install Dependencies
```bash
cd Back-end && npm install
cd ../my-app && npm install
```

### 4. Make Changes & Test
```bash
npm run dev          # Start development server
npm run lint         # Check code style
npm test             # Run tests
npm run build        # Build project
```

### 5. Commit & Push
```bash
git commit -m "feat: Add your feature"
git push origin feature/your-feature-name
```

### 6. Create Pull Request
Open GitHub and create PR with description following the template.

## 📋 Branch Strategy

See [.github/BRANCH_STRATEGY.md](.github/BRANCH_STRATEGY.md) for detailed information on:
- Branch naming conventions
- Commit message format
- Branch protection rules
- PR process
- Review checklist

### Quick Reference

| Branch Type | Format | Purpose |
|-------------|--------|---------|
| Feature | `feature/name` | New functionality |
| Fix | `fix/name` | Bug fixes |
| Docs | `docs/name` | Documentation |
| Chore | `chore/name` | Maintenance |
| Refactor | `refactor/name` | Code improvements |

## ✅ Before Submitting PR

- [ ] Branch follows naming convention: `feature/xyz`
- [ ] Commits have meaningful messages (conventional commits)
- [ ] Code builds: `npm run build` ✅
- [ ] Linting passes: `npm run lint` ✅
- [ ] Tests pass: `npm test` ✅
- [ ] No console errors or warnings
- [ ] No hardcoded secrets or API keys
- [ ] Updated README if needed
- [ ] Updated Prisma schema if DB changes
- [ ] Linked to GitHub issue (if applicable)

## 📝 Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Examples
```bash
git commit -m "feat(supplier): Add hygiene scoring system"
git commit -m "fix(batch): Resolve temperature validation bug"
git commit -m "docs: Update transaction guide"
git commit -m "perf(dashboard): Optimize aggregation queries"
```

## 🔍 Code Review Process

All PRs require:
- ✅ 2 approvals from code reviewers
- ✅ All status checks passing (lint, build, test)
- ✅ CODEOWNERS approval (if applicable)
- ✅ Branch up-to-date with main
- ✅ No conflicts

### Review Expectations
- **Response time:** 24 hours for review requests
- **Feedback:** Constructive and actionable
- **Questions:** Ask clarifying questions when needed
- **Changes:** Respond to all feedback

## 📂 Project Structure

### Backend
```
Back-end/
├── src/services/       # Business logic (transactions, optimization)
├── src/routes/         # API endpoints
├── src/utils/          # Helper functions
├── database/           # Prisma client setup
└── prisma/             # Schema & migrations
```

### Frontend
```
my-app/
├── app/                # Next.js app directory
├── components/         # React components
└── public/             # Static assets
```

## 💻 Development Setup

### Backend

```bash
cd Back-end

# Environment setup
cp .env.example .env
# Update .env with your database credentials

# Install dependencies
npm install

# Generate Prisma Client
npm run prisma:generate

# Run migrations (creates/updates schema)
npm run prisma:migrate

# Seed database with test data
npm run prisma:seed

# Start development server
npm run dev

# Or use Docker
docker-compose up
```

### Frontend

```bash
cd my-app

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🧪 Testing

### Backend
```bash
# Run all tests
npm test

# Run specific test file
npm test -- supplierService.test.ts

# Watch mode
npm test -- --watch
```

### Linting & Formatting
```bash
# Check code style
npm run lint

# Fix style issues
npm run lint -- --fix

# Format code
npm run format
```

## 🏗️ Architecture Overview

### Database Layer (Prisma)
- 11 models: User, Supplier, FoodBatch, Complaint, Incident, etc.
- Automatic migrations with version control
- Seed script for development data

### Transaction Services
- Atomic operations with automatic rollback
- Pre-validation to prevent failures
- Retry logic with exponential backoff

### Query Optimization
- Selective field selection
- Pagination for large datasets
- Batch operations for efficiency
- Strategic includes to avoid N+1 queries

### API Routes
- Authentication & authorization
- Role-based access control (RBAC)
- Input validation with express-validator

## 🔒 Security Guidelines

- ✅ Never commit `.env` file with secrets
- ✅ Always validate user input
- ✅ Hash passwords with bcryptjs
- ✅ Use HTTPS in production
- ✅ Implement CORS/CSRF protections
- ✅ Don't expose sensitive data in logs
- ✅ Review dependencies for vulnerabilities
- ✅ Follow OWASP guidelines

## 📚 Documentation

When adding features, update:
- [ ] README.md with setup instructions
- [ ] Code comments for complex logic
- [ ] API documentation for endpoints
- [ ] Prisma schema documentation
- [ ] Migration explanations

## 🐛 Reporting Bugs

1. Check if issue already exists
2. Create issue with:
   - Clear title
   - Description of the problem
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/logs if applicable
3. Link to related PRs/issues
4. Apply appropriate labels

## 💡 Suggesting Features

1. Open a discussion issue
2. Describe the feature and use case
3. Provide mockups/examples if applicable
4. Get feedback from maintainers
5. Create feature branch and implement

## 🏆 Code Review Standards

### For Authors
- ✅ Keep PRs focused (single feature)
- ✅ Write clear descriptions
- ✅ Respond to feedback kindly
- ✅ Make small, logically grouped changes
- ✅ Test thoroughly before submitting

### For Reviewers
- ✅ Provide constructive feedback
- ✅ Ask questions instead of assuming
- ✅ Approve or request changes clearly
- ✅ Check security and performance
- ✅ Respect author's implementation choices

## 📞 Communication

- **Slack:** `#dev-workflow` for process questions
- **Discord:** Main community server
- **GitHub Issues:** Questions tagged `question`
- **Code Review Comments:** For technical feedback
- **Meeting:** Weekly sync on Fridays

## 🛠️ Tools

- **Language:** TypeScript
- **Runtime:** Node.js 20+
- **Framework:** Express.js
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Cache:** Redis
- **Frontend:** Next.js 14+
- **Package Manager:** npm
- **Linter:** ESLint
- **Formatter:** Prettier

## 📖 Resources

- [Prisma Documentation](https://www.prisma.io/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Git Workflow Guide](.github/BRANCH_STRATEGY.md)
- [PR Template](.github/pull_request_template.md)
- [Code Owners](.github/CODEOWNERS)

## 🎓 Learning Path

### Backend Development
1. Understand data models (Prisma schema)
2. Learn transaction patterns
3. Implement services with error handling
4. Write robust API endpoints
5. Add tests and documentation

### Frontend Development
1. Learn Next.js app structure
2. Build reusable components
3. Implement state management
4. Connect to backend APIs
5. Optimize performance

## ⚖️ License

This project is licensed under the MIT License - see LICENSE file for details.

## 🙏 Thank You!

Thank you for contributing! Your efforts help make food safety better for everyone. 🚀

---

**Questions?** Open an issue or ask in Slack. We're here to help! 💪
