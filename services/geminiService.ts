import { GoogleGenAI } from "@google/genai";
import { GenerationConfig } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key not found in environment variables");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateFestiveImage = async (config: GenerationConfig): Promise<string[]> => {
  const ai = getClient();
  
  // Choose model based on quality preference
  // gemini-3-pro-image-preview for high quality (supports 1K, 2K but slightly slower)
  // gemini-2.5-flash-image for speed (supports standard generation)
  const modelName = config.isHighQuality ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  // Base prompt enhancement to ensure safety and quality
  const enhancedPrompt = `${config.prompt}. High quality, detailed, festive.`;

  const parts: any[] = [];

  // Add reference image if provided
  if (config.referenceImage) {
    // Expect format: data:image/png;base64,...
    const match = config.referenceImage.match(/^data:([^;]+);base64,(.+)$/);
    if (match) {
      parts.push({
        inlineData: {
          mimeType: match[1], // e.g., 'image/png'
          data: match[2]      // The actual base64 string
        }
      });
    }
  }

  // Add the text prompt
  parts.push({ text: enhancedPrompt });

  const generateSingleImage = async () => {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: {
        parts: parts
      },
      config: {
        imageConfig: {
          aspectRatio: config.aspectRatio,
          // Only add imageSize if using the pro model
          ...(config.isHighQuality ? { imageSize: '1K' } : {}) 
        }
      }
    });

    // Extract image from response
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
           return `data:${part.inlineData.mimeType || 'image/png'};base64,${part.inlineData.data}`;
        }
      }
    }
    throw new Error("Không tìm thấy dữ liệu ảnh trong phản hồi.");
  };

  try {
    // Execute 2 parallel requests to generate 2 images
    const results = await Promise.all([generateSingleImage(), generateSingleImage()]);
    return results;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};