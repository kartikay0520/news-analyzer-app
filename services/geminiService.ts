import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult, RelatedLink } from '../types';
import { analysisSchema } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeNewsArticle = async (newsText: string): Promise<{ analysis: AnalysisResult; links: RelatedLink[] }> => {
  try {
    // --- Task 1: Get the structured analysis using responseSchema for reliability ---
    const analysisPrompt = `You are a highly advanced AI news analyst. Your task is to dissect the following news article. Provide a structured analysis focusing on authenticity, manipulation, news type, a summary, key insights, and expected impacts. Your analysis must be objective, evidence-based, and detailed. News article: "${newsText}"`;

    const analysisResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: analysisPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
        temperature: 0.2,
      },
    });

    const jsonText = analysisResponse.text.trim();
    const analysis: AnalysisResult = JSON.parse(jsonText);

    // --- Task 2: Get related links using Google Search ---
    const searchPrompt = `Find relevant news articles and credible sources related to the following text. Do not summarize, just perform the search. Text: "${newsText}"`;
    
    const searchResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: searchPrompt,
        config: {
            tools: [{googleSearch: {}}],
        },
    });

    const chunks = searchResponse.candidates?.[0]?.groundingMetadata?.groundingChunks ?? [];
    const links: RelatedLink[] = chunks
      .map(chunk => chunk.web)
      .filter((web): web is { uri: string; title: string } => !!(web && web.uri && web.title))
      .map(web => ({ uri: web.uri, title: web.title }));

    return { analysis, links };

  } catch (error) {
    console.error("Gemini API call failed:", error);
    if (error instanceof SyntaxError) {
      console.error("Failed to parse JSON from model response.");
    }
    throw new Error("Failed to get analysis from Gemini API.");
  }
};
