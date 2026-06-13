# Contributing to SIMS

Terima kasih telah tertarik untuk berkontribusi pada Sistem Informasi Manajemen Sekolah! Panduan ini akan membantu Anda memulai.

## Code of Conduct

Kami berkomitmen untuk memberikan lingkungan yang ramah dan inklusif. Mohon untuk:

- Gunakan bahasa yang menghormati dan profesional
- Hormati perspektif dan pengalaman orang lain
- Terima kritik konstruktif dengan positif
- Fokus pada apa yang terbaik untuk komunitas

## Mulai Berkontribusi

### 1. Fork Repository

Klik tombol "Fork" di GitHub untuk membuat copy pribadi dari repository.

### 2. Clone Repository

```bash
git clone https://github.com/your-username/website.git
cd website
```

### 3. Setup Development Environment

```bash
# Run setup script
bash setup.sh

# Atau manual:
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 4. Create Feature Branch

```bash
git checkout -b feature/your-feature-name develop
```

Lihat [GIT_WORKFLOW.md](GIT_WORKFLOW.md) untuk naming conventions.

### 5. Make Your Changes

- Write clean, readable code
- Follow the existing code style
- Add tests untuk fitur baru
- Update documentation jika diperlukan

### 6. Commit Your Changes

```bash
git add .
git commit -m "feat(scope): description of changes"
```

Lihat [GIT_WORKFLOW.md](GIT_WORKFLOW.md) untuk format commit message.

### 7. Push to Your Fork

```bash
git push origin feature/your-feature-name
```

### 8. Create Pull Request

1. Pergi ke GitHub repository original
2. Klik "New Pull Request"
3. Select your branch dan write description
4. Submit PR untuk review

## Development Guidelines

### Code Style

- **Backend (Node.js/TypeScript)**
  - Use TypeScript strict mode
  - Follow ESLint configuration
  - Format dengan Prettier
  - Use meaningful variable names
  - Maximum line length: 100 characters

- **Frontend (React/TypeScript)**
  - Use functional components dengan Hooks
  - Follow ESLint rules
  - Format dengan Prettier
  - Keep components small dan reusable
  - Use TypeScript untuk type safety

### Folder Structure

```
backend/
├── src/
│   ├── config/        # Configuration files
│   ├── models/        # Database models
│   ├── controllers/   # Request handlers
│   ├── routes/        # API routes
│   ├── middleware/    # Express middleware
│   ├── services/      # Business logic
│   └── utils/         # Utility functions
```

```
frontend/
├── src/
│   ├── components/    # Reusable components
│   ├── pages/         # Page components
│   ├── services/      # API calls
│   ├── context/       # Zustand stores
│   ├── hooks/         # Custom hooks
│   ├── styles/        # CSS files
│   └── utils/         # Utility functions
```

### Naming Conventions

**Backend:**
- Files: `camelCase.ts`
- Functions: `camelCase()`
- Constants: `UPPER_CASE`
- Classes: `PascalCase`
- Database models: `PascalCase`

**Frontend:**
- Components: `PascalCase.tsx`
- Files: `camelCase.ts` atau `PascalCase.tsx`
- Functions: `camelCase()`
- Constants: `UPPER_CASE`

### Testing

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

### Linting & Formatting

```bash
# Backend
cd backend
npm run lint       # Run ESLint
npm run format     # Format dengan Prettier

# Frontend
cd frontend
npm run lint       # Run ESLint
npm run format     # Format dengan Prettier
```

## Types of Contributions

### 🐛 Bug Reports

Jika menemukan bug:

1. Check [Issues](https://github.com/zakyafazalina-stack/website/issues) apakah sudah ada
2. Buat issue baru dengan template:
   - Description tentang bug
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Screenshots/logs (jika ada)

### 🚀 Feature Requests

Untuk feature baru:

1. Check discussions yang ada
2. Buat issue dengan label `enhancement`
3. Jelaskan use case dan benefit
4. Diskusikan sebelum membuat PR

### 📖 Documentation

Help improve documentation:

1. Fix typos atau klarifikasi
2. Update outdated information
3. Add missing documentation
4. Improve code comments

### 🔧 Code Improvements

- Refactor existing code
- Improve performance
- Add type safety
- Reduce code duplication

## Pull Request Process

### Sebelum Submit PR

1. **Update dari develop branch**
   ```bash
   git fetch origin
   git rebase origin/develop
   ```

2. **Resolve conflicts** jika ada

3. **Run tests**
   ```bash
   npm test
   ```

4. **Format code**
   ```bash
   npm run format
   ```

5. **Lint check**
   ```bash
   npm run lint
   ```

### PR Description Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Closes #123

## Testing
- [ ] Tested locally
- [ ] Added/updated tests
- [ ] All tests pass

## Checklist
- [ ] Code follows style guide
- [ ] No console.log or debug code
- [ ] Documentation updated
- [ ] No breaking changes
```

### Review Process

1. Minimal 1 maintainer approval diperlukan
2. All checks harus pass
3. Discussions akan dilakukan di PR comments
4. Implement feedback dan push kembali

## Questions or Need Help?

- Open an issue dengan label `question`
- Join Discord community (jika ada)
- Email: support@smane1.sch.id

## Recognition

Contributors akan diakui di:

- README.md
- Commit history
- Release notes

---

**Happy Contributing! 🎉**
