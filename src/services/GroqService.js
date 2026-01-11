import Groq from "groq-sdk";
import { API_KEY } from "../config";

const groq = new Groq({
    apiKey: API_KEY,
    dangerouslyAllowBrowser: true // Requerido para o ambiente Expo/React Native
});

export async function analyzeFood(foodName) {
    try {
        // Usando Llama-3.3 70b Versátil
        const model = "llama-3.3-70b-versatile";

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
      Se for uma refeição completa, some os valores e dê um nome geral.
    `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            model: model,
            temperature: 0.1,
        });

        const text = chatCompletion.choices[0]?.message?.content || "";

        // Limpar possíveis blocos de código Markdown
        const cleanText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanText);

    } catch (error) {
        console.error("Erro ao consultar o Groq:", error);
        throw error;
    }
}
