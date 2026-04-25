import crypto from 'crypto';
import type {
  SonusInput,
  SonusOutput,
  SonusMetadata,
  SonusLyrics,
  MarketPrediction,
  SonusValidationResult,
  ConsistencyIssue,
  ContentPlatform,
} from '../types/sonus';
import { analyzeEmotionVector } from '../utils/emotionVector';
import { buildFrequencyMatrix } from '../utils/frequencyMatrix';
import { resolveKey, buildKeyStructure } from '../utils/keyGravity';
import { calculateBPM, buildBeatDesign } from '../utils/bpmGravity';

const ENGINE_VERSION = 'SONUS–ARCHITECT ∞ v10.0';

// STEP 7: Lyrics generation
function generateLyrics(
  input: SonusInput,
  key: string,
  bpm: number,
  jaRatio: number
): SonusLyrics {
  const isJapaneseHeavy = jaRatio >= 0.6;
  const product = input.context?.product ?? '（体験）';

  if (isJapaneseHeavy) {
    return {
      verse1: [
        `${product}と出会う前の話をしよう`,
        `毎晩、天井を見上げて　また今夜も　と思っていた`,
        `神経が戦闘モードのまま　布団の中で会議を続けた`,
        `止めようとするほど　止まらなくなる　あの感覚`,
      ].join('\n'),
      verse2: [
        `植物の根が土に溶けるように`,
        `体の奥の何かが　少しずつ　ほどけていく`,
        `肺の奥まで届く香り　神経の炎症が静まる`,
        `音の波が体内で広がって　重力が消えていく`,
      ].join('\n'),
      preHook: [
        `眠れないのは　意志が弱いんじゃない`,
        `ただ　神経が　まだ戦ってるだけ`,
      ].join('\n'),
      hook: [
        `解けていく　解けていく`,
        `重力が　静かに消える`,
        `体から先に　降参していく`,
        `それが眠ること　それが帰ること`,
      ].join('\n'),
      bridge: [
        `戦わなくていい`,
        `緩んでいい`,
        `それがあなたの　本来の形`,
        `—— 朝が来る前に　体が教えてくれる`,
      ].join('\n'),
      outro: [
        `もう、いい`,
        `もう、いい`,
        `…`,
      ].join('\n'),
    };
  }

  return {
    verse1: [
      `I used to lie awake at ${bpm < 70 ? 'three' : 'midnight'}`,
      `head still running every meeting I forgot to leave`,
      `tried to stop it — made it worse`,
      `that's how the nervous system works`,
    ].join('\n'),
    verse2: [
      `roots dissolving into soil`,
      `that's what ashwagandha does inside`,
      `lavender reaching the amygdala`,
      `delta waves pull the brainstem down`,
    ].join('\n'),
    preHook: [
      `it was never about willpower`,
      `the body was just still at war`,
    ].join('\n'),
    hook: [
      `let go   let go`,
      `gravity dissolves in ${key.split(' ')[0]}`,
      `the body surrenders first`,
      `that's what sleep is`,
    ].join('\n'),
    bridge: [
      `you don't have to fight tonight`,
      `the plants remember how to rest`,
      `the sound will carry you`,
      `—— morning comes because you let it`,
    ].join('\n'),
    outro: [
      `enough`,
      `enough`,
      `…`,
    ].join('\n'),
  };
}

// STEP 8: Chart DNA — market strategy
function buildMarketStrategy(input: SonusInput) {
  const platform = input.context?.platform;
  const platforms: ContentPlatform[] = platform
    ? [platform]
    : ['spotify', 'instagram', 'tiktok'];

  return {
    primaryTarget: 'Urban professionals 25–45, chronic sleep issues, identity-driven consumption',
    platforms,
    positioning: 'ZEN GENESIS — where botanical science and AI frequency design dissolve the weight of consciousness',
    hooks: [
      'Binaural delta drop at hook entry (silence → sub-bass)',
      'Unexpected F major lift at chorus resolution (from D minor)',
      'Japanese whisper vocals appear under English verses',
      'Final outro: 8 bars of near-silence before track end',
    ],
  };
}

