import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const { prompt } = req.body;
    const key = process.env.OPENROUTER_API_KEY;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "qwen/qwen3-235b-a22b:free",
        messages: [
          { role: "system", content: "Improve this prompt, but don’t change its intent." },
          { role: "user", content: prompt }
        ]
      })
    });

    const json = await response.json();
    const optimized = json.choices?.[0]?.message?.content ?? prompt;
    res.json({ optimized });

  } catch {
    res.json({ optimized: prompt });
  }
}
