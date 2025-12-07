import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const GEMINI_API_KEY = "AIzaSyBYlZAOwGvTVrbBD0kV5J1V2kZtyMH2xig";

app.post("/chat", async (req, res) => {
  try {
    const userMsg = req.body.message;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" +
        GEMINI_API_KEY,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [{ text: userMsg }],
            },
          ],
        }),
      }
    );

    const data = await response.json();
    console.log("🔍 Gemini API Raw Response:", JSON.stringify(data, null, 2));

    if (data.error) {
      return res.json({
        reply: `❌ Gemini Error: ${data.error.message}`,
      });
    }

    const botReply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "❌ No response from Gemini.";

    res.json({ reply: botReply });
  } catch (error) {
    console.error("❌ Backend Error:", error);
    res.status(500).json({ reply: "❌ Server error." });
  }
});

app.listen(5000, () => {
  console.log("🚀 Proxy server running on http://localhost:5000");
});
