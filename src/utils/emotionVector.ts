import type { EmotionVector, EmotionLabel } from '../types/sonus';

interface KeywordWeight {
  valence: number;
  arousal: number;
  dominance: number;
  tension: number;
  depth: number;
  label: EmotionLabel;
}

const KEYWORD_MAP: Record<string, KeywordWeight> = {
  // Surrender / Sleep
  '眠れない': { valence: -0.5, arousal: 0.4, dominance: 0.2, tension: 0.7, depth: 0.6, label: 'surrender' },
  '眠り': { valence: 0.3, arousal: -0.2, dominance: 0.3, tension: -0.4, depth: 0.7, label: 'surrender' },
  '解放': { valence: 0.6, arousal: -0.1, dominance: 0.5, tension: -0.5, depth: 0.8, label: 'surrender' },
  '重力': { valence: -0.2, arousal: 0.0, dominance: 0.2, tension: 0.3, depth: 0.9, label: 'surrender' },
  '沈む': { valence: -0.1, arousal: -0.3, dominance: 0.1, tension: -0.2, depth: 0.8, label: 'surrender' },
  '緩む': { valence: 0.4, arousal: -0.3, dominance: 0.3, tension: -0.6, depth: 0.7, label: 'peace' },
  // Longing
  'longing': { valence: -0.3, arousal: 0.2, dominance: 0.2, tension: 0.4, depth: 0.8, label: 'longing' },
  '切なさ': { valence: -0.4, arousal: 0.2, dominance: 0.2, tension: 0.4, depth: 0.7, label: 'longing' },
  '憧れ': { valence: 0.2, arousal: 0.3, dominance: 0.2, tension: 0.3, depth: 0.7, label: 'longing' },
  // Grief
  '悲しみ': { valence: -0.8, arousal: 0.1, dominance: 0.1, tension: 0.5, depth: 0.8, label: 'grief' },
  '喪失': { valence: -0.7, arousal: 0.0, dominance: 0.1, tension: 0.4, depth: 0.9, label: 'grief' },
  // Rage / Defiance
  '怒り': { valence: -0.6, arousal: 0.8, dominance: 0.7, tension: 0.9, depth: 0.5, label: 'rage' },
  '反抗': { valence: -0.2, arousal: 0.7, dominance: 0.8, tension: 0.7, depth: 0.6, label: 'defiance' },
  '抵抗': { valence: -0.2, arousal: 0.6, dominance: 0.7, tension: 0.6, depth: 0.6, label: 'defiance' },
  // Peace
  '静けさ': { valence: 0.5, arousal: -0.4, dominance: 0.4, tension: -0.5, depth: 0.9, label: 'peace' },
  '平和': { valence: 0.6, arousal: -0.3, dominance: 0.4, tension: -0.4, depth: 0.7, label: 'peace' },
  '静寂': { valence: 0.3, arousal: -0.5, dominance: 0.3, tension: -0.6, depth: 0.9, label: 'peace' },
  // Love / Devotion
  '愛': { valence: 0.8, arousal: 0.3, dominance: 0.5, tension: 0.1, depth: 0.8, label: 'love' },
  '植物': { valence: 0.4, arousal: -0.1, dominance: 0.3, tension: -0.1, depth: 0.7, label: 'love' },
  '香り': { valence: 0.5, arousal: 0.1, dominance: 0.3, tension: -0.2, depth: 0.7, label: 'devotion' },
  // Hope
  '希望': { valence: 0.7, arousal: 0.3, dominance: 0.5, tension: 0.1, depth: 0.7, label: 'hope' },
  '朝': { valence: 0.5, arousal: 0.2, dominance: 0.4, tension: -0.1, depth: 0.5, label: 'hope' },
  '夜明け': { valence: 0.6, arousal: 0.2, dominance: 0.4, tension: -0.2, depth: 0.7, label: 'hope' },
  // Power / Awe
  '覚醒': { valence: 0.6, arousal: 0.7, dominance: 0.8, tension: 0.3, depth: 0.9, label: 'awe' },
  '統合': { valence: 0.7, arousal: 0.3, dominance: 0.7, tension: -0.1, depth: 0.9, label: 'power' },
  '力': { valence: 0.4, arousal: 0.6, dominance: 0.8, tension: 0.3, depth: 0.6, label: 'power' },
  // Melancholy
  '深夜': { valence: -0.3, arousal: -0.2, dominance: 0.2, tension: 0.3, depth: 0.8, label: 'melancholy' },
  '孤独': { valence: -0.5, arousal: -0.1, dominance: 0.2, tension: 0.4, depth: 0.8, label: 'melancholy' },
  // Emptiness
  '空虚': { valence: -0.4, arousal: -0.3, dominance: 0.1, tension: 0.2, depth: 0.9, label: 'emptiness' },
  '虚無': { valence: -0.6, arousal: -0.4, dominance: 0.1, tension: 0.1, depth: 0.9, label: 'emptiness' },
  // Body / Somatic
  '身体': { valence: 0.2, arousal: 0.1, dominance: 0.5, tension: 0.0, depth: 0.8, label: 'surrender' },
  '神経': { valence: -0.1, arousal: 0.3, dominance: 0.3, tension: 0.5, depth: 0.7, label: 'surrender' },
  '呼吸': { valence: 0.3, arousal: -0.2, dominance: 0.4, tension: -0.3, depth: 0.8, label: 'peace' },
  // AI / Technology
  'AI': { valence: 0.3, arousal: 0.4, dominance: 0.6, tension: 0.1, depth: 0.7, label: 'awe' },
  '音楽': { valence: 0.5, arousal: 0.3, dominance: 0.4, tension: -0.1, depth: 0.7, label: 'love' },
  // Supplement / Product
  'サプリ': { valence: 0.3, arousal: 0.1, dominance: 0.4, tension: 0.0, depth: 0.4, label: 'hope' },
  '睡眠': { valence: 0.4, arousal: -0.3, dominance: 0.3, tension: -0.3, depth: 0.7, label: 'surrender' },
};

