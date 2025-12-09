
export type ThemeType = 'noel' | 'tet';

export type AspectRatio = '1:1' | '16:9' | '9:16' | '3:4' | '4:3';

export type ImageSize = '1K' | '2K';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  theme: ThemeType;
  timestamp: number;
}

export interface PromptTemplate {
  id: string;
  title: string;
  description: string;
  prompt: string;
  thumbnailColor: string;
}

export interface GenerationConfig {
  prompt: string;
  aspectRatio: AspectRatio;
  isHighQuality: boolean; // Toggles between flash and pro model
  referenceImage?: string; // Base64 string for image-to-image
  numberOfImages: number;
  style?: string; // Added style parameter
}
