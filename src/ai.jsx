import { InferenceClient } from "@huggingface/inference";

const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients that a user has
and suggests a recipe they could make. Use some or most of the ingredients.
You can add a few extra ingredients if needed.
Return the recipe in clean markdown with sections.
`;

const hf = new InferenceClient(import.meta.env.VITE_HF_ACCESS_TOKEN);

export async function getRecipeQwen(ingredientsArr) {
  const ingredients = ingredientsArr.join(", ");

  try {
    const response = await hf.chatCompletion({
      model: "Qwen/Qwen2.5-7B-Instruct",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: `Here are the ingredients I have: ${ingredients}.
            What recipe can I cook with them?`,
        },
      ],
      max_tokens: 500,
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.error("HF chatCompletion error:", err);
    return "Error: Could not generate recipe.";
  }
}
