"use client";

import { createContext, useContext } from "react";
import type { Recipe, GenerateRecipeInput, RecipeContextValue } from "@scrap-chef/core";

export const RecipeContext = createContext<RecipeContextValue | undefined>(undefined);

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