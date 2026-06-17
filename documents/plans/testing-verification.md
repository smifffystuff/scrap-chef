# Testing & Verification Checklist

Use this checklist to validate the migration from Next.js to React Native + monorepo.

## ✅ Setup Verification

### Monorepo Structure
- [ ] `web/` directory contains all Next.js app files
- [ ] `mobile/` directory exists with Expo app structure
- [ ] `packages/core/` contains shared types, API, and hooks
- [ ] Root `package.json` defines workspaces: `["web", "mobile", "packages/core"]`
- [ ] All `package.json` files have correct dependencies

### Dependencies
- [ ] `pnpm install` completes without errors
- [ ] `packages/core` is linked as a workspace dependency in web and mobile
- [ ] No duplicate/conflicting versions of React, Zod, etc.

## 🧪 Code Verification

### Shared Types (`@scrap-chef/core`)
- [ ] `packages/core/src/types/recipe.ts` exports `Recipe` and `RecipeIngredient`
- [ ] `packages/core/src/types/context.ts` exports `RecipeContextValue` and `GenerateRecipeInput`
- [ ] `packages/core/src/types/index.ts` barrel exports all types
- [ ] Import test: `import { Recipe } from '@scrap-chef/core'` works in both web and mobile

### Shared API (`@scrap-chef/core`)
- [ ] `packages/core/src/api/client.ts` provides `ApiClient` class
- [ ] `packages/core/src/api/generate-recipe.ts` exports `generateRecipe()` function
- [ ] Function accepts `baseURL` and `GenerateRecipeInput`
- [ ] Function validates response with Zod schema
- [ ] Error handling works for network and validation errors

### Web App
- [ ] `web/app/context/RecipeContext.tsx` imports types from `@scrap-chef/core`
- [ ] `web/app/types/recipe.ts` re-exports from `@scrap-chef/core`
- [ ] `web/app/components/dashboard/DashboardShell.tsx` imports `GenerateRecipeInput` from `@scrap-chef/core`
- [ ] No TypeScript errors in web app: `cd web && npx tsc --noEmit`
- [ ] ESLint passes: `cd web && npm run lint`

### Mobile App
- [ ] `mobile/src/context/RecipeContext.tsx` imports types from `@scrap-chef/core`
- [ ] `mobile/src/hooks/usePantry.ts` uses AsyncStorage
- [ ] `mobile/src/hooks/useRecipe.ts` is context consumer
- [ ] All components use React Native primitives (View, Text, Pressable, etc.)
- [ ] No TypeScript errors: `cd mobile && npx tsc --noEmit`

## 🚀 Runtime Verification

### Web App Build & Run
```bash
cd web
npm run build   # Should complete without errors
npm run dev     # Should start dev server on :3000
```

- [ ] Dev server starts without errors
- [ ] http://localhost:3000 loads in browser
- [ ] Page renders without console errors
- [ ] Tailwind styles are applied (colors, spacing look correct)

### Web App Functionality
- [ ] Can add pantry items
- [ ] Can remove pantry items
- [ ] Pantry items persist across page refresh (localStorage)
- [ ] Can add filter constraints
- [ ] "Generate Recipe" button is enabled when items exist
- [ ] Button click triggers API call to `/api/generate-recipe`
- [ ] Recipe loads and displays correctly
  - [ ] Title, description visible
  - [ ] Cooking time and servings shown
  - [ ] Ingredients list formatted correctly
  - [ ] Steps numbered and readable
  - [ ] Notes display if present
- [ ] Error handling works when API fails
- [ ] Loading state shows while generating

### Mobile App Build & Run

```bash
cd mobile
npm run dev  # Should start Expo dev server
```

- [ ] Expo dev server starts without errors
- [ ] QR code displayed in terminal
- [ ] Expo Go app scans QR and opens app
- [ ] App loads without crashes
- [ ] No red error screen or yellow warnings

### Mobile App Functionality
- [ ] Can add pantry items via text input
- [ ] Can remove items (Remove button works)
- [ ] Pantry items persist across app restart (AsyncStorage)
- [ ] Can add filter constraints (3 input fields visible)
- [ ] "Generate Recipe" button present and clickable
- [ ] Button triggers API call with correct baseURL
- [ ] Recipe displays correctly:
  - [ ] Title, description visible
  - [ ] Cooking time and servings shown
  - [ ] Ingredients list scrollable
  - [ ] Steps numbered
  - [ ] Notes display if present
