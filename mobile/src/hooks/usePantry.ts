import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const PANTRY_STORAGE_KEY = 'pantry_items';

export type PantryItemType = {
  id: string;
  name: string;
};

export function usePantry() {
  const [items, setItems] = useState<PantryItemType[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load pantry items from storage on mount
  useEffect(() => {
    const loadPantry = async () => {
      try {
        const stored = await AsyncStorage.getItem(PANTRY_STORAGE_KEY);
        if (stored) {
          setItems(JSON.parse(stored));
        }
      } catch (error) {
        console.error('Failed to load pantry:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPantry();
  }, []);

  // Save pantry items to storage whenever they change
  useEffect(() => {
    if (!isLoading) {
      const savePantry = async () => {
        try {
          await AsyncStorage.setItem(PANTRY_STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
          console.error('Failed to save pantry:', error);
        }
      };

      savePantry();
    }
  }, [items, isLoading]);

  const addItem = (name: string) => {
    const newItem: PantryItemType = {
      id: Date.now().toString(),
      name,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  return {
    items,
    addItem,
    removeItem,
    isLoading,
  };
}
