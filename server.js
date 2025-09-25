const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

app.post("/ask", async (req, res) => {
  const userQuestion = req.body.question;

  try {
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "You are a friendly encyclopedia for kids. Give short, fun, and age-appropriate answers with emojis."
          },
          {
            role: "user",
            content: userQuestion
          }
        ],
        max_tokens: 100,
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const aiAnswer = response.data.choices[0].message.content;
    res.json({ answer: aiAnswer });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ answer: "Sorry, I couldn't find the answer!" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`WonderWhiz AI running on port ${PORT}`));