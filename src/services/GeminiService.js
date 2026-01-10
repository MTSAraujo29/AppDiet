import { GoogleGenerativeAI } from "@google/generative-ai";
import { API_KEY } from "../config";

const genAI = new GoogleGenerativeAI(API_KEY);

export async function analyzeFood(foodName) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `
      Você é um nutricionista experiente. O usuário vai informar um alimento.
      Retorne APENAS um objeto JSON com as informações nutricionais aproximadas para uma porção padrão (indique o tamanho da porção).
      O formato JSON deve ser EXATAMENTE este:
      {
        "nome": "Nome do Alimento",
        "porcao": "Ex: 100g",
        "calorias": 123 (número),
        "proteinas": "10g",
        "carboidratos": "20g",
        "gorduras": "5g",
        "dicas": "Uma frase curta com uma curiosidade ou dica saudável."
      }
      
      Alimento: "${foodName}"
      
      Não use markdown, não use aspas triplas, retorne apenas o JSON puro.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up potential markdown code blocks if Gemini sends them
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanText);
    } catch (error) {
        console.error("Error asking Gemini:", error);
        throw error;
    }
}
