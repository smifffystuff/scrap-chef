import { NextResponse } from "next/server";

import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod"
import { z } from 'zod'

const RecipeSchema = z.object({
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
})

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

export async function POST(request: Request) {
  const { items, filters } = await request.json()

  const apiKey = process.env.ANTHROPIC_API_KEY;
  
  if (!apiKey) {
    return NextResponse.json(
      { error: "ANTHROPIC_API_KEY is not set in environment variables" },
      { status: 500 }
    );
  }

  const client = new Anthropic({
    apiKey,
  })

  const message = await client.messages.parse({
    model: 'claude-sonnet-4-6',
    max_tokens: 1024,
    output_config: {
      format: zodOutputFormat(RecipeSchema),
    },
    messages: [{
      role: 'user',
      content: `
        Create a recipe from ONLY these ingredients: ${items.join(", ")}
        Apply these constraints to the recipe: ${filters.join(", ") || "no additional constraints"}
        IMPORTANT: Try to be creative and don't always go for the obvious recipe.
        IMPORTANT: Before making the recipe, think of about 5 dishes that can be made from the provided ingredients and respond with only one of them at random. Do NOT tell me about the other options.
      `
    }]
  })

console.log(message.parsed_output)

  
  return NextResponse.json(
    {
      recipe: message.parsed_output
    },
    {
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type',
      },
    }
  )
}