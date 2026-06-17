import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { colors, spacing, typography, commonStyles } from '@/constants/theme';

export type FilterItem = {
  id: string;
  label: string;
  placeholder: string;
};

const DEFAULT_FILTERS: FilterItem[] = [
  {
    id: 'dietaryRestriction',
    label: 'Dietary Restriction',
    placeholder: 'e.g., vegetarian, vegan, gluten-free',
  },
  {
    id: 'timeConstraint',
    label: 'Time Constraint',
    placeholder: 'e.g., 15 minutes or less',
  },
  {
    id: 'cuisinePreference',
    label: 'Cuisine Preference',
    placeholder: 'e.g., Italian, Asian, Mexican',
  },
];

type FilterSectionProps = {
  onFiltersChange: (filters: string[]) => void;
};

export function FilterSection({ onFiltersChange }: FilterSectionProps) {
  const [filterValues, setFilterValues] = useState<Record<string, string>>({});

  const handleFilterChange = (id: string, value: string) => {
    const updated = { ...filterValues, [id]: value };
    setFilterValues(updated);

    const nonEmptyFilters = Object.values(updated).filter((v) => v.trim().length > 0);
    onFiltersChange(nonEmptyFilters);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Recipe Constraints</Text>

      {DEFAULT_FILTERS.map((filter) => (
        <View key={filter.id} style={styles.filterItem}>
          <Text style={styles.label}>{filter.label}</Text>
          <TextInput
            style={styles.input}
            placeholder={filter.placeholder}
            placeholderTextColor={colors.textLight}
            value={filterValues[filter.id] || ''}
            onChangeText={(value) => handleFilterChange(filter.id, value)}
          />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
  },
  title: {
    fontSize: typography.h3.fontSize,
    fontWeight: typography.h3.fontWeight,
    marginBottom: spacing.md,
    color: colors.foreground,
  },
  filterItem: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: typography.bodySmall.fontSize,
    fontWeight: '600',
    color: colors.foreground,
    marginBottom: spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.body.fontSize,
    color: colors.foreground,
  },
});
