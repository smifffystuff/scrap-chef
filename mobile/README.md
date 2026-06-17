# Scrap Chef - React Native Mobile App

A React Native + Expo version of Scrap Chef, allowing you to generate recipes from pantry items on iOS and Android.

## Setup

### Prerequisites

- Node.js (v18+)
- npm (v7+)
- Expo CLI (`npm install -g expo-cli`)
- Expo Go app on iOS or Android device (for testing)

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Set up environment variables:**

```bash
cp .env.example .env
```

Edit `.env` and set `EXPO_PUBLIC_API_URL` to your backend server URL:

```
# For local development (if running web app on same machine)
EXPO_PUBLIC_API_URL=http://192.168.1.100:3000

# For remote server
EXPO_PUBLIC_API_URL=https://api.example.com
```

> **Note:** Replace `192.168.1.100` with your local machine's IP address. Don't use `localhost` since the mobile device needs to access it over the network.

## Development

### Start the development server:

```bash
npm run dev
# or
npm run dev
```

This will start the Expo development server. Scan the QR code with Expo Go to view the app on your device.

### For iOS simulator:

```bash
npm run ios
```

### For Android emulator:

```bash
npm run android
```

## Project Structure

```
mobile/
├─ src/
│  ├─ app/                  # Navigation and entry point
│  ├─ screens/              # Screen components (PantryScreen, RecipeScreen)
│  ├─ components/           # Reusable components (UI, pantry, recipe, filters)
│  ├─ hooks/                # Custom hooks (usePantry, useRecipe)
│  ├─ context/              # React Context (RecipeContext)
│  └─ constants/            # Theme, styling constants
├─ app.json                 # Expo configuration
├─ tsconfig.json            # TypeScript config
└─ babel.config.js          # Babel configuration
```

## Features

- **Pantry Management**: Add/remove ingredients using AsyncStorage persistence
- **Recipe Generation**: Use the Anthropic API (via shared backend) to generate recipes
- **Filter Constraints**: Apply dietary, time, and cuisine constraints
- **Cross-platform**: Works on iOS, Android, and web (via Expo Web)

## Using Shared Code

This app imports types, schemas, and API utilities from the `@scrap-chef/core` workspace package:

- **Types**: Recipe, GenerateRecipeInput, RecipeContextValue
- **API Functions**: `generateRecipe()` for calling the backend
- **Schemas**: Zod schemas for validating API responses

## Data Persistence

- **Pantry items** are persisted to device storage via `@react-native-async-storage/async-storage`
- **Recipes** are stored in React context state (cleared on app restart)

## Testing

### On Expo Go (emulator or device):

1. Start the dev server: `npm run dev`
2. Scan QR code with Expo Go
3. Test pantry CRUD and recipe generation

### On real device:

1. Install Expo Go from App Store (iOS) or Play Store (Android)
2. Connect device to same WiFi as dev machine
3. Scan QR code from Expo dev server

## Troubleshooting

### API connection fails

- Verify `EXPO_PUBLIC_API_URL` is set correctly and reachable
- On physical device, use your machine's local IP (not `localhost`)
- Check that the web server is running on the backend URL

### AsyncStorage not persisting

- Ensure `@react-native-async-storage/async-storage` is properly installed
- Clear app cache and rebuild if data doesn't persist

### Module not found errors

- Run `npm install` to ensure all workspace packages are linked
- Check that `packages/core` has been built: `npm run build --workspaces`

## Building for Production

To build the app for distribution:

```bash
# Using EAS Build (Expo's cloud service)
npm install -g eas-cli
eas build -p ios
eas build -p android

# Or build locally
npm run android  # Build APK
npm run ios      # Build IPA
```

See [Expo documentation](https://docs.expo.dev/build/introduction/) for detailed build instructions.

## License

Same as the main Scrap Chef project.
