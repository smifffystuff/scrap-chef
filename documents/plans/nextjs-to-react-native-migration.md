# Plan: Migrate Next.js App to React Native + Expo Monorepo

## TL;DR
Convert scrap-chef into a monorepo with shared code. Keep the Next.js web app in `web/`, add an Expo React Native app in `mobile/`. Extract types, hooks, and business logic into a shared `packages/core/` package that both apps consume. Keep the Node.js backend running independently. Replace CSS Modules/Tailwind with React Native primitives. AsyncStorage replaces localStorage for mobile persistence.

---

## Steps

### Phase 1: Monorepo Setup (*can start immediately*)
1. Restructure project into workspaces:
   - Move current app files → `web/` (preserve structure)
   - Create `mobile/` directory (will contain Expo app)
   - Create `packages/core/` for shared code (types, hooks, API utilities)
   - Update root `package.json` to define workspaces: `["web", "mobile", "packages/core"]`

2. Create `packages/core/package.json`:
   - Export types from `types/recipe.ts` and `types/index.ts`
   - Include API client utilities (helper to call backend)
   - Include shared hooks that work in both environments (custom fetch logic)
   - Dependencies: only `zod`, `react` (peer dependency)

3. Create root `turbo.json` or `pnpm-workspace.yaml`:
   - Configure monorepo tooling (pnpm recommended for workspaces)
   - Define build pipeline (core builds first, then web/mobile)

### Phase 2: Extract Shared Code (*parallel with Phase 1*)
1. Move types to `packages/core/src/types/`:
   - `recipe.ts` (Recipe, RecipeIngredient types)
   - `context.ts` (RecipeContextValue, GenerateRecipeInput)
   - `pantry.ts` (pantry types)
   - `index.ts` (barrel export)

2. Create shared utilities in `packages/core/src/`:
   - `api/client.ts` — HTTP client factory (takes baseURL, handles request/response)
   - `api/generate-recipe.ts` — typed API call to POST /api/generate-recipe
   - `hooks/useApi.ts` — custom hook for calling the backend (returns response, loading, error)

3. Keep environment-specific code OUT of core:
   - Storage layer (localStorage vs AsyncStorage) stays in web/ and mobile/
   - Context providers stay where they're used (both apps define their own RecipeContext using shared types)

### Phase 3: Create React Native App (*depends on Phase 2*)
1. Initialize Expo app:
   ```bash
   cd mobile && npx create-expo-app scrap-chef --template --typescript
   ```
   Install dependencies:
   - `expo` (latest)
   - `react-native` (from Expo)
   - `@react-navigation/native` + stack navigator (for multi-screen app)
   - `@react-native-async-storage/async-storage` (localStorage equivalent)
   - `zod` (shared schema validation)
   - `packages/core` (local workspace dependency)

2. Create mobile app structure:
   ```
   mobile/
   ├─ app.json (Expo config: app name, icon, splash screen, etc.)
   ├─ package.json
   ├─ tsconfig.json
   ├─ src/
   │  ├─ app/
   │  │  ├─ index.tsx (root navigation)
   │  │  ├─ _layout.tsx (Nav stack layout)
   │  ├─ screens/
   │  │  ├─ RecipeScreen.tsx (equivalent to web's page.tsx + RecipePanel)
   │  │  ├─ PantryScreen.tsx (equivalent to web's Sidebar + PantrySection)
   │  ├─ components/
   │  │  ├─ ui/Button.tsx (React Native primitives)
   │  │  ├─ recipe/RecipePanel.tsx (adapted)
   │  │  ├─ pantry/PantrySection.tsx (adapted)
   │  │  ├─ filters/FilterSection.tsx (adapted)
   │  ├─ hooks/
   │  │  ├─ usePantry.ts (AsyncStorage instead of localStorage)
   │  │  ├─ useRecipe.ts (context consumer)
   │  ├─ context/
   │  │  ├─ RecipeContext.tsx (same as web, uses shared types)
   │  ├─ constants/
   │  │  ├─ theme.ts (colors, spacing, fonts — replaces CSS variables)
   ```

3. Implement `usePantry` hook for React Native:
   - Replace `useSyncExternalStore` + localStorage with AsyncStorage
   - Use `useEffect` + `useState` to load/save pantry items
   - Same public API: `{ items, addItem, removeItem }`

4. Create mobile-specific components:
   - Wrap React Native `<View>`, `<ScrollView>`, `<FlatList>`, `<Text>`, `<TextInput>`, `<Pressable>` primitives
   - Port CSS Module styles to React Native StyleSheet (inline styles or StyleSheet.create)
   - Adapt layout from CSS Grid/Flexbox to React Native Flexbox
   - Use theme constants for colors/fonts instead of CSS variables