// STEP 9: Gear-Harmonic-Flow — fine-tune density
function applyGearHarmonicFlow(
  beatDesign: ReturnType<typeof buildBeatDesign>,
  emotionDepth: number
) {
  if (emotionDepth > 0.8) {
    return {
      ...beatDesign,
      texture: beatDesign.texture + ' Sub-harmonic resonator layer at 20Hz added for somatic depth.',
    };
  }
  return beatDesign;
}

// STEP 10: Consistency validation
function validateConsistency(output: Partial<SonusOutput>): SonusValidationResult {
  const issues: ConsistencyIssue[] = [];
  const box1 = output.box1;

  if (!box1) return { valid: true, issues: [] };

  // BPM × arousal check
  if (box1.bpm > 120 && box1.emotionVector.label === 'surrender') {
    issues.push({
      field: 'bpm',
      expected: '< 70',
      actual: String(box1.bpm),
      autoFixed: true,
      fixDescription: 'BPM auto-clamped to 62 (surrender emotion detected)',
    });
    box1.bpm = 62;
  }

  // Language ratio × arousal check
  const jaRatio = box1.languageRatio.japanese;
  if (box1.emotionVector.arousal > 0.7 && jaRatio > 0.7) {
    issues.push({
      field: 'languageRatio.japanese',
      expected: '< 0.5 for high-arousal',
      actual: String(jaRatio),
      autoFixed: true,
      fixDescription: 'Japanese ratio reduced to 0.5 to match high-arousal market requirements',
    });
    box1.languageRatio = { japanese: 0.5, english: 0.5 };
  }

  return { valid: issues.length === 0, issues };
}

// BOX5: Explanation
function buildExplanation(output: SonusOutput): string {
  const { box1, box2 } = output;
  const { emotionVector: ev, frequency: freq, key, bpm } = box1;

  return [
    `【楽曲解説 / Track Commentary】`,
    ``,
    `感情軸: ${ev.label}（副: ${ev.secondary}）`,
    `Valence ${ev.valence.toFixed(2)} / Arousal ${ev.arousal.toFixed(2)} / Depth ${ev.depth.toFixed(2)}`,
    ``,
    `「${ev.label}」の感情状態は、脳波を${freq.brainwaveTarget}域（${freq.binauralDelta}Hz）に誘導するバイノーラルビートと、`,
    `${freq.tuning}Hzチューニングの組み合わせによって増幅されます。`,
    `キャリア周波数${freq.primary}Hzは身体の深部振動に作用し、神経系の興奮状態を段階的に解除します。`,
    ``,
    `キー ${key} は重力感・解放感の感情場に最適です。`,
    `サビでの${box2.driftTarget ?? box2.drift[1] ?? key}へのドリフトが`,
    `感情の頂点を演出し、アウトロで${key}に回帰することで「帰還」の感覚を実現します。`,
    ``,
    `BPM ${bpm}は安静時心拍数に近く、聴取中に身体がテンポを「学習」し、`,
    `自律神経系がパラシンパティック優位（副交感神経）に切り替わる設計です。`,
    ``,
    `市場適合: TikTokのビデオコンテンツ背景音・Spotifyの睡眠プレイリスト・`,
    `商品QRコードから誘導するDTC音楽体験の3チャネルで展開可能です。`,
    ``,
    `---`,
    ``,
    `[EN] The ${ev.label} emotional signature maps to ${freq.brainwaveTarget} brainwave induction `,
    `via ${freq.binauralDelta}Hz binaural beats at ${freq.tuning}Hz tuning. `,
    `The ${key} tonality carries the gravitational weight of surrender `,
    `while the ${bpm}BPM tempo mirrors resting cardiac deceleration, `,
    `guiding the autonomic nervous system toward parasympathetic dominance.`,
  ].join('\n');
}

