import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { colors, spacing, typography, commonStyles } from '@/constants/theme';
import { usePantry } from '@/hooks/usePantry';
import { useRecipe } from '@/hooks/useRecipe';
import { Button } from '@/components/ui/Button';
import { PantrySection } from '@/components/pantry/PantrySection';
import { FilterSection } from '@/components/filters/FilterSection';

export function PantryScreen() {
  const router = useRouter();
  const { items, addItem, removeItem, isLoading: isPantryLoading } = usePantry();
  const { generateRecipe } = useRecipe();
  const [filters, setFilters] = useState<string[]>([]);

  const handleGenerateRecipe = async () => {
    const itemNames = items.map((item) => item.name);
    if (itemNames.length === 0) {
      alert('Please add at least one ingredient');
      return;
    }
    await generateRecipe({ items: itemNames, filters });
    router.push('/recipe');
  };

  return (
    <View style={commonStyles.container}>
      <ScrollView
        style={styles.scrollContainer}
        contentContainerStyle={commonStyles.contentPadding}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Create a Recipe</Text>

        <View style={styles.section}>
          <PantrySection items={items} onAddItem={addItem} onRemoveItem={removeItem} />
        </View>

        <View style={styles.section}>
          <FilterSection onFiltersChange={setFilters} />
        </View>

        <View style={styles.buttonContainer}>
          <Button
            title="Generate Recipe"
            onPress={handleGenerateRecipe}
            disabled={isPantryLoading || items.length === 0}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    backgroundColor: colors.background,
  },
  header: {
    fontSize: typography.h1.fontSize,
    fontWeight: typography.h1.fontWeight,
    color: colors.foreground,
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.xl,
  },
  buttonContainer: {
    marginTop: spacing.lg,
    marginBottom: spacing.xl,
  },
});
