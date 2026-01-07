
import { GoogleGenAI } from "@google/genai";
import { DashboardData } from "../types";

export const getDashboardInsights = async (data: DashboardData) => {
  // Fix: Direct initialization using process.env.API_KEY as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Fix: Move behavioral guidance to systemInstruction for better alignment with API best practices
  const systemInstruction = `
    Act as a senior e-commerce data analyst. Analyze the provided dashboard data and provide 3-4 bullet points of high-level actionable insights.
    Focus on anomalies, trends, and performance improvements.
    Keep the response professional, analytical, and brief.
  `;

  const prompt = `
    Analyze the following dataset:
    - KPIs: ${JSON.stringify(data.kpis)}
    - Sales Trend: ${JSON.stringify(data.salesTrend)}
    - Top Products: ${JSON.stringify(data.topProducts)}
    - Channels: ${JSON.stringify(data.distribution)}
  `;

  try {
    // Fix: Use gemini-3-pro-preview for complex data reasoning and trend analysis
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });
    // Fix: Access response.text directly (it's a getter, not a method)
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Could not generate insights at this time.";
  }
};
