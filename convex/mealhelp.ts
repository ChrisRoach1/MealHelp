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

export const createMealsRecord = mutation({
  args: {},
  handler: async (ctx) => {
    const identity = await ctx.auth.getUserIdentity();
    if (identity === null) {
      throw new Error("Not authenticated");
    }

    const userID = identity.tokenIdentifier.split('|')[1];
    const currentDate = new Date();
    const customLocalizedDateString = currentDate.toLocaleDateString('en-US');

    const id = await ctx.db.insert("meals", { userId: userID, createdAtDisplay: customLocalizedDateString, isComplete: false });

    ctx.scheduler.runAt(Date.now(), api.mealhelp.generateMealPlan, {mealId: id});

    return id;
  },
});

export const updateMealsRecord = mutation({
  args: {
    mealId: v.id("meals"),
    generatedMeals: v.string()
  },
    handler: async (ctx, args) => {

    await ctx.db.patch(args.mealId, {generatedMeals: args.generatedMeals})

  },
});

// You can fetch data from and send data to third-party APIs via an action:
export const generateMealPlan = action({
  args: {
    mealId: v.id("meals")
  },
  handler: async (ctx, args) => {
    const threadId = await createThread(ctx, components.agent);
    const prompt = `
            I need a full 4-week meal prep plan. Please generate meals for Monday–Friday dinner for each week, plus one lunch per week that I can meal prep on Sunday and eat all week. 

          Requirements:
          - All meals across the 4 weeks must be non-repeating.
          - For each meal include: Meal name + a working recipe.
          - the recipe you provide must be accurate to whatever source you pulled it from
          - 2 portions per recipe
          - no dietary restrictions
          - meals need to be quick
          - no appliance restrictions
          - PROVIDE ONLY STRUCTURED OUTPUT NO MORE
          - STICK TO THE STRUCTURED OUTPUT DO NOT DEVIATE
          
  `;

    const result = await agent.generateObject(
      ctx,
      { threadId },
      {
        prompt: prompt,
        schema: z.object({
          mealsAndGroceryList: z.array(
            z.object({
              week: z.string(),
              meals: z.array(
                z.object({
                  day: z.string(),
                  mealName: z.string(),
                  recipe: z.string(),
                }),
              ),
              groceryList: z.array(z.string()),
            }),
          ),
        }),
      },
    );

    await ctx.runMutation(api.mealhelp.updateMealsRecord, {mealId: args.mealId, generatedMeals: JSON.stringify(result.object)})
  },
});
