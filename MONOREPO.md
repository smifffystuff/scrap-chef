# Scrap Chef - Monorepo

A recipe generation app powered by the Anthropic API. Features both a Next.js web app and a React Native mobile app (Expo) that share types, schemas, and API utilities.

## 📁 Project Structure

```
scrap-chef/
├─ web/                          # Next.js 16 web application
│  ├─ app/
│  │  ├─ api/generate-recipe/   # Backend API route (Anthropic integration)
│  │  ├─ components/            # React components
│  │  ├─ context/               # React Context (RecipeContext)
│  │  ├─ hooks/                 # Custom hooks (usePantry, useRecipe)
│  │  ├─ types/                 # Re-exports from @scrap-chef/core
│  │  ├─ globals.css            # Global styles + Tailwind
│  │  └─ page.tsx               # Home page
│  ├─ package.json
│  └─ tsconfig.json
│
├─ mobile/                       # Expo React Native app
│  ├─ src/
│  │  ├─ app/                   # Navigation setup
│  │  ├─ screens/               # Screen components
│  │  ├─ components/            # React Native components
│  │  ├─ context/               # RecipeContext (RN version)
│  │  ├─ hooks/                 # Custom hooks (usePantry with AsyncStorage)
│  │  └─ constants/             # Theme, styling constants
│  ├─ app.json                  # Expo configuration
│  ├─ package.json
│  └─ tsconfig.json
│
├─ packages/
│  └─ core/                      # Shared code workspace
│     ├─ src/
│     │  ├─ types/              # Recipe, GenerateRecipeInput, etc.
│     │  ├─ api/                # HTTP client, generateRecipe() function
│     │  └─ hooks/              # Universal useApi() hook
│     ├─ package.json
│     └─ tsconfig.json
│
├─ documents/
│  └─ plans/                     # Migration and architecture docs
│
├─ package.json                  # Monorepo root (npm workspaces)
├─ .env.example                  # Environment variables template
└─ README.md                     # This file
```

## 🚀 Quick Start

### Prerequisites

- Node.js v18+
- npm (v7+)
- For mobile: Expo CLI and Expo Go app

### Installation

1. **Clone and install:**

```bash
cd scrap-chef
npm install
```

2. **Set up environment variables:**

```bash
cp .env.example .env
```

Edit `.env`:

```
# Web app
ANTHROPIC_API_KEY=your_key_here

# Mobile app (URL of your backend)
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000
```

### Run Web App

```bash
cd web
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Run Mobile App

```bash
cd mobile
npm run dev
```

Scan the QR code with Expo Go on your phone.

## 📦 Shared Code (`packages/core`)

All platform-agnostic code lives in `@scrap-chef/core`:

### Types

```typescript
import { Recipe, GenerateRecipeInput, RecipeContextValue } from '@scrap-chef/core';
```

### API Utilities

```typescript
import { generateRecipe, ApiClient } from '@scrap-chef/core';

const recipe = await generateRecipe('http://localhost:3000', {
  items: ['tomato', 'pasta'],
  filters: ['quick'],
});
```

### Hooks

```typescript
import { useApi } from '@scrap-chef/core';

const { isLoading, error, callGenerateRecipe } = useApi({
  baseURL: 'http://localhost:3000',
});
```

## 🔄 Data Flow

### Web App

```
PantrySection (add ingredients)
     ↓
FilterSection (add constraints)
     ↓
Button (submit)
     ↓
DashboardShell.generateRecipe()
     ↓
POST /api/generate-recipe (Next.js route)
     ↓
Anthropic API (claude-sonnet-4-6)
     ↓
RecipePanel (displays result)
```

### Mobile App

```
PantryScreen (add ingredients via AsyncStorage)
     ↓
FilterSection (add constraints)
     ↓
Button (submit)
     ↓
RecipeContext.generateRecipe()
     ↓
generateRecipe() from @scrap-chef/core
     ↓
POST {EXPO_PUBLIC_API_URL}/api/generate-recipe
     ↓
Web backend → Anthropic API
     ↓
RecipePanel (displays result)
```

## 💾 Data Persistence

| Platform | Pantry Items | Recipes | Filters |
|----------|--------------|---------|---------|
| Web      | localStorage | Context | Context |
| Mobile   | AsyncStorage | Context | Context |

## 🛠️ Development

### Build all packages

```bash
npm run build --workspaces
```

### Lint

```bash
npm run lint --workspaces
```

### Watch mode (core package)

```bash
cd packages/core
npm run dev
```

## 📱 Mobile App Setup Details

See [mobile/README.md](mobile/README.md) for:

- Environment variable configuration
- Simulator/device testing
- Building for distribution
- Troubleshooting

## 🌐 Web App Setup Details

The web app:

- Uses Next.js 16 App Router
- Calls `POST /api/generate-recipe` with items and filters
- Integrates with Anthropic API using `claude-sonnet-4-6`
- Persists pantry to browser localStorage
- Uses CSS Modules + Tailwind v4

### Backend Requirements

- `ANTHROPIC_API_KEY` environment variable must be set
- Anthropic SDK will be initialized in `web/app/api/generate-recipe/route.ts`

## 🔗 Backend Deployment

The web app's Next.js route handler serves both web and mobile clients:

1. **Local development**: Both apps call `http://localhost:3000`
2. **Production deployment**:
   - Deploy web app to Vercel, AWS, or self-hosted
   - Update `EXPO_PUBLIC_API_URL` in mobile app to point to deployed backend
   - Ensure CORS is configured if backend and mobile app are on different domains

## 🧪 Testing

### Web App

```bash
cd web
npm run dev
# Visit http://localhost:3000
# Test: add items, add filters, click "Generate Recipe"
```

### Mobile App

```bash
cd mobile
npm run dev
# Scan QR code with Expo Go
# Test: add items, add filters, submit
```

### Integration Testing

1. Add pantry items on both platforms
2. Add filter constraints
3. Generate recipe and verify:
   - Title, description, cooking time display correctly
   - Ingredients and steps are formatted properly
   - Errors are handled gracefully
4. Restart app and verify pantry persists

## 📚 Architecture Decisions

1. **Monorepo with workspaces**: Allows code sharing while keeping platforms independent
2. **Shared `core` package**: Types, schemas, and API utilities used by both apps
3. **Platform-specific storage**: localStorage (web) vs AsyncStorage (mobile)
4. **API abstraction**: Both apps call same backend endpoint; mobile specifies baseURL via env var
5. **Feature parity**: All features available on both web and mobile

## 🚧 Future Enhancements

- Cloud sync of pantry items across devices
- User authentication and saved recipes
- Recipe ratings and user feedback
- Shopping list export
- Offline support with local recipe cache
- Push notifications for recipe recommendations

## 🐛 Troubleshooting

### Mobile can't reach backend

- Verify `EXPO_PUBLIC_API_URL` is set correctly
- Use your machine's local IP, not `localhost`
- Ensure both devices are on the same WiFi
- Check backend is running on the specified URL

### Type errors in web app

- Run `npm run build --workspaces` to rebuild core package
- Verify imports use `@scrap-chef/core` not local paths

### AsyncStorage not persisting on mobile

- Clear app cache and restart
- Ensure `@react-native-async-storage/async-storage` is installed
- Check that `usePantry` hook is called in component tree

## 📄 License

MIT

## 👤 Contributing

See [CLAUDE.md](CLAUDE.md) for development guidelines specific to this codebase.
