// SOUL ATLAS - 結果生成ロジック
// 星座・種族・ズレから自然な文章として結果テキストを生成する

import type { DiagnosisResult, DiagnosisInput } from './types';
import { getZodiacByBirthdate, getZodiacById } from './zodiac';
import { getSpeciesById } from './species';
import { runDiagnosis } from './scoring';

/**
 * 診断入力から完全な結果を生成する
 */
export function generateResult(input: DiagnosisInput): DiagnosisResult {
  const { zodiacId, primarySpecies, speciesScores, drift } = runDiagnosis(input);

  const zodiac = getZodiacById(zodiacId);
  const species = getSpeciesById(primarySpecies);

  const title = generateTitle(zodiacId, primarySpecies, drift.suppressionLevel);
  const soulEssence = generateSoulEssence(zodiac);
  const earthPersonality = generateEarthPersonality(species, speciesScores);
  const driftDescription = generateDriftDescription(zodiac, species, drift);
  const averagingFilter = generateAveragingFilter(species, drift);
  const talentDescription = generateTalentDescription(zodiac, species);
  const loveTendency = generateLoveTendency(zodiac, species);
  const workTendency = generateWorkTendency(zodiac, species);
  const liberationKey = generateLiberationKey(zodiac, species, drift);
  const awakeningMessage = generateAwakeningMessage(zodiac, species, drift);

  return {
    zodiac,
    species,
    speciesScores,
    drift,
    title,
    soulEssence,
    earthPersonality,
    driftDescription,
    averagingFilter,
    talentDescription,
    loveTendency,
    workTendency,
    liberationKey,
    awakeningMessage,
  };
}

// ─────────────────────────────────────────────
// 各セクション生成関数
// ─────────────────────────────────────────────

function generateTitle(
  zodiacId: string,
  species: string,
  suppressionLevel: number
): string {
  const zodiac = getZodiacById(zodiacId);
  const speciesLabel: Record<string, string> = {
    harmonic: '共鳴する',
    transmission: '表現する',
    architect: '設計する',
  };
  const levelLabel = suppressionLevel < 30 ? '解放された' : suppressionLevel < 60 ? '揺れ動く' : '眠れる';
  return `${levelLabel}${zodiac.title} × ${speciesLabel[species]}魂`;
}

function generateSoulEssence(zodiac: ReturnType<typeof getZodiacById>): string {
  return `あなたの魂の核心は「${zodiac.theme}」こと。${zodiac.name}という宇宙人格を持つあなたは、${zodiac.strengths.slice(0, 2).join('と')}を本質的な武器として持って生まれています。${zodiac.message}`;
}

function generateEarthPersonality(
  species: ReturnType<typeof getSpeciesById>,
  scores: { harmonic: number; transmission: number; architect: number }
): string {
  const primary = species.name;
  const score = scores[species.id];
  const intensity = score > 60 ? '非常に強く' : score > 40 ? '中程度に' : 'やや';
  return `地球での生存戦略として、あなたは${primary}の適応パターンを${intensity}身につけています。${species.adaptationPattern}その結果、${species.traits.slice(0, 2).join('、')}という傾向が現れています。`;
}

function generateDriftDescription(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>,
  drift: { suppressionLevel: number; driftType: string; mainConflict: string }
): string {
  if (zodiac.naturalSpecies === species.id) {
    return `あなたの魂の性質（${zodiac.name}）と地球での適応パターン（${species.name}）は、大きな方向性としては一致しています。これは本来性を比較的保ちながら社会適応できているサインです。ただし、${drift.mainConflict}。`;
  }
  return `本来の魂（${zodiac.title}）が持つ「${zodiac.naturalSpecies === 'transmission' ? '表現・創造' : zodiac.naturalSpecies === 'harmonic' ? '共感・調和' : '論理・構造'}」への渇望と、地球で学習した「${species.subtitle}」という適応パターンの間に、ズレが生じています。このズレの名前は「${drift.driftType}」。${drift.mainConflict}。`;
}

