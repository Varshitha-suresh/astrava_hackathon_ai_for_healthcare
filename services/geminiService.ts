import { GoogleGenAI, Chat, GenerateContentResponse, Type, Schema } from "@google/genai";

// Safety check for API key
const API_KEY = process.env.API_KEY || '';

// Define schema for sentiment analysis
const sentimentSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    mood: { 
      type: Type.STRING, 
      description: "The dominant mood of the text (e.g., Happy, Anxious, Sad, Hopeful)" 
    },
    suggestion: { 
      type: Type.STRING, 
      description: "A comforting, actionable, or supportive one-sentence suggestion based on the mood." 
    }
  },
  required: ["mood", "suggestion"]
};

class GeminiService {
  private ai: GoogleGenAI;
  private chatSession: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: API_KEY });
  }

  // Initialize a chat session specifically for mental wellness
  public startChat() {
    this.chatSession = this.ai.chats.create({
      model: 'gemini-2.5-flash-lite',
      config: {
        systemInstruction: `You are MindWELL, an empathetic, supportive, and non-judgmental mental health AI companion for students. 
        Your goal is to listen, provide coping strategies, and encourage emotional resilience.
        
        CRITICAL RULES:
        1. If a user expresses intent of self-harm, suicide, or harming others, you MUST immediately express concern and provide emergency resources (like 1091 helpline in India).
        2. Do not diagnose medical conditions.
        3. Keep responses concise (under 100 words) unless a detailed explanation of a coping technique is asked.
        4. Be warm and conversational.`,
        temperature: 0.7,
      },
    });
  }

  public async sendMessage(message: string): Promise<string> {
    if (!this.chatSession) {
      this.startChat();
    }
    
    try {
      if (!this.chatSession) throw new Error("Chat session failed to initialize");
      
      const response: GenerateContentResponse = await this.chatSession.sendMessage({
        message: message
      });
      
      return response.text || "I'm listening, please go on.";
    } catch (error) {
      console.error("Gemini Chat Error:", error);
      return "I'm having a little trouble connecting right now. Please try again in a moment.";
    }
  }

  public async analyzeSentiment(text: string): Promise<{ mood: string; suggestion: string }> {
    try {
        const response = await this.ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: `Analyze the following text from a student's journal. 
            Identify the dominant mood and provide a one-sentence comforting suggestion.
            Text: "${text}"`,
            config: { 
              responseMimeType: "application/json",
              responseSchema: sentimentSchema
            }
        });
        
        const jsonText = response.text || "{}";
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Sentiment Analysis Error:", error);
        return { mood: "Neutral", suggestion: "Take a deep breath and keep going." };
    }
  }
}

export const geminiService = new GeminiService();