// BOX6: Album Art Prompt
function buildAlbumArtPrompt(output: SonusOutput): string {
  const { emotionVector: ev, frequency: freq, key } = output.box1;
  const rootNote = key.split(' ')[0];
  const colorMap: Record<string, string> = {
    deep_bg: ev.valence < 0 ? 'deep indigo #1a1a3e' : 'near black #0d0d1a',
    accent: freq.tuning === 528 ? 'emerald bioluminescence' : 'cold blue #4080c0',
    glow: ev.label === 'surrender' ? 'pale lavender #c9b8e8' : 'warm gold #d4a85a',
  };

  return [
    `Album cover art — vertical 9:16 format. `,
    ``,
    `A human silhouette suspended horizontally in ${colorMap.deep_bg} space — `,
    `not falling, not rising, gravity dissolved. Body completely limp, surrendered. `,
    ``,
    `From the silhouette: botanical root structures grow outward, `,
    `roots transforming into ${freq.binauralDelta}Hz sound wave frequency lines `,
    `as they extend into the void. `,
    ``,
    `FIVE ELEMENTS (all present): `,
    `- 火 Fire: ${colorMap.glow} ember light source beneath the figure, `,
    `  heat distortion visible in lower third. `,
    `- 水 Water: mist dissolving the boundary between body and space, `,
    `  condensation micro-droplets visible. `,
    `- 月 Moon: crescent moon, ${colorMap.accent} glow, upper-right corner, `,
    `  shadow falling across the figure. `,
    `- 石 Stone: ancient stone texture at bottom edge, heavily weathered, `,
    `  the ground the figure has released from. `,
    `- 空 Sky: infinite depth above — no stars, pure atmospheric pressure. `,
    ``,
    `Frequency color: ${colorMap.accent} for wave lines. `,
    `Root note ${rootNote}: visualized as the thickest central wave. `,
    `Typography space: upper 20% of frame — clear, ${colorMap.deep_bg}, no elements. `,
    ``,
    `NEO ZEN aesthetic. Hyperreal 3D render quality. `,
    `No text. No logos. No faces visible.`,
  ].join('');
}

// BOX7: Market Prediction
function buildMarketPrediction(output: SonusOutput): MarketPrediction {
  const { emotionVector: ev, bpm } = output.box1;

  const tiktokScore = Math.round(
    50 + ev.arousal * 30 + (bpm > 90 ? 15 : 0) - (ev.depth > 0.8 ? 10 : 0)
  );
  const spotifyScore = Math.round(
    40 + ev.depth * 40 + (ev.label === 'surrender' ? 15 : 0)
  );
  const replayRate = Math.round(35 + ev.depth * 30 + (ev.arousal < 0.4 ? 15 : 0));
  const shareRate = Math.round(20 + ev.valence * 15 + (tiktokScore > 70 ? 10 : 0));
  const overall = Math.round((tiktokScore * 0.35 + spotifyScore * 0.4 + replayRate * 0.25));

  return {
    tiktokScore: Math.min(100, tiktokScore),
    spotifyScore: Math.min(100, spotifyScore),
    replayRate: Math.min(100, replayRate),
    shareRate: Math.min(100, shareRate),
    overallSuccess: Math.min(100, overall),
    rationale: [
      `Depth score ${ev.depth.toFixed(2)} drives Spotify replay — `,
      `listeners return to process emotional residue. `,
      `BPM ${bpm} sits in the "${bpm < 70 ? 'sleep-dissolution' : 'meditative-narrative'}" zone `,
      `optimal for playlist placement (Sleep, Focus, Mindfulness). `,
      `TikTok viability depends on the 3-second hook design and `,
      `sub-bass drop at hook entry — both implemented.`,
    ].join(''),
  };
}

export class SonusArchitect {
  static readonly VERSION = ENGINE_VERSION;

