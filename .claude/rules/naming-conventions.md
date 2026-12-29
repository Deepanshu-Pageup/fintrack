# Naming conventions

Use kebab-case for directory names and filenames. Preserve Expo Router's route filenames in `src/app/`. Use the screen suffix below for screen components outside the route directory.

| Entity | Convention | Example |
| --- | --- | --- |
| Directories | kebab-case | `transaction-history/` |
| Component files | kebab-case | `transaction-card.tsx` |
| Screen files | `.screen.tsx` | `dashboard.screen.tsx` |
| Component names | PascalCase | `TransactionCard` |
| Hooks | camelCase with a `use` prefix | `useTransactions` |
| Hook files | kebab-case | `use-transactions.ts` |
| Services | `.service.ts` | `auth.service.ts` |
| Schemas | `.schema.ts` | `transaction.schema.ts` |
| Types | `.types.ts` | `transaction.types.ts` |
| Constants | UPPER_SNAKE_CASE where appropriate | `API_BASE_URL` |
| Functions | camelCase | `formatCurrency` |
| Test files | `.test.tsx` or `.test.ts` | `button.test.tsx` |

Prefer named exports for reusable components, utilities, and hooks.
