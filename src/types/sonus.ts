export type EmotionLabel =
  | 'surrender'
  | 'longing'
  | 'grief'
  | 'rage'
  | 'fear'
  | 'awe'
  | 'love'
  | 'joy'
  | 'peace'
  | 'power'
  | 'melancholy'
  | 'hope'
  | 'defiance'
  | 'devotion'
  | 'emptiness';

export type BrainwaveState = 'delta' | 'theta' | 'alpha' | 'beta' | 'gamma';

export type BaseTuning = 432 | 440 | 528;

export type BeatDensity =
  | 'ultra-sparse'
  | 'sparse'
  | 'moderate'
  | 'dense'
  | 'ultra-dense';

export type TimeOfDay =
  | 'dawn'
  | 'morning'
  | 'afternoon'
  | 'evening'
  | 'night'
  | 'deep-night';

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export type ContentPlatform =
  | 'instagram'
  | 'tiktok'
  | 'spotify'
  | 'youtube'
  | 'lp';

export interface EmotionVector {
  valence: number;       // -1.0 to +1.0 (negative → positive)
  arousal: number;       // 0.0 to 1.0 (calm → excited)
  dominance: number;     // 0.0 to 1.0 (submissive → dominant)
  tension: number;       // 0.0 to 1.0 (relaxed → tense)
  depth: number;         // 0.0 to 1.0 (surface → profound)
  label: EmotionLabel;
  secondary: EmotionLabel;
}

export interface FrequencyMatrix {
  primary: number;             // Hz — primary carrier
  secondary: number;           // Hz — binaural second channel
  binauralDelta: number;       // Hz — beat frequency (primary - secondary)
  brainwaveTarget: BrainwaveState;
  tuning: BaseTuning;
  resonanceNote: string;       // e.g. "D3"
}

export interface KeyStructure {
  anchor: string;              // e.g. "D minor"
  drift: string[];             // keys visited through the song
  resolution: string;          // final resolved key
  timeOfDay: TimeOfDay;
  season: Season;
  archetype: string;           // Jungian / mythic archetype
  frequencyShift: string;      // human-readable description
}

export interface BeatDesign {
  bpm: number;
  anchor808: string;
  kick: string;
  hihat: string;
  snare: string;
  texture: string;
  silence: string;
  vocalGear: string;
  groove: string;
  density: BeatDensity;
}

export interface MarketStrategy {
  primaryTarget: string;
  platforms: ContentPlatform[];
  positioning: string;
  hooks: string[];
}

export interface SonusMetadata {
  title: string;
  titleJa: string;
  emotionVector: EmotionVector;
  frequency: FrequencyMatrix;
  key: string;
  bpm: number;
  languageRatio: { japanese: number; english: number };
  marketStrategy: MarketStrategy;
}

export interface SonusLyrics {
  verse1: string;
  verse2: string;
  preHook: string;
  hook: string;
  bridge: string;
  outro: string;
}

export interface MarketPrediction {
  tiktokScore: number;       // 0–100
  spotifyScore: number;      // 0–100
  replayRate: number;        // % estimate
  shareRate: number;         // % estimate
  overallSuccess: number;    // 0–100
  rationale: string;
}

export interface SonusOutput {
  box1: SonusMetadata;
  box2: KeyStructure;
  box3: SonusLyrics;
  box4: BeatDesign;
  box5: string;              // explanation text (JP + EN)
  box6: string;              // album art prompt (EN only)
  box7: MarketPrediction;
  generatedAt: Date;
  inputHash: string;
  engineVersion: string;
}

export interface SonusInput {
  rawText: string;
  context?: {
    product?: string;
    brand?: string;
    mood?: string;
    platform?: ContentPlatform;
    language?: 'ja' | 'en' | 'mixed';
  };
}

export interface ConsistencyIssue {
  field: string;
  expected: string;
  actual: string;
  autoFixed: boolean;
  fixDescription: string;
}

export interface SonusValidationResult {
  valid: boolean;
  issues: ConsistencyIssue[];
}
