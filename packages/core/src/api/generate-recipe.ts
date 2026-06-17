import { z } from 'zod';
import type { Recipe, GenerateRecipeInput } from '../types';

// Zod schema for recipe response
const RecipeResponseSchema = z.object({
  recipe: z.object({
    title: z.string(),
    description: z.string(),
    cookingTimeMinutes: z.number(),
    servings: z.number(),
    ingredients: z.array(
      z.object({
        name: z.string(),
        quantity: z.string(),
      })
    ),
    steps: z.array(z.string()),
    notes: z.array(z.string()),
  }),
});

export async function generateRecipe(
  baseURL: string,
  input: GenerateRecipeInput
): Promise<Recipe> {
  const url = `${baseURL}/api/generate-recipe`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      items: input.items,
      filters: input.filters,
    }),
  });

  if (!response.ok) {
    throw new Error(`Failed to generate recipe: ${response.statusText}`);
  }

  const data = await response.json();
  
  try {
    const validated = RecipeResponseSchema.parse(data);
    return validated.recipe;
  } catch (error) {
    throw new Error(`Invalid recipe response: ${error}`);
  }
}
