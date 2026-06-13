# Git Workflow

## Branch Naming Convention

- `main` - Production ready code
- `develop` - Development branch
- `feature/*` - Feature branches (e.g., `feature/ppdb-module`)
- `bugfix/*` - Bug fix branches (e.g., `bugfix/login-issue`)
- `hotfix/*` - Hotfix branches (e.g., `hotfix/critical-bug`)

## Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (no logic change)
- `refactor` - Code refactoring
- `perf` - Performance improvement
- `test` - Test additions/modifications
- `chore` - Build process, dependency updates

### Example Commits

```
feat(auth): add JWT authentication

- Implement login endpoint
- Add token verification middleware
- Add refresh token functionality

Closes #123
```

```
fix(ppdb): fix validation error on registrant form

- Fix empty field validation
- Add proper error messages
- Update form styling

Fixes #456
```

## Pull Request Process

1. Create feature branch from `develop`
   ```bash
   git checkout -b feature/your-feature develop
   ```

2. Make changes and commit
   ```bash
   git add .
   git commit -m "feat(module): description"
   ```

3. Push to remote
   ```bash
   git push origin feature/your-feature
   ```

4. Create Pull Request
   - Title: Clear description
   - Description: What changed and why
   - Checklist: Mark completed items

5. Code review and merge
   - At least 1 approval required
   - All checks must pass
   - Squash and merge to main/develop

## Code Review Checklist

- [ ] Code follows style guide
- [ ] No console logs or debug code
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
- [ ] Performance impact considered

## Release Process

1. Create release branch
   ```bash
   git checkout -b release/v1.0.0 develop
   ```

2. Update version numbers
   - package.json
   - backend version
   - frontend version

3. Create PR to main and develop

4. After merge, tag the release
   ```bash
   git tag -a v1.0.0 -m "Release version 1.0.0"
   git push origin v1.0.0
   ```

---

For more information, see CONTRIBUTING.md
