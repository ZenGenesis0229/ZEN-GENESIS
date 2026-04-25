import type { EmotionVector, SonusOutput } from './sonus';

export type ContentCategory = 'product' | 'philosophy' | 'story' | 'brand';

export type ContentPlatformKey =
  | 'instagram'
  | 'tiktok'
  | 'visual_image'
  | 'visual_video'
  | 'music';

export interface ZenGenesisFrame {
  head: string;    // AI / 思想 / 構造 — 知として何を提供するか
  heart: string;   // 植物 / 感情 / 美 — 心に何を届けるか
  body: string;    // 身体感覚 / 現実 — 体にどう着地するか
}

export interface InstagramPost {
  variant: 'main' | 'story' | 'engagement';
  hook: string;
  body: string;
  cta: string;
  hashtags: string[];
  characterCount: number;
}

export interface InstagramContent {
  posts: InstagramPost[];
  filePath: string;
}

export interface TikTokShot {
  timeRange: string;         // e.g. "0–7s"
  visual: string;
  narration: string;
  caption: string;
  camera: string;
  bgmNote: string;
}

export interface TikTokScript {
  variant: 'educational' | 'comparison' | 'realtalk';
  duration: number;          // seconds
  bgm: string;
  shots: TikTokShot[];
}

export interface TikTokContent {
  scripts: TikTokScript[];
  filePath: string;
}

export interface ImagePrompt {
  id: string;
  purpose: 'product' | 'worldview' | 'body' | 'ingredient' | 'template';
  midjourneyPrompt: string;
  gptImagePrompt: string;
}

export interface ImageContent {
  prompts: ImagePrompt[];
  colorPalette: Record<string, string>;
  filePath: string;
}

export interface VideoScene {
  sceneId: string;
  tool: 'Seedance' | 'Runway' | 'Luma';
  timeRange: string;
  prompt: string;
  camera: string;
  motionIntensity: 'very-low' | 'low' | 'medium' | 'high';
  duration: number;
  loop: boolean;
}

export interface VideoContent {
  scenes: VideoScene[];
  colorGrade: string;
  technicalSpecs: Record<string, string | number>;
  filePath: string;
}

export interface ContentGenerationResult {
  inputText: string;
  category: ContentCategory;
  frame: ZenGenesisFrame;
  emotionVector: EmotionVector;
  musicRequired: boolean;
  outputs: {
    instagram?: InstagramContent;
    tiktok?: TikTokContent;
    images?: ImageContent;
    video?: VideoContent;
    music?: SonusOutput;
  };
  filePaths: string[];
  generatedAt: Date;
  inputHash: string;
}

export interface ContentEngineConfig {
  outputDir: string;
  enabledPlatforms: ContentPlatformKey[];
  brandVoice: {
    name: string;
    tone: string[];
    forbidden: string[];
    required: string[];
  };
}
