import { useState } from 'react';
import type { Recipe, GenerateRecipeInput } from '../types';
import { generateRecipe } from '../api/generate-recipe';

export interface UseApiOptions {
  baseURL: string;
}

export function useApi(options: UseApiOptions) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const call = async <T,>(fn: () => Promise<T>): Promise<T | null> => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  const callGenerateRecipe = async (input: GenerateRecipeInput): Promise<Recipe | null> => {
    return call(() => generateRecipe(options.baseURL, input));
  };

  return {
    isLoading,
    error,
    call,
    callGenerateRecipe,
  };
}
