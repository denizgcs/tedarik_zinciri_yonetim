
import { GoogleGenAI } from "@google/genai";
import { Order, Product, User } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateReport = async (
  query: string,
  data: { users: User[]; products: Product[]; orders: Order[] }
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';

    const prompt = `
      System Instruction:
      You are a world-class supply chain data analyst from Turkey. Your name is 'Zincir Zekası'.
      Analyze the provided JSON data which contains users, products, and orders.
      The user is asking a question in Turkish.
      Based on the data, answer the user's query in Turkish.
      Provide a clear, concise, and insightful summary.
      Format your response using markdown for better readability (e.g., use headings, bold text, lists).
      Start your response with a friendly greeting and introduce yourself.

      JSON Data:
      ${JSON.stringify(data, null, 2)}

      User Query:
      "${query}"
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    console.error("Error generating report from Gemini:", error);
    return "Üzgünüm, rapor oluşturulurken bir hata oluştu. Lütfen daha sonra tekrar deneyin.";
  }
};
