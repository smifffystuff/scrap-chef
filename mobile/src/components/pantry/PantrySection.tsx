import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  TextInput,
} from 'react-native';
import { colors, spacing, typography } from '@/constants/theme';
import type { PantryItemType } from '@/hooks/usePantry';

type PantrySectionProps = {
  items: PantryItemType[];
  onAddItem: (name: string) => void;
  onRemoveItem: (id: string) => void;
};

export function PantrySection({ items, onAddItem, onRemoveItem }: PantrySectionProps) {
  const [inputValue, setInputValue] = React.useState('');

  const handleAddItem = () => {
    if (inputValue.trim().length > 0) {
      onAddItem(inputValue.trim());
      setInputValue('');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Pantry</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add ingredient..."
          placeholderTextColor={colors.textLight}
          value={inputValue}
          onChangeText={setInputValue}
        />
        <Pressable
          style={({ pressed }) => [
            styles.addButton,
            pressed && styles.addButtonPressed,
          ]}
          onPress={handleAddItem}
        >
          <Text style={styles.addButtonText}>+</Text>
        </Pressable>
      </View>

      <FlatList
        data={items}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.itemRow}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Pressable
              onPress={() => onRemoveItem(item.id)}
              style={({ pressed }) => [
                styles.removeButton,
                pressed && styles.removeButtonPressed,
              ]}
            >
              <Text style={styles.removeButtonText}>Remove</Text>
            </Pressable>
          </View>
        )}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No items in pantry yet</Text>
        }
      />
    </View>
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
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    fontSize: typography.body.fontSize,
    color: colors.foreground,
  },
  addButton: {
    backgroundColor: colors.primary,
    borderRadius: 6,
    paddingHorizontal: spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonPressed: {
    opacity: 0.7,
  },
  addButtonText: {
    fontSize: typography.h2.fontSize,
    fontWeight: '600',
    color: colors.background,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  itemName: {
    fontSize: typography.body.fontSize,
    color: colors.foreground,
    flex: 1,
  },
  removeButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.secondary,
    borderRadius: 4,
  },
  removeButtonPressed: {
    opacity: 0.6,
  },
  removeButtonText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.primary,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: typography.bodySmall.fontSize,
    color: colors.textLight,
    textAlign: 'center',
    marginVertical: spacing.lg,
  },
});
