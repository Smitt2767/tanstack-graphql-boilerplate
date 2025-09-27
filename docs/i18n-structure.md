# Internationalization (i18n) Structure Guide

This document outlines the organizational structure for translation keys in our application, following industry best practices for maintainability and scalability.

## 📁 Directory Structure

```
src/
├── lib/
│   └── i18n.ts                 # i18n configuration
├── locales/
│   ├── en.json                 # English translations
│   ├── es.json                 # Spanish translations (future)
│   ├── fr.json                 # French translations (future)
│   └── de.json                 # German translations (future)
└── hooks/
    └── useTranslation.ts       # Custom translation hooks (optional)
```

## 🏗️ Translation Key Structure

Our translation files follow a hierarchical structure organized by **context** and **scope**:

### 1. **Common** - Shared across the entire application

```json
{
  "common": {
    "actions": {}, // Action verbs (save, cancel, edit, etc.)
    "navigation": {}, // Navigation elements (back, next, etc.)
    "status": {}, // Status messages (loading, success, error, etc.)
    "feedback": {}, // User feedback messages
    "forms": {}, // Form validation and labels
    "time": {} // Time-related terms
  }
}
```

### 2. **Pages** - Page-specific translations

```json
{
  "pages": {
    "home": {}, // Home page
    "dashboard": {}, // Dashboard page
    "profile": {}, // Profile page
    "settings": {}, // Settings page
    "login": {}, // Login page
    "register": {}, // Registration page
    "logout": {}, // Logout page
    "forgotPassword": {}, // Forgot password page
    "resetPassword": {}, // Reset password page
    "notFound": {}, // 404 page
    "error": {} // Error page
  }
}
```

### 3. **Components** - Reusable component translations

```json
{
  "components": {
    "header": {}, // Header component
    "footer": {}, // Footer component
    "dataTable": {}, // Data table component
    "modal": {}, // Modal component
    "loading": {} // Loading states
  }
}
```

## 📝 Naming Conventions

### Key Naming Rules:

1. **Use camelCase** for all keys
2. **Be descriptive** but concise
3. **Group related items** under common parent keys
4. **Use consistent naming** across similar contexts

### Examples:

✅ **Good:**

```json
{
  "pages": {
    "login": {
      "emailLabel": "Email Address",
      "emailPlaceholder": "Enter your email",
      "errors": {
        "invalidCredentials": "Invalid email or password",
        "accountLocked": "Account has been locked"
      }
    }
  }
}
```

❌ **Bad:**

```json
{
  "pages": {
    "login_email_label": "Email Address",
    "login-email-placeholder": "Enter your email",
    "error_invalid_creds": "Invalid email or password",
    "account_locked_msg": "Account has been locked"
  }
}
```

## 🎯 Usage Examples

### Basic Translation

```typescript
import { useTranslation } from 'react-i18next'

function LoginForm() {
  const { t } = useTranslation()

  return (
    <form>
      <label>{t('pages.login.emailLabel')}</label>
      <input placeholder={t('pages.login.emailPlaceholder')} />
      <button>{t('common.actions.submit')}</button>
    </form>
  )
}
```

### With Interpolation

```typescript
// Translation with variables
{
  "pages": {
    "dashboard": {
      "welcome": "Welcome back, {{userName}}!"
    }
  }
}

// Usage
const { t } = useTranslation()
const welcomeMessage = t('pages.dashboard.welcome', { userName: 'John' })
```

### With Pluralization

```typescript
// Translation with plurals
{
  "components": {
    "dataTable": {
      "itemCount": "{{count}} item",
      "itemCount_plural": "{{count}} items"
    }
  }
}

// Usage
const { t } = useTranslation()
const itemText = t('components.dataTable.itemCount', { count: items.length })
```

## 🆕 Adding New Translation Keys

### Step 1: Determine the Category

Ask yourself:

- Is this text **shared across multiple components**? → `common`
- Is this **page-specific**? → `pages.{pageName}`
- Is this for a **reusable component**? → `components.{componentName}`

### Step 2: Choose the Right Subcategory

- **Actions**: Buttons, clickable elements
- **Labels**: Form labels, field names
- **Messages**: Success/error messages, notifications
- **Titles**: Page titles, section headers
- **Descriptions**: Help text, explanations

### Step 3: Add the Key

```json
{
  "pages": {
    "products": {
      "list": {
        "title": "Product Catalog",
        "addButton": "Add New Product",
        "filters": {
          "category": "Category",
          "priceRange": "Price Range",
          "availability": "Availability"
        },
        "table": {
          "columns": {
            "name": "Product Name",
            "price": "Price",
            "stock": "Stock",
            "actions": "Actions"
          }
        },
        "messages": {
          "noProducts": "No products found",
          "loadingProducts": "Loading products...",
          "deleteSuccess": "Product deleted successfully"
        }
      }
    }
  }
}
```

## 🔄 Best Practices

### 1. **Consistent Structure**

Always follow the same pattern for similar contexts:

```json
{
  "pages": {
    "users": {
      "list": { "title": "", "addButton": "", "table": {} },
      "form": { "title": "", "fields": {}, "actions": {} },
      "messages": { "success": "", "errors": {} }
    },
    "products": {
      "list": { "title": "", "addButton": "", "table": {} },
      "form": { "title": "", "fields": {}, "actions": {} },
      "messages": { "success": "", "errors": {} }
    }
  }
}
```

### 2. **Avoid Deep Nesting**

Limit nesting to 4 levels maximum for readability:

```json
// ✅ Good (3 levels)
"pages.users.form.title"

// ❌ Too deep (5+ levels)
"pages.users.form.sections.personal.fields.firstName.label"
```

### 3. **Group Related Errors**

Always group error messages together:

```json
{
  "pages": {
    "login": {
      "errors": {
        "invalidCredentials": "Invalid email or password",
        "accountLocked": "Account locked",
        "networkError": "Network connection failed"
      }
    }
  }
}
```

### 4. **Use Interpolation for Dynamic Content**

```json
{
  "common": {
    "feedback": {
      "itemsSelected": "{{count}} items selected",
      "lastUpdated": "Last updated {{date}}",
      "welcomeUser": "Welcome back, {{name}}!"
    }
  }
}
```

## 🌍 Adding New Languages

### 1. Create New Locale File

```bash
# Add Spanish translations
touch src/locales/es.json
```

### 2. Update i18n Configuration

```typescript
// src/lib/i18n.ts
import en from '../locales/en.json';
import es from '../locales/es.json';

const resources = {
  en: { translation: en },
  es: { translation: es },
};
```

### 3. Copy Structure from English

Start with the English file structure and translate values:

```json
{
  "common": {
    "actions": {
      "save": "Guardar",
      "cancel": "Cancelar",
      "edit": "Editar"
    }
  }
}
```

## 🛠️ Tools and Utilities

### Translation Management

- **i18next-parser**: Extract translation keys from code
- **i18next-scanner**: Scan codebase for missing translations
- **Locize**: Online translation management platform

### VS Code Extensions

- **i18n Ally**: Translation management in editor
- **Auto Rename Tag**: Helps with HTML/JSX editing

## 📋 Checklist for New Features

When adding a new feature/page:

- [ ] Identify all user-facing text
- [ ] Determine appropriate translation categories
- [ ] Add keys following naming conventions
- [ ] Group related translations together
- [ ] Use interpolation for dynamic content
- [ ] Test with different languages (if available)
- [ ] Update this documentation if new patterns emerge

---

**Remember**: Consistent structure and naming make translations easier to maintain and expand as your application grows!
