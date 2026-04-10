import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function getSmartUpsell(cartItems: any[]) {
  if (cartItems.length === 0) return null;

  const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

  const prompt = `
    You are a smart upsell engine for a premium pizza shop called "Slice & Stone".
    Current cart items: ${JSON.stringify(cartItems.map(i => i.name))}
    
    Available upsell items:
    - Garlic Knots ($8): Hand-tied, drenched in garlic butter and herbs.
    - House Tiramisu ($12): Classic Italian dessert with espresso-soaked ladyfingers.
    - Burrata Salad ($14): Fresh burrata, heirloom tomatoes, balsamic glaze.
    - Italian Soda ($5): Blood orange or Lemon.

    Based on the cart, suggest ONE item that would pair best. 
    If they have mostly savory pizzas, suggest a dessert or a fresh salad.
    If they have a lot of food, suggest a refreshing drink.
    
    Return ONLY a JSON object in this format:
    {
      "id": "item-id",
      "reason": "Short catchy reason why this pairs well (max 15 words)"
    }
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    // Clean the response if it contains markdown code blocks
    const jsonStr = text.replace(/```json|```/g, "").trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Upsell Error:", error);
    return null;
  }
}
