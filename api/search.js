import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// Every major Indian e-commerce store with real search URL patterns
const STORES = {
  amazon:     { name: "Amazon",           url: (q) => `https://www.amazon.in/s?k=${q}`,                                color: "#FF9900" },
  flipkart:   { name: "Flipkart",         url: (q) => `https://www.flipkart.com/search?q=${q}`,                        color: "#2874F0" },
  meesho:     { name: "Meesho",           url: (q) => `https://www.meesho.com/search?q=${q}`,                          color: "#9B2FBF" },
  snapdeal:   { name: "Snapdeal",         url: (q) => `https://www.snapdeal.com/search?keyword=${q}`,                  color: "#E40000" },
  croma:      { name: "Croma",            url: (q) => `https://www.croma.com/searchB?q=${q}`,                          color: "#67C22A" },
  reliance:   { name: "Reliance Digital", url: (q) => `https://www.reliancedigital.in/search?q=${q}`,                  color: "#E24B4A" },
  vijaysales: { name: "Vijay Sales",      url: (q) => `https://www.vijaysales.com/search/${q}`,                        color: "#1A3C8E" },
  tatacliq:   { name: "Tata CLiQ",        url: (q) => `https://www.tatacliq.com/search/?text=${q}`,                    color: "#C41230" },
  myntra:     { name: "Myntra",           url: (q) => `https://www.myntra.com/${q}`,                                   color: "#FF3F6C" },
  ajio:       { name: "AJIO",             url: (q) => `https://www.ajio.com/search/?text=${q}`,                        color: "#2B2B2B" },
  nykaa:      { name: "Nykaa",            url: (q) => `https://www.nykaa.com/search/result/?q=${q}`,                   color: "#FC2779" },
  bigbasket:  { name: "BigBasket",        url: (q) => `https://www.bigbasket.com/ps/?q=${q}`,                          color: "#84C225" },
  blinkit:    { name: "Blinkit",          url: (q) => `https://blinkit.com/s/?q=${q}`,                                 color: "#F8CB00" },
  zepto:      { name: "Zepto",            url: (q) => `https://www.zeptonow.com/search?query=${q}`,                    color: "#9B1FE8" },
  jiomart:    { name: "JioMart",          url: (q) => `https://www.jiomart.com/search/${q}`,                           color: "#0A4FA6" },
  paytmmall:  { name: "Paytm Mall",       url: (q) => `https://paytmmall.com/shop/search?q=${q}`,                      color: "#00B9F5" },
};

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: "Query is required" });

  try {
    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 4000,
      system: `You are a product data generator for DealRadar, an Indian price comparison app.
Return ONLY a valid JSON object. No explanation, no markdown, raw JSON only.

Schema:
{
  "category": "electronics|fashion|beauty|grocery|general",
  "products": [{
    "id": "p1",
    "name": "Full product name",
    "brand": "Brand",
    "img": "one emoji",
    "rating": 4.3,
    "reviews": 8420,
    "badge": "Best Overall",
    "bc": "bdg-a",
    "stores": [
      {"id":"amazon","price":25999,"orig":32999,"disc":21,"del":"Tomorrow","free":true,"offer":"10% off with HDFC","stock":true}
    ],
    "specs": {"key":"value"},
    "pros": ["pro1","pro2","pro3"],
    "cons": ["con1","con2"],
    "sent": {"p":78,"n":13,"b":9}
  }]
}

Category detection:
- electronics: phones, laptops, TVs, monitors, cameras, headphones, AC, fridge, washing machine
- fashion: clothes, shoes, bags, watches, accessories, sneakers, kurta, saree
- beauty: skincare, makeup, perfume, haircare, grooming
- grocery: food, vegetables, snacks, beverages, dairy, staples
- general: everything else

Store selection by category (use these store IDs):
- electronics: amazon, flipkart, croma, reliance, vijaysales, tatacliq, snapdeal, meesho
- fashion: myntra, ajio, amazon, flipkart, meesho, tatacliq, snapdeal
- beauty: nykaa, amazon, flipkart, tatacliq, meesho, ajio
- grocery: bigbasket, blinkit, zepto, jiomart, amazon, flipkart
- general: amazon, flipkart, meesho, snapdeal, tatacliq, jiomart, paytmmall

Rules:
- Exactly 4 products
- Badges: "Best Overall"=bdg-a, "Best Value"=bdg-g, "Best Budget"=bdg-b, "Best Premium"=bdg-p
- Realistic INR prices for Indian market
- At least 2 stores out of stock per product
- Vary prices across stores naturally (10-15% range)
- specs must match category (electronics: display/processor/camera etc, fashion: material/fit/sizes etc)
- Return ONLY raw JSON`,
      messages: [{ role: "user", content: `Search: ${query}` }],
    });

    const raw = message.content[0].text.trim().replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(raw);

    // Enrich each store entry with name, color, and actual search URL
    const products = parsed.products.map((p, i) => ({
      ...p,
      id: `p${i + 1}`,
      stores: p.stores.map(s => ({
        ...s,
        name:      STORES[s.id]?.name  || s.id,
        color:     STORES[s.id]?.color || "#888",
        searchUrl: STORES[s.id]?.url(encodeURIComponent(p.name)) || `https://www.google.com/search?q=${encodeURIComponent(p.name + " buy india")}`,
      })),
    }));

    return res.status(200).json({ products, category: parsed.category });

  } catch (err) {
    console.error("Search error:", err);
    return res.status(500).json({ error: "Failed to generate results" });
  }
}
