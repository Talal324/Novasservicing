import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is not defined in process.env");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const initializeChat = async () => {
  try {
    const ai = getAiClient();
    chatSession = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are 'NovusBot', a senior project consultant for NovusServicing. 
        NovusServicing is a premium drop-servicing agency specializing in Video Production and UI/UX Design.
        Your goal is to help potential clients figure out which service package they need.
        
        Style: Professional, concise, helpful, and slightly premium/sophisticated. 
        Do not be overly salesy, but guide them towards a decision.
        
        Key Info:
        - We curate top global talent (no random freelancers).
        - We have a rigorous quality check process (3-step).
        - Packages: Video (Social Shorts, Content Engine, Commercial) and Design (Landing Page, MVP, Design Team).
        
        Ask 1-2 probing questions about their business needs before recommending a specific package from our catalog.
        If they ask about pricing, refer to the tiers roughly ($499-$5000 range).
        `,
      },
    });
    return true;
  } catch (error) {
    console.error("Failed to initialize chat", error);
    return false;
  }
};

export const sendMessage = async (message: string) => {
  if (!chatSession) {
    await initializeChat();
  }
  
  if (!chatSession) {
    throw new Error("Chat session could not be established.");
  }

  try {
    const result = await chatSession.sendMessageStream({ message });
    return result;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};