function generateAveragingFilter(
  species: ReturnType<typeof getSpeciesById>,
  drift: { suppressionLevel: number }
): string {
  const level = drift.suppressionLevel;
  if (level < 30) {
    return `あなたにかかっている平均化フィルターは比較的薄いです。社会から受け取った「こうあるべき」というメッセージに染まりすぎず、本来性を保てています。ただし、${species.shadow[0]}という影の部分には注意が必要です。`;
  }
  if (level < 60) {
    return `中程度の平均化フィルターがかかっています。特に「${species.shadow[0]}」と「${species.shadow[1]}」というパターンが、本来の自分を小さく見せている可能性があります。これはダメなのではなく、社会に適応するための知恵として学習されたものです。`;
  }
  return `強い平均化フィルターがかかっています。${species.shadow.join('、')}——これらは本来の才能が「安全に生きるため」に変形したものです。あなたがダメなのではありません。ただ、本来の自分を隠すことが癖になってしまっているだけです。`;
}

function generateTalentDescription(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>
): string {
  const zodiacTalent = zodiac.talents[0];
  const speciesStrength = species.strengths[0];
  return `あなたの才能の核は「${zodiacTalent}」です。そこに${species.name}の特性「${speciesStrength}」が組み合わさることで、独自の力が生まれます。この組み合わせを意識的に使うとき、あなたは誰にも真似できない貢献ができます。`;
}

function generateLoveTendency(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>
): string {
  return `恋愛においては、${zodiac.love} ${species.id === 'harmonic' ? '相手の感情を優先しすぎて、自分の本音を後回しにするパターンに注意しましょう。' : species.id === 'transmission' ? '感情よりアイデアや刺激を優先しがちで、相手との深い感情的な繋がりを後回しにすることがあります。' : '感情表現より問題解決モードになりやすく、相手が「分かってほしい」だけのときに解決策を出してしまうことも。'}`;
}

function generateWorkTendency(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>
): string {
  return `仕事においては、${zodiac.work} ${species.id === 'harmonic' ? '「場の空気を壊したくない」という思いが、あなたの本来の才能の発揮を遅らせることがあります。' : species.id === 'transmission' ? '「新しいことへの熱」が継続性の課題になることがありますが、アイデアを形にする協力者を得ることで解消できます。' : '「完璧な答え」を求めすぎて行動が遅れることがあります。70点で動き出すことが突破口になります。'}`;
}

function generateLiberationKey(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>,
  drift: { suppressionLevel: number; driftType: string }
): string {
  const keys: Record<string, string> = {
    'transmission-harmonic': `「嫌われてもいい」と一度だけ自分に許可を出す。あなたの本来の表現衝動を、小さな場で一度だけ解放してみること。`,
    'transmission-architect': `「証明できなくても動く」を練習する。直感に従った小さな実験を週1回やること。`,
    'harmonic-transmission': `「自分のためだけに何かを作る」時間を週1時間確保する。誰かのためではなく、純粋に自分の内側から出るものを表現すること。`,
    'harmonic-architect': `「感情を声に出す」練習をすること。「今、私は〇〇を感じている」と1日1回だけ言ってみる。`,
    'architect-harmonic': `「解決しなくていい」会話を練習する。ただ聞くだけ、ただ感じるだけの時間を作ること。`,
    'architect-transmission': `「非論理的な直感」を1週間だけ信じてみる実験をすること。`,
  };

  const key = `${zodiac.naturalSpecies}-${species.id}`;
  const specificKey = keys[key];

  if (zodiac.naturalSpecies === species.id) {
    return `本来性と適応がほぼ一致しているあなたの解放キーは「深化」です。すでに持っている強みをさらに深める。${zodiac.talents[1] || zodiac.talents[0]}を、もう一段階意識的に磨くことが、次のステージを開きます。`;
  }

  return specificKey || `「${drift.driftType}」というズレを意識し、毎日5分だけ「本来の自分ならどうしたい？」と問いかける習慣をつくること。答えが出なくてもいい。問い続けることが解放の始まりです。`;
}

function generateAwakeningMessage(
  zodiac: ReturnType<typeof getZodiacById>,
  species: ReturnType<typeof getSpeciesById>,
  drift: { suppressionLevel: number }
): string {
  const level = drift.suppressionLevel;
  const intensity = level < 30 ? '軽やかに' : level < 60 ? 'ゆっくりと' : '勇気を持って';

  return `あなたは「${zodiac.title}」という魂を持って、この星に生まれました。${species.name}として社会に適応してきた旅も、すべて意味があります。あなたがダメなのではない。本来の輝きと、社会への適応の間でズレが生まれていただけ。今日から${intensity}、本来の自分を取り戻してください。${zodiac.symbol} あなたの魂は、すでに完璧です。`;
}