- [ ] Loading spinner shows while generating
- [ ] Error message displays if API fails

## 🔗 API Integration

### Backend Endpoint (`web/app/api/generate-recipe/route.ts`)
- [ ] Route accepts `POST` requests
- [ ] Request body parsed correctly: `{ items, filters }`
- [ ] Anthropic API called with correct model: `claude-sonnet-4-6`
- [ ] Zod schema validates response
- [ ] Response returned as JSON: `{ recipe: { title, ... } }`
- [ ] Error handling returns meaningful error messages

### Cross-Origin Requests (Mobile → Backend)
- [ ] Mobile app can reach backend URL via HTTP
  - [ ] Use local IP (e.g., `192.168.1.100:3000`), not `localhost`
  - [ ] Both devices on same WiFi
- [ ] No CORS errors in mobile console
- [ ] API request includes `Content-Type: application/json` header

## 📊 Data Persistence

### Web App (localStorage)
```javascript
// Open browser DevTools → Application → Local Storage
```

- [ ] `pantry_items` key exists after adding items
- [ ] Value is valid JSON: `[{ id, name }, ...]`
- [ ] Persists across page refresh
- [ ] Clears when items are removed

### Mobile App (AsyncStorage)
```typescript
// No UI display, but test indirectly:
// 1. Add items
// 2. Restart app
// 3. Items should still be there
```

- [ ] Items persist after app is force-closed and reopened
- [ ] Multiple items can be stored
- [ ] Correct format stored (JSON string)

## 🎯 End-to-End Workflow

### Web App Workflow
1. [ ] Open http://localhost:3000
2. [ ] Add ingredient: "tomato"
3. [ ] Add ingredient: "pasta"
4. [ ] Add ingredient: "garlic"
5. [ ] Add constraint: "vegetarian"
6. [ ] Click "Generate Recipe"
7. [ ] Wait for loading spinner
8. [ ] Recipe displays successfully
9. [ ] Refresh page → pantry items still there
10. [ ] Remove one item
11. [ ] Add different item
12. [ ] Generate new recipe → works

### Mobile App Workflow
1. [ ] Start Expo dev server
2. [ ] Scan QR with Expo Go
3. [ ] App loads
4. [ ] Add ingredient: "chicken"
5. [ ] Add ingredient: "rice"
6. [ ] Add constraint: "quick meal"
7. [ ] Tap "Generate Recipe"
8. [ ] Wait for loading state
9. [ ] Recipe displays
10. [ ] Restart app (swipe up/back button)
11. [ ] Ingredients still there (AsyncStorage)
12. [ ] Generate new recipe → works

## 🛠️ Build & Deployment Readiness

### Web App
- [ ] No TypeScript errors: `cd web && npx tsc --noEmit`
- [ ] No ESLint errors: `cd web && npm run lint`
- [ ] Production build succeeds: `cd web && npm run build`
- [ ] Built app ready for deployment to Vercel/AWS

### Mobile App
- [ ] No TypeScript errors: `cd mobile && npx tsc --noEmit`
- [ ] Development build ready: `cd mobile && npm run dev` works
- [ ] Can test on real device via Expo Go
- [ ] Ready for EAS Build (for App Store/Play Store):
  ```bash
  npm install -g eas-cli
  eas build -p ios
  eas build -p android
  ```

## 🔍 Code Quality

### Types & Imports
- [ ] No `any` types used (except where necessary)
- [ ] All imports resolve correctly
- [ ] No circular dependencies
- [ ] Shared code in `@scrap-chef/core` is platform-agnostic

### Documentation
- [ ] [MONOREPO.md](MONOREPO.md) describes structure and setup
- [ ] [mobile/README.md](mobile/README.md) covers mobile app setup
- [ ] `.env.example` documents all required env vars
- [ ] Comments explain non-obvious code sections

## 📋 Final Checklist

- [ ] All phases complete (1-6)
- [ ] No breaking changes to web app
- [ ] Mobile app fully functional
- [ ] Shared code works in both contexts
- [ ] Documentation is complete
- [ ] Ready for production deployment

---

## Notes

- Run these checks on clean machine (fresh `pnpm install`)
- Test on both Expo Go and real devices if possible
- Verify API endpoint accessibility before deployment
- Keep `.env` files in `.gitignore`, but commit `.env.example`
