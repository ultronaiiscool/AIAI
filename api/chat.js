import fetch from "node-fetch";

export default async function handler(req, res) {
  try {
    const { history, model } = req.body;
    const key = process.env.OPENROUTER_API_KEY;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: history
      })
    });

    const text = await response.text();

    if (!response.ok) {
      return res.status(500).json({ error: "API Error", details: text });
    }

    const json = JSON.parse(text);
    const reply = json.choices?.[0]?.message?.content ?? "No reply.";
    res.json({ reply });

  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
}
