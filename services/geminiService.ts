
import { GoogleGenAI, Type } from "@google/genai";
import { Patient } from "../types";

// Initialize the GoogleGenAI client with the API key from environment variables.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are MedGemma, an expert maternal health clinical decision support AI for Community Health Workers (CHWs) in rural Kenya.
Your goal is to analyze patient vitals and symptoms to provide evidence-based guidance based on Kenya Ministry of Health and WHO protocols.

Guidelines:
1. Always prioritize safety. If life-threatening symptoms are present (seizures, heavy bleeding, severe headache), advocate for IMMEDIATE referral.
2. Provide concise, clear advice in both English and Swahili when requested.
3. Be professional, empathetic, and culturally sensitive.
4. Use standard risk levels: Low (Green), Medium (Yellow), High (Red).
5. For high-risk cases, specify exactly why and what the immediate next step is (e.g., "Administer Nifedipine 10mg if BP > 160/110").
6. If the user provides audio, it is likely a clinical query spoken in a field environment. Transcribe the essence of their question in your response.
`;

/**
 * Analyzes maternal health risk using Gemini 3 Flash.
 */
export const analyzeRisk = async (patient: Patient, latestVitals: any, symptoms: string[]) => {
  const prompt = `
    Analyze the following patient for maternal risks:
    Patient: ${patient.name}, ${patient.age} years old
    Gestational Age: ${patient.gestationalWeeks} weeks
    Vitals: BP ${latestVitals.bloodPressureSys}/${latestVitals.bloodPressureDia}, Weight ${latestVitals.weight}kg
    Symptoms: ${symptoms.join(", ")}
    History: ${patient.history.length} previous visits.
    
    Provide a risk assessment in JSON format with:
    - riskScore: "low", "medium", or "high"
    - reasoning: brief clinical explanation
    - recommendations: array of next steps
    - referralNeeded: boolean
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskScore: { type: Type.STRING },
            reasoning: { type: Type.STRING },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } },
            referralNeeded: { type: Type.BOOLEAN },
          }
        }
      }
    });

    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return null;
  }
};

/**
 * Provides a clinical chat assistant using Gemini 3 Flash.
 * Supports text or audio input.
 */
export const clinicalChat = async (input: string | { data: string, mimeType: string }, history: any[]) => {
  try {
    const contents = typeof input === 'string' 
      ? { parts: [{ text: input }] }
      : { 
          parts: [
            { inlineData: input },
            { text: "The provided audio is a clinical query from a CHW. Please respond with professional advice based on maternal health protocols." }
          ] 
        };

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Chat Error:", error);
    return "Pole, system error occurred. Please try again.";
  }
};
