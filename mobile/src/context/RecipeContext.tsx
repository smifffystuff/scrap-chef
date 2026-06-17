import React, { createContext, useState, useCallback } from 'react';
import type { Recipe, GenerateRecipeInput, RecipeContextValue } from '@scrap-chef/core';
import { generateRecipe } from '@scrap-chef/core';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000';

export const RecipeContext = createContext<RecipeContextValue | undefined>(undefined);

type RecipeProviderProps = {
  children: React.ReactNode;
};

export function RecipeProvider({ children }: RecipeProviderProps) {
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async (input: GenerateRecipeInput) => {
    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      console.log('[RecipeProvider] Generating recipe with input:', input);
      const result = await generateRecipe(API_BASE_URL, input);
      console.log('[RecipeProvider] Recipe generated successfully:', result);
      setRecipe(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate recipe';
      console.error('[RecipeProvider] Error generating recipe:', errorMessage);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value: RecipeContextValue = {
    recipe,
    isLoading,
    error,
    generateRecipe: handleGenerateRecipe,
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
}