### Phase 4: Update Backend (if needed)
- Verify `POST /api/generate-recipe` accepts requests from both origins (add CORS headers or check auth)
- Test endpoint with mobile client (may need to update `Content-Type` handling)
- No changes needed if backend already accepts standard JSON POST

### Phase 5: Integrate Shared Code
1. Update `web/components/sidebar/sidebar.module.css` → remove styles, keep layout logic
2. In `web/`:
   - Import types from `packages/core/types`
   - Use shared API utilities from `packages/core/api`
3. In `mobile/`:
   - Import types from `packages/core/types`
   - Use shared API utilities from `packages/core/api`
   - Implement AsyncStorage-based persistence

### Phase 6: Testing & Refinement
1. **Web app**: Run `npm run dev` in `web/`, verify no breakage
2. **Mobile app**: Run `npx expo start` in `mobile/`, test on Expo Go (Android/iOS)
3. **API calls**: Test pantry CRUD + recipe generation on both platforms
4. **Data sync**: Verify AsyncStorage persistence across app restarts (mobile)

---

## Relevant Files

### Current (to be refactored)
- `app/types/recipe.ts` → move to `packages/core/src/types/recipe.ts`
- `app/context/RecipeContext.tsx` → replicate in both web/ and mobile/ (with shared types)
- `app/hooks/usePantry.ts` → adapt for mobile (AsyncStorage)
- `app/hooks/useRecipe.ts` → move to shared or replicate
- `app/api/generate-recipe/route.ts` → backend stays unchanged
- `app/components/` → replicate/adapt in mobile/

### To Create
- `packages/core/src/types/index.ts` (barrel export)
- `packages/core/src/api/client.ts` (HTTP abstraction)
- `packages/core/src/api/generate-recipe.ts` (typed API call)
- `packages/core/src/hooks/useApi.ts` (universal fetch hook)
- `packages/core/package.json` (workspace package)
- `mobile/app.json` (Expo config)
- `mobile/src/screens/RecipeScreen.tsx`
- `mobile/src/screens/PantryScreen.tsx`
- `mobile/src/components/` (RN versions of web components)
- `mobile/src/hooks/usePantry.ts` (RN-specific)
- `mobile/src/context/RecipeContext.tsx` (RN-specific)
- `mobile/src/constants/theme.ts` (design tokens)
- `web/package.json` (update: add core workspace dependency)
- Root `package.json` (workspaces config)
- Root `tsconfig.json` (shared TS config, if desired)

---

## Verification

1. **Web app unchanged:**
   - Run `npm run dev` → Recipe generation works
   - Pantry persists across page refreshes
   - Filter constraints are applied
   - ESLint passes

2. **Mobile app builds:**
   - Run `npx expo start` → app opens in Expo Go
   - No TypeScript errors
   - Pantry persists across app restarts (AsyncStorage)

3. **Recipe generation on mobile:**
   - Add pantry items
   - Add filter constraints
   - Submit → API call succeeds
   - Recipe displays (no network errors)

4. **Shared code works:**
   - Types resolve correctly in both web and mobile
   - API utilities abstract backend URL correctly
   - Zod schemas validate API responses in both apps

5. **Data persistence:**
   - Web: localStorage survives page reload
   - Mobile: AsyncStorage survives app restart
   - (Optional: manual test on real device via Expo)

---

## Decisions

1. **Monorepo structure:** Using workspaces (pnpm) to allow code sharing while keeping web/mobile independent. Turbo optional but helpful for build orchestration.
2. **Backend:** Kept as-is. The Next.js API route remains in `web/api/`. Mobile calls the same backend (ensure CORS if hosted separately).
3. **Shared code scope:** Only types, API utilities, and schema validation shared. UI components, state persistence, and routing remain platform-specific.
4. **Data persistence:** AsyncStorage for mobile (simple key-value). localStorage remains for web. No cloud sync in MVP.
5. **Feature parity:** All current features replicated on mobile (pantry, filters, recipe generation, loading state).

---

## Further Considerations

1. **Backend hosting:** If the Next.js app moves to Vercel/separate hosting, the mobile app needs the correct API baseURL (environment variable in Expo config).
2. **Native modules:** Expo Go covers most use cases. If custom native code is needed later (camera, advanced notifications), use `expo run:android`/`expo run:ios` or EAS Build.
3. **Styling consistency:** React Native has different text rendering than web. You may want a design tokens file (`theme.ts`) to unify colors/fonts across platforms.
4. **Testing:** Consider `@testing-library/react-native` for mobile component tests; keep existing Jest setup for web.
