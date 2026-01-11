import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import chatRoute from "./api/chat.js";
import promptRoute from "./api/promptOptimizer.js";
import dotenv from "dotenv";

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", chatRoute);
app.post("/api/prompt", promptRoute);

app.listen(PORT, () => {
  console.log(`🚀 Server ready at http://localhost:${PORT}`);
});
