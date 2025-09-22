# Project Structure

This document outlines the recommended project structure for the TanStack GraphQL Boilerplate and describes where different types of files should be placed.

## Overview

```
src/
├── components/          # Reusable UI components
├── constants/           # Application constants
├── hooks/              # Custom React hooks
├── lib/                # Utility libraries and configurations
├── locales/            # Internationalization files
├── modules/            # Feature-based modules
├── providers/          # React context providers
├── routes/             # Route components
├── styles.css          # Global styles
├── types/              # TypeScript type definitions
├── main.tsx            # Application entry point
├── routeTree.gen.ts    # Generated route tree (TanStack Router)
└── reportWebVitals.ts  # Performance monitoring
```

## Directory Guidelines

### `/src/components/`

Place reusable UI components that can be used across different parts of the application.

**Structure:**

```
components/
├── ui/                 # Basic UI components (buttons, inputs, etc.)
│   ├── button.tsx
│   ├── accordion.tsx
│   ├── alert.tsx
│   └── sonner.tsx
├── loader.tsx          # Loading component
├── error.tsx           # Error boundary component
└── not-found.tsx       # 404 component
```

**When to use:**

- Reusable UI elements
- Layout components
- Generic utility components

### `/src/modules/`

Feature-based organization where each module represents a specific domain or feature of the application.

**Structure:**

```
modules/
└── auth/               # Authentication module
    ├── graphql/        # GraphQL operations for auth
    │   ├── fragments.ts
    │   ├── mutations.ts
    │   └── queries.ts
    └── hooks/          # Auth-specific hooks
        ├── use-current-user-query.ts
        ├── use-login-mutation.ts
        └── use-logout-mutation.ts
```

**When to use:**

- Feature-specific components
- Business logic related to a specific domain
- GraphQL operations for a feature
- Feature-specific hooks and utilities

### `/src/providers/`

React context providers for global state management and app-wide configurations.

**Structure:**

```
providers/
├── auth-provider.tsx   # Authentication context
├── query-provider.tsx  # GraphQL client provider
├── theme-provider.tsx  # Theme/dark mode provider
└── index.tsx          # Provider composition
```

**When to use:**

- Global state management
- App-wide configurations
- Context providers that wrap the entire app

### `/src/routes/`

Route components using TanStack Router conventions.

**Structure:**

```
routes/
├── __root.tsx         # Root route layout
└── index.tsx          # Home page route
```

**When to use:**

- Page-level components
- Route-specific layouts
- Route guards and loaders

### `/src/lib/`

Utility libraries, configurations, and helper functions.

**Current files:**

```
lib/
├── env.ts             # Environment variable handling
├── graphql.ts         # GraphQL client configuration
├── i18n.ts            # Internationalization setup
├── storage.ts         # Local storage utilities
└── utils.ts           # General utility functions
```

**When to use:**

- Third-party library configurations
- Utility functions
- API clients
- Helper functions

### `/src/types/`

TypeScript type definitions and generated types.

**Structure:**

```
types/
├── __generated__/     # Auto-generated GraphQL types
│   └── graphql.ts
├── index.ts          # Custom type definitions
└── pwa.d.ts          # PWA type declarations
```

**When to use:**

- Custom TypeScript interfaces and types
- Generated types from GraphQL schema
- Third-party library type extensions

### `/src/hooks/`

Custom React hooks that can be reused across the application.

**When to use:**

- Reusable stateful logic
- API integration hooks
- Custom behavior hooks

### `/src/constants/`

Application-wide constants and configuration values.

**When to use:**

- API endpoints
- Configuration values
- Enum-like constants
- Magic numbers and strings

### `/src/locales/`

Internationalization files for different languages.

**Current structure:**

```
locales/
└── en.json           # English translations
```

**When to use:**

- Translation files for different languages
- Locale-specific configurations

## File Naming Conventions

- **Components**: Use PascalCase for component files (e.g., `UserProfile.tsx`)
- **Hooks**: Prefix with `use` and use camelCase (e.g., `useAuthState.ts`)
- **Utilities**: Use kebab-case for utility files (e.g., `string-utils.ts`)
- **Constants**: Use kebab-case or camelCase (e.g., `api-endpoints.ts`)
- **Types**: Use kebab-case or camelCase (e.g., `user-types.ts`)

## Best Practices

1. **Colocate related files**: Keep GraphQL operations, hooks, and components related to a feature in the same module
2. **Use index files**: Create `index.ts` files to simplify imports
3. **Separate concerns**: Keep business logic separate from UI components
4. **Feature-first organization**: Organize by feature rather than file type for better scalability
5. **Keep components small**: Break down large components into smaller, focused ones
