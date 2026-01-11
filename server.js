import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import chatRoute from "./api/chat.js";
import dotenv from "dotenv";
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.post("/api/chat", chatRoute);

// Try to import prompt optimizer
try {
  const promptRoute = (await import("./api/promptOptimizer.js")).default;
  app.post("/api/prompt", promptRoute);
  console.log("✅ Optimizer route loaded successfully.");
} catch (err) {
  console.error("❌ Failed to load /api/prompt route:");
  console.error(err.message);
  app.post("/api/prompt", (req, res) => {
    res.status(500).json({ error: "Prompt optimizer not available." });
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