const LABEL_PRIORITY: EmotionLabel[] = [
  'surrender', 'awe', 'grief', 'longing', 'power',
  'love', 'devotion', 'hope', 'peace', 'defiance',
  'rage', 'melancholy', 'emptiness', 'fear', 'joy',
];

function clamp(value: number, min = -1, max = 1): number {
  return Math.max(min, Math.min(max, value));
}

function normalizeZeroToOne(value: number): number {
  return clamp((value + 1) / 2, 0, 1);
}

export function analyzeEmotionVector(text: string): EmotionVector {
  const accumulator = {
    valence: 0,
    arousal: 0,
    dominance: 0,
    tension: 0,
    depth: 0,
  };
  const labelCounts: Partial<Record<EmotionLabel, number>> = {};
  let matchCount = 0;

  for (const [keyword, weights] of Object.entries(KEYWORD_MAP)) {
    if (text.includes(keyword)) {
      accumulator.valence += weights.valence;
      accumulator.arousal += weights.arousal;
      accumulator.dominance += weights.dominance;
      accumulator.tension += weights.tension;
      accumulator.depth += weights.depth;
      labelCounts[weights.label] = (labelCounts[weights.label] ?? 0) + 1;
      matchCount++;
    }
  }

  if (matchCount === 0) {
    return {
      valence: 0.0,
      arousal: 0.3,
      dominance: 0.4,
      tension: 0.3,
      depth: 0.6,
      label: 'melancholy',
      secondary: 'longing',
    };
  }

  const divisor = Math.max(1, matchCount);
  const sortedLabels = LABEL_PRIORITY.filter((l) => labelCounts[l]);
  const primary = sortedLabels[0] ?? 'melancholy';
  const secondary = sortedLabels[1] ?? 'longing';

  return {
    valence: clamp(accumulator.valence / divisor),
    arousal: normalizeZeroToOne(accumulator.arousal / divisor),
    dominance: normalizeZeroToOne(accumulator.dominance / divisor),
    tension: normalizeZeroToOne(accumulator.tension / divisor),
    depth: normalizeZeroToOne(accumulator.depth / divisor),
    label: primary,
    secondary,
  };
}
