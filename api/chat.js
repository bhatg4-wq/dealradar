import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const { message, products, history } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required" });

  const productContext = products?.length
    ? "Products currently shown: " + products.map(p => {
        const mp = Math.min(...p.stores.filter(s => s.stock).map(s => s.price));
        return `${p.name} (from ₹${mp.toLocaleString("en-IN")})`;
      }).join(", ")
    : "";

  const pastMessages = (history || []).map(m => ({
    role: m.r === "ai" ? "assistant" : "user",
    content: m.c,
  }));

  try {
    const response = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 800,
      system: `You are DealRadar AI, a friendly and knowledgeable Indian shopping assistant. ${productContext}
Help users make smart buying decisions. Be concise and practical.
Use bullet points when listing multiple things.
Always mention prices in Indian Rupees (₹).
Keep responses under 150 words.
Be honest — if something has known issues, mention them.`,
      messages: [...pastMessages, { role: "user", content: message }],
    });

    return res.status(200).json({ reply: response.content[0].text });
  } catch (error) {
    console.error("Chat error:", error);
    return res.status(500).json({ error: "Failed to get AI response" });
  }
}
