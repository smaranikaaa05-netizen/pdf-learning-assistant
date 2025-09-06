import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.STRING,
      description: "A concise, well-written summary of the provided text, capturing the key points and main ideas. Should be a few paragraphs long."
    },
    quiz: {
      type: Type.ARRAY,
      description: "A multiple-choice quiz with 5 questions based on the text.",
      items: {
        type: Type.OBJECT,
        properties: {
          question: {
            type: Type.STRING,
            description: "The quiz question."
          },
          options: {
            type: Type.ARRAY,
            description: "An array of 4 possible answers (strings).",
            items: {
              type: Type.STRING
            }
          },
          correctAnswer: {
            type: Type.STRING,
            description: "The correct answer from the options array."
          },
          explanation: {
            type: Type.STRING,
            description: "A brief explanation of why the answer is correct."
          }
        },
        required: ["question", "options", "correctAnswer", "explanation"]
      }
    },
    studyPlan: {
      type: Type.OBJECT,
      description: "A structured 4-week study plan to master the content.",
      properties: {
        week1: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A title for week 1's focus." },
            tasks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of actionable tasks for week 1." }
          },
           required: ["title", "tasks"]
        },
        week2: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A title for week 2's focus." },
            tasks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of actionable tasks for week 2." }
          },
          required: ["title", "tasks"]
        },
        week3: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A title for week 3's focus." },
            tasks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of actionable tasks for week 3." }
          },
          required: ["title", "tasks"]
        },
        week4: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A title for week 4's focus." },
            tasks: { type: Type.ARRAY, items: { type: Type.STRING }, description: "A list of actionable tasks for week 4." }
          },
          required: ["title", "tasks"]
        }
      },
      required: ["week1", "week2", "week3", "week4"]
    }
  },
  required: ["summary", "quiz", "studyPlan"]
};


export const analyzeText = async (text: string): Promise<AnalysisResult> => {
  try {
    const prompt = `Based on the following document text, please generate a comprehensive learning package. The package should include a detailed summary, a 5-question multiple-choice quiz, and a 4-week study plan.

Document Text:
---
${text}
---

Please provide the output in a single JSON object matching the required schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });
    
    // FIX: Trim whitespace from the response text to prevent JSON parsing errors.
    const jsonString = response.text.trim();
    const parsedResult = JSON.parse(jsonString);

    return parsedResult as AnalysisResult;
  } catch (error) {
    console.error("Error analyzing text with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to analyze text: ${error.message}`);
    }
    throw new Error("An unknown error occurred during analysis.");
  }
};