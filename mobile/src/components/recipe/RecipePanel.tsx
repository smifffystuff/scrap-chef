import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { colors, spacing, typography } from '@/constants/theme';
import type { Recipe } from '@scrap-chef/core';

type RecipePanelProps = {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
};

export function RecipePanel({ recipe, isLoading, error }: RecipePanelProps) {
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Generating recipe...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorTitle}>Error</Text>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!recipe) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>
          Add ingredients and constraints to generate a recipe!
        </Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>{recipe.title}</Text>
      <Text style={styles.description}>{recipe.description}</Text>

      <View style={styles.metaRow}>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Servings</Text>
          <Text style={styles.metaValue}>{recipe.servings}</Text>
        </View>
        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Time</Text>
          <Text style={styles.metaValue}>{recipe.cookingTimeMinutes} min</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Ingredients</Text>
      {recipe.ingredients.map((ingredient, index) => (
        <View key={index} style={styles.ingredientRow}>
          <Text style={styles.ingredientQuantity}>{ingredient.quantity}</Text>
          <Text style={styles.ingredientName}>{ingredient.name}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Steps</Text>
      {recipe.steps.map((step, index) => (
        <View key={index} style={styles.stepRow}>
          <Text style={styles.stepNumber}>{index + 1}</Text>
          <Text style={styles.stepText}>{step}</Text>
        </View>
      ))}

      {recipe.notes.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Notes</Text>
          {recipe.notes.map((note, index) => (
            <Text key={index} style={styles.noteText}>
              • {note}
            </Text>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: spacing.md,
    fontSize: typography.body.fontSize,
    color: colors.textLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  errorTitle: {
    fontSize: typography.h2.fontSize,
    fontWeight: '600',
    color: colors.error,
    marginBottom: spacing.md,
  },
  errorText: {
    fontSize: typography.body.fontSize,
    color: colors.error,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
  },
  emptyText: {
    fontSize: typography.body.fontSize,
    color: colors.textLight,
    textAlign: 'center',
  },
  title: {
    fontSize: typography.h2.fontSize,
    fontWeight: '700',
    color: colors.foreground,
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.body.fontSize,
    color: colors.textLight,
    marginBottom: spacing.lg,
    lineHeight: 24,
  },
  metaRow: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  metaItem: {
    alignItems: 'center',
  },
  metaLabel: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textLight,
    marginBottom: spacing.sm,
  },
  metaValue: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
    color: colors.foreground,
  },
  sectionTitle: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
    color: colors.foreground,
    marginTop: spacing.lg,
    marginBottom: spacing.md,
  },
  ingredientRow: {
    flexDirection: 'row',
    marginBottom: spacing.md,
    alignItems: 'flex-start',
  },
  ingredientQuantity: {
    fontSize: typography.body.fontSize,
    color: colors.textLight,
    marginRight: spacing.md,
    minWidth: 60,
  },
  ingredientName: {
    fontSize: typography.body.fontSize,
    color: colors.foreground,
    flex: 1,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    alignItems: 'flex-start',
  },
  stepNumber: {
    fontSize: typography.h3.fontSize,
    fontWeight: '600',
    color: colors.primary,
    marginRight: spacing.md,
    minWidth: 30,
  },
  stepText: {
    fontSize: typography.body.fontSize,
    color: colors.foreground,
    flex: 1,
    lineHeight: 24,
  },
  noteText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textLight,
    marginBottom: spacing.md,
    lineHeight: 20,
  },
});
