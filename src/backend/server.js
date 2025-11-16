import express from "express";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const app = express();
const port = 3001;

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY;
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json("Server healthy");
});

app.get("/api/balloons/:hour", async (req, res) => {
  try {
    const hour = req.params.hour || "01";
    const url = `https://a.windbornesystems.com/treasure/${hour}.json`;

    const response = await fetch(url);
    const data = await response.json();

    res.json(data);
  } catch (e) {
    res.status(500).json({ error: "Error fetch data" });
  }
});

app.get("/api/weather", async (req, res) => {
  try {
    const { lat, lon } = req.query;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    res.json({
      temp: data.main.temp,
      conditions: data.weather[0].description,
      windSpeed: data.wind.speed,
      humidity: data.main.humidity,
      icon: data.weather[0].icon,
    });
  } catch (e) {
    console.error("Weather error:", e);
    res.status(500).json({ error: "Error fetching weather" });
  }
});

app.post("/api/analyze-balloon", async (req, res) => {
  try {
    const { balloonId } = req.body;

    const balloonHistory = [];

    for (let hour = 0; hour < 24; hour++) {
      const paddedHour = String(hour).padStart(2, "0");
      const balloonUrl = `https://a.windbornesystems.com/treasure/${paddedHour}.json`;

      const balloonRes = await fetch(balloonUrl);
      const balloonData = await balloonRes.json();

      if (balloonData[balloonId]) {
        const [lat, lon, altitude] = balloonData[balloonId];

        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${OPENWEATHER_API_KEY}&units=metric`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        balloonHistory.push({
          hour: paddedHour,
          lat,
          lon,
          altitude,
          temp: weatherData.main.temp,
          conditions: weatherData.weather[0].description,
          windSpeed: weatherData.wind.speed,
          pressure: weatherData.main.pressure,
          humidity: weatherData.main.humidity,
        });
      }
    }

    if (balloonHistory.length === 0) {
      return res.status(404).json({ error: "Balloon ID not found" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    const prompt = `Analyze this weather balloon's 24-hour journey data:

${JSON.stringify(balloonHistory, null, 2)}

Provide a concise summary of:
1. Overall weather trend (temperature, conditions)
2. Notable weather patterns or changes
3. Wind patterns and their effect on balloon movement
4. Any significant altitude changes and their correlation with weather`;

    const result = await model.generateContent(prompt);
    const analysis = result.response.text();

    res.json({
      balloonHistory,
      analysis,
    });
  } catch (e) {
    console.error("Analysis error:", e);
    res.status(500).json({ error: "Error analyzing balloon" });
  }
});

app.listen(port, () => {
  console.log(`App Listening at port: `, { port });
});
