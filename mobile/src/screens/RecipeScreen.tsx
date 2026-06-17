import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import { colors, commonStyles } from '@/constants/theme';
import { useRecipe } from '@/hooks/useRecipe';
import { RecipePanel } from '@/components/recipe/RecipePanel';

export function RecipeScreen() {
  const { recipe, isLoading, error } = useRecipe();

  return (
    <SafeAreaView style={commonStyles.container}>
      <View style={styles.container}>
        <RecipePanel recipe={recipe} isLoading={isLoading} error={error} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
