import crypto from 'crypto';
import type {
  ContentCategory,
  ContentGenerationResult,
  ZenGenesisFrame,
  ContentEngineConfig,
} from '../types/content';
import type { SonusInput } from '../types/sonus';
import { analyzeEmotionVector } from '../utils/emotionVector';
import { SonusArchitect } from './sonusEngine';

const DEFAULT_CONFIG: ContentEngineConfig = {
  outputDir: './content',
  enabledPlatforms: ['instagram', 'tiktok', 'visual_image', 'visual_video', 'music'],
  brandVoice: {
    name: 'ZEN GENESIS',
    tone: ['direct', 'somatic', 'structured', 'present'],
    forbidden: ['素敵', '素晴らしい', '感動', 'amazing', 'wonderful', 'just'],
    required: ['身体感覚', 'ZEN GENESIS', '統合'],
  },
};

// STEP 1: Category classification
function classifyCategory(text: string): ContentCategory {
  const productKeywords = ['商品', 'サプリ', '成分', '効果', '開発', 'product', 'supplement'];
  const philosophyKeywords = ['思想', '概念', '哲学', '世界観', '宣言', 'philosophy', 'manifesto'];
  const storyKeywords = ['体験', 'エピソード', 'あの時', '過去', 'story', 'experience', 'journey'];
  const brandKeywords = ['ブランド', 'ビジョン', 'ミッション', 'ZEN GENESIS', 'brand', 'vision'];

  const counts = {
    product: productKeywords.filter((k) => text.includes(k)).length,
    philosophy: philosophyKeywords.filter((k) => text.includes(k)).length,
    story: storyKeywords.filter((k) => text.includes(k)).length,
    brand: brandKeywords.filter((k) => text.includes(k)).length,
  };

  return (Object.entries(counts).sort(([, a], [, b]) => b - a)[0][0] as ContentCategory) ?? 'product';
}

// ZEN GENESIS Frame analysis
function buildZenGenesisFrame(text: string, category: ContentCategory): ZenGenesisFrame {
  const frameTemplates: Record<ContentCategory, ZenGenesisFrame> = {
    product: {
      head: 'AI × 植物科学 × 神経科学の知識構造として何を提供するか',
      heart: '植物エキスが感情・神経系にどう働きかけ、心を整えるか',
      body: '身体感覚レベルで何が変わるか・どう行動に落ちるか',
    },
    philosophy: {
      head: 'この思想が持つ知的構造・論理的一貫性は何か',
      heart: '読者の感情・違和感・渇望にどう共鳴するか',
      body: '行動・実装・現実の変化としてどう接続するか',
    },
    story: {
      head: 'このエピソードから何を構造化して学べるか',
      heart: 'どの感情が核にあり、誰の心に届くか',
      body: '聴いた後、何をしたくなるか・何が変わるか',
    },
    brand: {
      head: 'ブランドの思想・世界観をどう知識として伝えるか',
      heart: 'ブランドが体現する感情・価値観・美学は何か',
      body: 'ブランドとの接触が身体・行動・現実にどう影響するか',
    },
  };

  return frameTemplates[category];
}

// music_required decision
function isMusicRequired(text: string, category: ContentCategory, platform?: string): boolean {
  return (
    platform === 'spotify' ||
    text.includes('音楽') ||
    text.includes('楽曲') ||
    text.includes('サウンド') ||
    text.includes('テーマソング') ||
    text.includes('SONUS') ||
    category === 'philosophy'
  );
}

export class ContentEngine {
  private config: ContentEngineConfig;

  constructor(config: Partial<ContentEngineConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  generate(rawText: string, platform?: string): ContentGenerationResult {
    const category = classifyCategory(rawText);
    const frame = buildZenGenesisFrame(rawText, category);
    const emotionVector = analyzeEmotionVector(rawText);
    const musicRequired = isMusicRequired(rawText, category, platform);
    const inputHash = crypto.createHash('md5').update(rawText).digest('hex').slice(0, 8);

    const result: ContentGenerationResult = {
      inputText: rawText,
      category,
      frame,
      emotionVector,
      musicRequired,
      outputs: {},
      filePaths: [],
      generatedAt: new Date(),
      inputHash,
    };

    if (musicRequired) {
      const sonusInput: SonusInput = {
        rawText,
        context: {
          product: rawText.slice(0, 50),
          brand: 'ZEN GENESIS',
          platform: platform as SonusInput['context']['platform'],
        },
      };
      result.outputs.music = SonusArchitect.generate(sonusInput);
      result.filePaths.push(`${this.config.outputDir}/music/sonus_plan.md`);
    }

    return result;
  }

  formatResult(result: ContentGenerationResult): string {
    const lines = [
      `# ZEN GENESIS Content Engine — Output Report`,
      `Generated: ${result.generatedAt.toISOString()}`,
      `Hash: ${result.inputHash}`,
      ``,
      `## Input`,
      `\`\`\``,
      result.inputText,
      `\`\`\``,
      ``,
      `## Classification`,
      `Category: **${result.category}**`,
      `Music Required: **${result.musicRequired}**`,
      ``,
      `## ZEN GENESIS Frame`,
      `- **Head**: ${result.frame.head}`,
      `- **Heart**: ${result.frame.heart}`,
      `- **Body**: ${result.frame.body}`,
      ``,
      `## Emotion Vector`,
      `| Axis | Value |`,
      `|---|---|`,
      `| Valence | ${result.emotionVector.valence.toFixed(2)} |`,
      `| Arousal | ${result.emotionVector.arousal.toFixed(2)} |`,
      `| Depth | ${result.emotionVector.depth.toFixed(2)} |`,
      `| Primary Label | **${result.emotionVector.label}** |`,
      ``,
      `## File Outputs`,
      ...result.filePaths.map((p) => `- ${p}`),
    ];

    if (result.outputs.music) {
      lines.push(``, `---`, ``, SonusArchitect.formatOutput(result.outputs.music));
    }

    return lines.join('\n');
  }
}
