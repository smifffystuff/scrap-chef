"use client";

import { createContext, useContext } from "react";
import type { Recipe } from "@/app/types/recipe";

export type GenerateRecipeInput = {
  items: string[];
  filters: string[];
};

export type RecipeContextValue = {
  recipe: Recipe | null;
  isLoading: boolean;
  error: string | null;
  generateRecipe: (input: GenerateRecipeInput) => Promise<void>;
};

const RecipeContext = createContext<RecipeContextValue | undefined>(undefined);

type RecipeProviderProps = {
  value: RecipeContextValue;
  children: React.ReactNode;
};

export function RecipeProvider({ value, children }: RecipeProviderProps) {
  return (
    <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>
  );
}

export function useRecipe() {
  const context = useContext(RecipeContext);

  if (!context) {
    throw new Error("useRecipe must be used within a RecipeProvider.");
  }

  return context;
}