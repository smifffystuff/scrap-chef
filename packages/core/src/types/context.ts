import type { Recipe } from './recipe';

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