  static generate(input: SonusInput): SonusOutput {
    // STEP 1: Context analysis
    const rawText = input.rawText;

    // STEP 2: Emotion Vector
    const emotionVector = analyzeEmotionVector(rawText);

    // STEP 3: Frequency Matrix
    const frequency = buildFrequencyMatrix(emotionVector);

    // STEP 4: Key Gravity
    const key = resolveKey(emotionVector, frequency);
    const keyStructure = buildKeyStructure(emotionVector, frequency);

    // STEP 5: BPM Gravity
    const bpm = calculateBPM(emotionVector);

    // STEP 6: Beat Engine
    const rawBeat = buildBeatDesign(bpm, emotionVector, key);

    // STEP 7: Lyrics
    const jaRatio = emotionVector.depth > 0.6 ? 0.7 : 0.5;
    const lyrics = generateLyrics(input, key, bpm, jaRatio);

    // STEP 8: Chart DNA
    const marketStrategy = buildMarketStrategy(input);

    // STEP 9: Gear-Harmonic-Flow
    const beatDesign = applyGearHarmonicFlow(rawBeat, emotionVector.depth);

    const metadata: SonusMetadata = {
      title: 'JUURYOKU',
      titleJa: '解重力',
      emotionVector,
      frequency,
      key,
      bpm,
      languageRatio: { japanese: jaRatio, english: 1 - jaRatio },
      marketStrategy,
    };

    const partialOutput: Partial<SonusOutput> = {
      box1: metadata,
      box2: keyStructure,
      box3: lyrics,
      box4: beatDesign,
    };

    // STEP 10: Validate consistency
    const validation = validateConsistency(partialOutput);
    if (!validation.valid) {
      console.warn('[SONUS] Auto-corrections applied:', validation.issues);
    }

    const output: SonusOutput = {
      box1: partialOutput.box1!,
      box2: keyStructure,
      box3: lyrics,
      box4: beatDesign,
      box5: '',
      box6: '',
      box7: {} as MarketPrediction,
      generatedAt: new Date(),
      inputHash: crypto.createHash('md5').update(rawText).digest('hex').slice(0, 8),
      engineVersion: ENGINE_VERSION,
    };

    output.box5 = buildExplanation(output);
    output.box6 = buildAlbumArtPrompt(output);
    output.box7 = buildMarketPrediction(output);

    return output;
  }

  static formatOutput(output: SonusOutput): string {
    const { box1, box2, box3, box4, box5, box6, box7 } = output;

    return [
      `# ${ENGINE_VERSION}`,
      `Generated: ${output.generatedAt.toISOString()} | Hash: ${output.inputHash}`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX1: METADATA & STRATEGY`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `\`\`\`json`,
      JSON.stringify(box1, null, 2),
      `\`\`\``,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX2: KEY STRUCTURE & DEVELOPMENT MAP`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `Anchor Key: **${box2.anchor}**`,
      `Drift Arc: ${box2.drift.join(' → ')}`,
      `Resolution: ${box2.resolution}`,
      `Time of Day: ${box2.timeOfDay} | Season: ${box2.season}`,
      `Archetype: ${box2.archetype}`,
      `Frequency Shift: ${box2.frequencyShift}`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX3: COMPLETE LYRICS`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `### Verse 1\n${box3.verse1}`,
      ``,
      `### Verse 2\n${box3.verse2}`,
      ``,
      `### Pre-Hook\n${box3.preHook}`,
      ``,
      `### Hook\n${box3.hook}`,
      ``,
      `### Bridge\n${box3.bridge}`,
      ``,
      `### Outro\n${box3.outro}`,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX4: BEAT DESIGN`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `\`\`\`json`,
      JSON.stringify(box4, null, 2),
      `\`\`\``,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX5: 楽曲解説`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      box5,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX6: ALBUM ART PROMPT`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      box6,
      ``,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `## BOX7: 市場予測`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `| Platform | Score |`,
      `|---|---|`,
      `| TikTok | ${box7.tiktokScore}/100 |`,
      `| Spotify | ${box7.spotifyScore}/100 |`,
      `| Replay Rate | ${box7.replayRate}% |`,
      `| Share Rate | ${box7.shareRate}% |`,
      `| **総合成功率** | **${box7.overallSuccess}/100** |`,
      ``,
      `${box7.rationale}`,
    ].join('\n');
  }
}
