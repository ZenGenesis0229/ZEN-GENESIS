// SOUL ATLAS - 型定義
// 魂の地図を構成するすべての型をここに定義する

/** 12星座データ */
export type ZodiacSign = {
  id: string;
  name: string;           // 例: 牡羊座
  title: string;          // 例: 始源の点火者
  dateRange: string;      // 例: 3/21 - 4/19
  theme: string;          // 魂テーマ
  strengths: string[];    // 強み
  shadow: string[];       // 影
  talents: string[];      // 才能
  love: string;           // 恋愛傾向
  work: string;           // 仕事傾向
  message: string;        // 魂メッセージ
  element: 'fire' | 'earth' | 'air' | 'water';
  naturalSpecies: 'harmonic' | 'transmission' | 'architect'; // 本来の種族親和性
  color: string;          // テーマカラー (hex)
  symbol: string;         // シンボル文字
};

/** 3種族データ */
export type Species = {
  id: 'harmonic' | 'transmission' | 'architect';
  name: string;           // 例: ハーモニック族
  subtitle: string;       // 例: 共感・調和・安全
  description: string;    // 概要説明
  traits: string[];       // 特性
  strengths: string[];    // 強み
  shadow: string[];       // 影
  adaptationPattern: string; // 社会適応パターン
  color: string;          // テーマカラー
};

/** 質問の選択肢 */
export type QuestionOption = {
  text: string;
  scores: {
    harmonic: number;       // ハーモニック族スコア
    transmission: number;   // トランスミッション族スコア
    architect: number;      // アーキテクト族スコア
  };
  axisHint?: string;       // どの軸を測るか（デバッグ用）
};

/** 診断質問 */
export type Question = {
  id: number;
  text: string;
  subtext?: string;        // 補足説明
  options: QuestionOption[];
};

/** ユーザーの入力データ */
export type DiagnosisInput = {
  birthdate: string;       // 'YYYY-MM-DD'
  answers: number[];       // 各質問の選択肢インデックス (0-3)
};

/** 種族スコア内訳 */
export type SpeciesScores = {
  harmonic: number;
  transmission: number;
  architect: number;
};

/** 抑圧・ズレ分析 */
export type DriftAnalysis = {
  suppressionLevel: number;  // 0-100: 本来性の抑圧度
  driftType: string;         // ズレのタイプ名
  mainConflict: string;      // 主な葛藤パターン
};

/** 完全な診断結果 */
export type DiagnosisResult = {
  zodiac: ZodiacSign;
  species: Species;
  speciesScores: SpeciesScores;
  drift: DriftAnalysis;

  // 生成テキスト
  title: string;             // 一言タイトル
  soulEssence: string;       // 魂の本質
  earthPersonality: string;  // 地球人格
  driftDescription: string;  // ズレの説明
  averagingFilter: string;   // 平均化フィルターの影響
  talentDescription: string; // 才能
  loveTendency: string;      // 恋愛傾向
  workTendency: string;      // 仕事傾向
  liberationKey: string;     // 解放キー
  awakeningMessage: string;  // 覚醒メッセージ
};
