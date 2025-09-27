# TanStack GraphQL Boilerplate

A modern React application built with TanStack Router, Vite, TypeScript, and Tailwind CSS. This boilerplate provides a solid foundation for building scalable web applications with GraphQL integration.

## Features

- ⚡ **Vite** - Fast build tool and dev server
- 🚀 **TanStack Router** - Type-safe file-based routing
- 📱 **PWA Ready** - Service worker and offline support
- 🎨 **Tailwind CSS** - Utility-first styling
- 🌙 **Dark Mode** - Theme switching with custom theme-provider
- 🧪 **Vitest** - Fast unit testing
- 📏 **ESLint & Prettier** - Code linting and formatting
- 🔍 **TypeScript** - Static type checking
- 🎯 **Shadcn/ui** - Modern component library

## Available Commands

### Development

- `pnpm dev` - Start development server on port 3000
- `pnpm start` - Alias for dev command

### Building

- `pnpm build` - Build for production (Vite + TypeScript compilation)
- `pnpm serve` - Preview production build locally

### Testing

- `pnpm test` - Run all tests with Vitest

### Code Quality

- `pnpm lint` - Run ESLint with max 0 warnings
- `pnpm lint:fix` - Auto-fix ESLint issues
- `pnpm format` - Format code with Prettier
- `pnpm format:check` - Check if code is properly formatted
- `pnpm type-check` - Run TypeScript type checking
- `pnpm check` - Run format, lint:fix, and type-check in sequence

### Git Hooks

- `pnpm prepare` - Setup Husky git hooks

## Getting Started

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

## Commit Message Convention

This project follows [Conventional Commits](https://www.conventionalcommits.org/) with specific rules enforced by commitlint:

### Format

```
<type>: <description>
```

### Available Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, etc.)
- `refactor` - Code refactoring
- `perf` - Performance improvements
- `test` - Adding or updating tests
- `build` - Build system changes
- `ci` - CI/CD changes
- `chore` - Maintenance tasks
- `revert` - Reverting changes

### Examples

```bash
# Good commit messages
feat: add user authentication system
fix: resolve navigation bug on mobile devices
docs: update API documentation
style: format code with prettier
refactor: extract utility functions to separate module
perf: optimize image loading performance
test: add unit tests for user service
build: update webpack configuration
ci: add GitHub Actions workflow
chore: update dependencies
revert: revert "add experimental feature"

# Bad commit messages (will be rejected)
Fix bug          # Missing type
feat: Add stuff  # Subject starts with uppercase
feat: add new feature.  # Subject ends with period
```

### Rules

- Header must not exceed 200 characters
- Subject must not be empty
- Subject must not start with uppercase
- Subject must not end with a period

## Requirements

- Node.js >= 22.18.x
- pnpm >= 10.14.x
