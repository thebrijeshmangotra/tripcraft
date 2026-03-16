import { TripDetails, ItineraryPlan } from "../types";

const OLLAMA_BASE_URL = process.env.OLLAMA_BASE_URL || "http://localhost:11434";
const MODEL_NAME = process.env.OLLAMA_MODEL || "qwen2.5:7b";

export async function generateItinerary(tripDetails: TripDetails): Promise<ItineraryPlan> {
  const prompt = createItineraryPrompt(tripDetails);
  
  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/generate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL_NAME,
        prompt,
        stream: false,
        format: "json"
      }),
    });

    if (!response.ok) {
      throw new Error(`Ollama API error: ${response.status}`);
    }

    const data = await response.json();
    return JSON.parse(data.response);
  } catch (error) {
    console.error("Ollama generation failed:", error);
    throw new Error("Failed to generate itinerary with Ollama");
  }
}

function createItineraryPrompt(details: TripDetails): string {
  return `Create a detailed travel itinerary in JSON format for:
- Destination: ${details.destination}
- Dates: ${details.startDate} to ${details.endDate}
- People: ${details.personCount}
- Budget: ₹${details.budget}
- Activities: ${details.activities.join(", ")}

Return JSON with this exact structure:
{
  "title": "Trip title",
  "days": [
    {
      "day": 1,
      "date": "YYYY-MM-DD",
      "activities": [
        {
          "time": "9:00 AM",
          "title": "Activity name",
          "description": "Detailed description",
          "travel_time_to_next": "15 minutes",
          "booking_type": "hotel|restaurant|activity|taxi",
          "location": {"lat": 0, "lng": 0}
        }
      ]
    }
  ]
}`;
}
