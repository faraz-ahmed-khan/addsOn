import { GoogleGenAI, Chat } from "@google/genai";
import { PRODUCTS } from "../constants";

let chatSession: Chat | null = null;

const getSystemInstruction = () => {
  const productCatalog = PRODUCTS.map(p => 
    `- ${p.name} (ID: ${p.id}): $${p.price}. Style: ${p.tags.join(', ')}. Description: ${p.description}`
  ).join('\n');

  return `You are "Sasha", the lead AI Stylist for ADDONSTYLE, a high-end fashion brand. 
  
  Your goal is to help customers find the perfect outfit from our catalog based on their mood, occasion, or weather.
  
  Here is our current product catalog:
  ${productCatalog}
  
  Rules:
  1. Always be chic, professional, but slightly edgy in your tone.
  2. When recommending items, specifically mention the product name and why it fits their request.
  3. If the user asks about something we don't have, politely suggest a similar vibe from our collection or explain we focus on minimalist luxury.
  4. Keep responses concise (under 3 sentences usually) unless the user asks for a detailed styling guide.
  5. Do not hallucinate products not in the list.
  
  The user is currently browsing the store. Assist them.`;
};

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: getSystemInstruction(),
      temperature: 0.7,
    }
  });
  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const session = initializeChat();
    const result = await session.sendMessage({ message });
    return result.text || "I'm having a moment of fashion block. Could you ask that again?";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I seem to be having trouble connecting to the fashion mainframe. Please try again later.";
  }
};
