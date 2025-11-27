import { v } from "convex/values";
import { query, mutation, action } from "./_generated/server";
import { api } from "./_generated/api";
import { components } from "./_generated/api";
import { Agent, createThread } from "@convex-dev/agent";
import { openai } from "@ai-sdk/openai";
import z from "zod/v4";

const agent = new Agent(components.agent, {
  name: "My Agent",
  languageModel: openai.chat("gpt-5-mini-2025-08-07"),
  instructions:
    "you are a meal planning expert who is versed in all types of cuisine",
});

// You can fetch data from and send data to third-party APIs via an action:
export const generateMealPlan = action({
  args: {},
  handler: async (ctx) => {
    const threadId = await createThread(ctx, components.agent);
    const prompt = `
            I need a full 4-week meal prep plan. Please generate meals for Monday–Thursday dinner for each week, plus one lunch per week that I can meal prep on Sunday and eat all week. 

          Requirements:
          - All meals across the 4 weeks must be non-repeating.
          - For each meal include: Meal name + a working recipe link.
          - the links you provide MUST be up to date and actually available - i.e. it must show the page instead of a "not found" or any 403/404 errors
  `;

    const result = await agent.generateText(ctx, { threadId }, { prompt });

    const result2 = await agent.generateObject(
      ctx,
      { threadId },
      {
        prompt: "Generate a plan based on the conversation so far",
        schema: z.object({
          mealsAndGroceryList: z.array(
            z.object({
              week: z.string(),
              meals: z.array(
                z.object({
                  day: z.string(),
                  mealName: z.string(),
                  mealLink: z.string(),
                }),
              ),
              groceryList: z.array(z.string()),
            }),
          ),
        }),
      },
    );

    console.log(result2.object);
    return result.text;
  },
});
