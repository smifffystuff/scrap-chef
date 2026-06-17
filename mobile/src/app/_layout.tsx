import { Stack } from 'expo-router';
import { RecipeProvider } from '@/context/RecipeContext';
import { colors } from '@/constants/theme';

export default function RootLayout() {
  return (
    <RecipeProvider>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.primary,
          headerTitleStyle: {
            fontWeight: '600',
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Scrap Chef',
          }}
        />
        <Stack.Screen
          name="recipe"
          options={{
            title: 'Your Recipe',
          }}
        />
      </Stack>
    </RecipeProvider>
  );
}
