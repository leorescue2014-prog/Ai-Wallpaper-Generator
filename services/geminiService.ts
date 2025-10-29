
import { GoogleGenAI } from "@google/genai";
import { AspectRatio } from '../types';

export const generateWallpaper = async (prompt: string, aspectRatio: AspectRatio): Promise<string | null> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateImages({
      model: 'imagen-4.0-generate-001',
      prompt: `Create a stunning, ultra-high-resolution, cinematic wallpaper. Prompt: "${prompt}". Ensure the image is visually striking, detailed, and suitable for a device background.`,
      config: {
        numberOfImages: 1,
        outputMimeType: 'image/png',
        aspectRatio: aspectRatio,
      },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
      return response.generatedImages[0].image.imageBytes;
    }

    return null;
  } catch (error) {
    console.error("Error generating wallpaper with Gemini:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while generating the image.");
  }
};
