import { Type } from "@google/genai";

export interface AnalysisResult {
  authenticity: {
    isFake: boolean;
    confidenceScore: number;
    reasoning: string;
  };
  manipulation: {
    isManipulative: boolean;
    techniques: string[];
    reasoning: string;
  };
  newsType: string;
  summary: string;
  keyInsights: string[];
  expectedImpacts: string[];
}

export interface RelatedLink {
  title: string;
  uri: string;
}

export const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    authenticity: {
      type: Type.OBJECT,
      properties: {
        isFake: { type: Type.BOOLEAN },
        confidenceScore: { type: Type.NUMBER },
        reasoning: { type: Type.STRING },
      },
    },
    manipulation: {
      type: Type.OBJECT,
      properties: {
        isManipulative: { type: Type.BOOLEAN },
        techniques: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
        },
        reasoning: { type: Type.STRING },
      },
    },
    newsType: { type: Type.STRING },
    summary: { type: Type.STRING },
    keyInsights: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    expectedImpacts: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
};
