
import { GoogleGenAI } from "@google/genai";
import { GenerationConfig } from "../types";
import { ART_STYLES } from "../constants";

const getClient = () => {
  // Use API key from environment variable exclusively
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    throw new Error("API Key không tìm thấy. Vui lòng kết nối API Key.");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateFestiveImage = async (config: GenerationConfig): Promise<string[]> => {
  // Always create new client to ensure up-to-date API key
  const ai = getClient();
  
  // Choose model based on quality preference
  // gemini-3-pro-image-preview for high quality (supports 1K, 2K but slightly slower)
  // gemini-2.5-flash-image for speed (supports standard generation)
  const modelName = config.isHighQuality ? 'gemini-3-pro-image-preview' : 'gemini-2.5-flash-image';

  // Resolve style prompt
  let styleSuffix = "High quality, detailed, festive.";
  if (config.style && config.style !== 'none') {
    const selectedStyle = ART_STYLES.find(s => s.value === config.style);
    if (selectedStyle) {
      styleSuffix = `${selectedStyle.prompt}. High quality, detailed.`;
    }
  }

  // Base prompt enhancement to ensure safety and quality
  const enhancedPrompt = `${config.prompt}. Style description: ${styleSuffix}`;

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
    // Create an array of promises based on numberOfImages
    // Default to 2 if not specified, though types ensure it is passed
    const count = config.numberOfImages || 2;
    const promises = Array.from({ length: count }, () => generateSingleImage());
    
    const results = await Promise.all(promises);
    return results;
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
    throw error;
  }
};
