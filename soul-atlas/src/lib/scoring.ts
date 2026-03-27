// SOUL ATLAS - スコアリングロジック
// 診断の入力から種族判定・抑圧レベルを算出する

import type { DiagnosisInput, SpeciesScores, DriftAnalysis } from './types';
import { QUESTIONS } from './questions';
import { getZodiacByBirthdate } from './zodiac';
import { getSpeciesById } from './species';

/**
 * 回答から種族スコアを算出する
 */
export function calculateSpeciesScores(answers: number[]): SpeciesScores {
  const scores: SpeciesScores = { harmonic: 0, transmission: 0, architect: 0 };

  answers.forEach((answerIndex, questionIndex) => {
    const question = QUESTIONS[questionIndex];
    if (!question) return;

    const option = question.options[answerIndex];
    if (!option) return;

    scores.harmonic += option.scores.harmonic;
    scores.transmission += option.scores.transmission;
    scores.architect += option.scores.architect;
  });

  return scores;
}

/**
 * スコアから優勢種族を判定する
 */
export function determinePrimarySpecies(
  scores: SpeciesScores
): 'harmonic' | 'transmission' | 'architect' {
  if (scores.harmonic >= scores.transmission && scores.harmonic >= scores.architect) {
    return 'harmonic';
  }
  if (scores.transmission >= scores.harmonic && scores.transmission >= scores.architect) {
    return 'transmission';
  }
  return 'architect';
}

/**
 * 各種族スコアを0-100の百分率に正規化する
 */
export function normalizeScores(scores: SpeciesScores): SpeciesScores {
  const maxPossible = 45; // 15問 × 最大3点
  return {
    harmonic: Math.round((scores.harmonic / maxPossible) * 100),
    transmission: Math.round((scores.transmission / maxPossible) * 100),
    architect: Math.round((scores.architect / maxPossible) * 100),
  };
}

/**
 * 星座と種族のズレ（抑圧レベル）を計算する
 *
 * 星座の「自然な種族親和性」と実際の診断種族が異なるほど
 * 「本来性の抑圧」が高いと判断する。
 *
 * suppressionLevel:
 *   0-30  = 低い抑圧（本来性と社会適応が一致）
 *   31-60 = 中程度の抑圧（部分的なズレ）
 *   61-100 = 高い抑圧（大きなズレ）
 */
export function calculateDrift(
  zodiacId: string,
  primarySpecies: 'harmonic' | 'transmission' | 'architect',
  scores: SpeciesScores
): DriftAnalysis {
  const zodiac = getZodiacByBirthdate('2000-01-01'); // ダミー（後でIDから取得）

  // 星座の自然親和性マッピング
  const naturalAffinityMap: Record<string, 'harmonic' | 'transmission' | 'architect'> = {
    aries: 'transmission',
    taurus: 'architect',
    gemini: 'transmission',
    cancer: 'harmonic',
    leo: 'transmission',
    virgo: 'architect',
    libra: 'harmonic',
    scorpio: 'harmonic',
    sagittarius: 'transmission',
    capricorn: 'architect',
    aquarius: 'architect',
    pisces: 'harmonic',
  };

  const naturalSpecies = naturalAffinityMap[zodiacId] || 'harmonic';

  // ズレ度計算
  // 完全一致 = suppression 低 / 不一致 = suppression 高
  const total = scores.harmonic + scores.transmission + scores.architect || 1;
  const naturalScore = scores[naturalSpecies];
  const primaryScore = scores[primarySpecies];

  // 自然種族のスコア比率
  const naturalRatio = naturalScore / total;
  // 優勢種族のスコア比率
  const primaryRatio = primaryScore / total;

  // ズレ = 本来種族のスコアが低く、別の種族スコアが高い場合に大きくなる
  let suppressionLevel: number;

  if (naturalSpecies === primarySpecies) {
    // 一致している場合：スコア分布の偏りで微調整
    suppressionLevel = Math.round((1 - naturalRatio) * 30);
  } else {
    // 不一致の場合：ズレが大きいほど抑圧レベルが高い
    const gap = primaryRatio - naturalRatio;
    suppressionLevel = Math.round(30 + gap * 100);
  }

  // 0-100に正規化
  suppressionLevel = Math.max(0, Math.min(100, suppressionLevel));

  // ズレタイプとメインコンフリクトを生成
  const driftType = getDriftType(naturalSpecies, primarySpecies);
  const mainConflict = getMainConflict(naturalSpecies, primarySpecies, suppressionLevel);

  return {
    suppressionLevel,
    driftType,
    mainConflict,
  };
}

