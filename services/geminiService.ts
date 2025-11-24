import { GoogleGenAI } from "@google/genai";
import { Influencer } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const matchBrandWithInfluencers = async (
  brandDescription: string,
  availableInfluencers: Influencer[]
): Promise<string> => {
  const influencerListString = availableInfluencers
    .map(inf => `- ${inf.name} (${inf.category}): ${inf.description}`)
    .join('\n');

  const prompt = `
    You are an expert influencer marketing strategist.
    I have a brand with the following description: "${brandDescription}".
    
    Here is my database of influencers:
    ${influencerListString}
    
    Based on the brand description, recommend the top 2 most suitable influencers from the list above.
    Explain WHY they are a good match in a concise, professional tone suitable for a venture capital pitch.
    Keep the response under 100 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate a recommendation.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while communicating with the AI strategist.";
  }
};