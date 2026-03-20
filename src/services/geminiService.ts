import { GoogleGenAI } from "@google/genai";
import { WeatherData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function generateWeatherInsight(weather: WeatherData): Promise<string> {
  try {
    const prompt = `
      Generate a short, poetic, and practical weather insight for a high-end weather app.
      Context:
      City: ${weather.city}
      Temperature: ${weather.temp}°C
      Condition: ${weather.condition}
      Humidity: ${weather.humidity}%
      UV Index: ${weather.uvIndex}
      
      The insight should be 2-3 sentences. 
      Start with a greeting like "Good morning" or "Good afternoon" based on the condition (assume morning if sunny, afternoon if humid/rainy).
      Include one specific recommendation (e.g., SPF, umbrella, light clothing).
      Tone: Editorial, sophisticated, helpful.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
    });

    return response.text || "A beautiful day awaits. Stay prepared and enjoy the atmosphere.";
  } catch (error) {
    console.error("Error generating insight:", error);
    return `A ${weather.condition.toLowerCase()} day in ${weather.city}. Perfect for your daily routine.`;
  }
}