/**
 * 自然種族と適応種族の組み合わせからズレタイプを返す
 */
function getDriftType(
  natural: 'harmonic' | 'transmission' | 'architect',
  adapted: 'harmonic' | 'transmission' | 'architect'
): string {
  if (natural === adapted) return '本来性との一致';

  const driftMap: Record<string, string> = {
    'transmission-harmonic': '表現欲求の内向化',
    'transmission-architect': 'ビジョンの論理化',
    'harmonic-transmission': '共感の過表現化',
    'harmonic-architect': '感情の構造化',
    'architect-harmonic': '分析力の感情化',
    'architect-transmission': '論理の直感化',
  };

  return driftMap[`${natural}-${adapted}`] || '複合的なズレ';
}

/**
 * 抑圧レベルに基づいたメインコンフリクトを返す
 */
function getMainConflict(
  natural: 'harmonic' | 'transmission' | 'architect',
  adapted: 'harmonic' | 'transmission' | 'architect',
  level: number
): string {
  if (natural === adapted) {
    return level < 15
      ? '本来性と社会適応がほぼ一致しています'
      : '本来性は発揮できていますが、一部の側面に平均化フィルターがかかっています';
  }

  const levelLabel = level < 40 ? '軽度の' : level < 70 ? '中程度の' : '強い';

  const conflictMap: Record<string, string> = {
    'transmission-harmonic': `${levelLabel}表現欲求の抑圧。本来は外に発信したい衝動があるが、「場を乱さないよう」自制するパターンがある`,
    'transmission-architect': `${levelLabel}直感の論理化。直感で動きたい衝動があるが、「証明できなければ動けない」という制限をかけている`,
    'harmonic-transmission': `${levelLabel}共感の過負荷。本来の感受性が「常に反応しなければ」というプレッシャーになっている`,
    'harmonic-architect': `${levelLabel}感情の封鎖。豊かな感情があるが、「感情的に見られたくない」という防衛が働いている`,
    'architect-harmonic': `${levelLabel}思考の感情依存。本来の分析力があるが、「感情で判断しなければ」という条件付けがある`,
    'architect-transmission': `${levelLabel}論理の直感への転換圧力。深い分析力があるが、「もっと自由に動けるはず」という焦りがある`,
  };

  return conflictMap[`${natural}-${adapted}`] || `${levelLabel}本来性と適応パターンのズレが生じています`;
}

/**
 * 完全な診断計算を実行する
 */
export function runDiagnosis(input: DiagnosisInput) {
  const scores = calculateSpeciesScores(input.answers);
  const normalizedScores = normalizeScores(scores);
  const primarySpecies = determinePrimarySpecies(scores);

  // 生年月日から星座IDを取得
  const date = new Date(input.birthdate);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const zodiacId = getZodiacIdFromDate(month, day);

  const drift = calculateDrift(zodiacId, primarySpecies, normalizedScores);

  return {
    zodiacId,
    primarySpecies,
    speciesScores: normalizedScores,
    drift,
  };
}

/** 月・日から星座IDを取得（zodiac.tsのgetZodiacIdの複製） */
function getZodiacIdFromDate(month: number, day: number): string {
  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 21)) return 'gemini';
  if ((month === 6 && day >= 22) || (month === 7 && day <= 22)) return 'cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 23)) return 'libra';
  if ((month === 10 && day >= 24) || (month === 11 && day <= 22)) return 'scorpio';
  if ((month === 11 && day >= 23) || (month === 12 && day <= 21)) return 'sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'aquarius';
  return 'pisces';
}
