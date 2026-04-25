import type { EmotionVector, BeatDesign, BeatDensity } from '../types/sonus';

interface BpmRange {
  min: number;
  max: number;
  label: string;
}

const EMOTION_BPM_RANGES: Record<string, BpmRange> = {
  surrender: { min: 42, max: 62, label: 'sleep-dissolution' },
  emptiness: { min: 40, max: 58, label: 'sleep-dissolution' },
  grief: { min: 55, max: 75, label: 'meditative' },
  peace: { min: 58, max: 72, label: 'meditative' },
  longing: { min: 68, max: 88, label: 'emotional-narrative' },
  melancholy: { min: 70, max: 90, label: 'emotional-narrative' },
  devotion: { min: 72, max: 92, label: 'emotional-narrative' },
  love: { min: 80, max: 100, label: 'narrative' },
  hope: { min: 85, max: 105, label: 'narrative' },
  awe: { min: 88, max: 108, label: 'narrative' },
  fear: { min: 90, max: 115, label: 'narrative-tense' },
  power: { min: 100, max: 120, label: 'anthemic' },
  defiance: { min: 108, max: 128, label: 'anthemic' },
  joy: { min: 110, max: 135, label: 'anthemic-high' },
  rage: { min: 130, max: 160, label: 'high-energy' },
};

function calculateRawBpm(emotion: EmotionVector): number {
  return 50 + emotion.arousal * 100 + emotion.dominance * 20 - emotion.tension * 10;
}

function clampToBpmRange(rawBpm: number, emotion: EmotionVector): number {
  const range = EMOTION_BPM_RANGES[emotion.label] ?? { min: 80, max: 110 };
  return Math.round(Math.max(range.min, Math.min(range.max, rawBpm)));
}

function selectBeatDensity(emotion: EmotionVector): BeatDensity {
  if (emotion.depth > 0.8 && emotion.tension < 0.3) return 'ultra-sparse';
  if (emotion.depth > 0.6) return 'sparse';
  if (emotion.arousal > 0.9) return 'ultra-dense';
  if (emotion.arousal > 0.7) return 'dense';
  return 'moderate';
}

function build808Description(bpm: number, key: string): string {
  const noteMatch = key.match(/^[A-G]#?/);
  const rootNote = noteMatch ? noteMatch[0] : 'D';
  return (
    `Sub-bass sine wave locked to ${rootNote}1 (${bpm}bpm grid). ` +
    `Single sustained note per bar, fade-in 200ms, release follows vocal phrase end. ` +
    `Volume envelope: attack 0ms, decay 500ms, sustain -12dB, release 800ms.`
  );
}

function buildHihatPattern(density: BeatDensity, bpm: number): string {
  const patterns: Record<BeatDensity, string> = {
    'ultra-sparse': `No hi-hat. Replaced by breath noise at -30dB, irregular placement every 2–4 bars.`,
    sparse: `Closed hi-hat on beat 3 only. Velocity 40/127. ${bpm < 70 ? 'Half-time feel.' : ''}`,
    moderate: `Closed hi-hat 8th notes, velocity variation 60–90/127. Open hat on beat 4 every 2 bars.`,
    dense: `16th hi-hat pattern with ghost notes. Velocity 70–110/127. Triplet variation at bar 4.`,
    'ultra-dense': `32nd hi-hat roll with velocity swell. Open hat accent every 1.5 beats.`,
  };
  return patterns[density];
}

function buildSilenceDesign(density: BeatDensity, emotion: EmotionVector): string {
  const silenceWeight = 1 - emotion.arousal;
  const barUnit = silenceWeight > 0.7 ? '2.0 bars' : silenceWeight > 0.4 ? '1.0 bar' : '0.5 bar';
  return (
    `Silence treated as compositional element. ` +
    `Pre-hook silence: ${barUnit} of complete silence before hook entry. ` +
    `Inter-section gaps: ${density === 'ultra-sparse' ? '4–8 beats' : '1–2 beats'} of silence. ` +
    `Total silence ratio: ${Math.round(silenceWeight * 30 + 10)}% of track duration.`
  );
}

function buildVocalGear(emotion: EmotionVector): string {
  const gear = emotion.arousal;
  if (gear < 0.2) return 'Vocal Gear 0.1: whisper only, no pitch definition, -24dB reverb tail 6s, mono.';
  if (gear < 0.4) return 'Vocal Gear 0.3: intimate close-mic, slight breath noise, reverb 3s, near-mono.';
  if (gear < 0.6) return 'Vocal Gear 0.5: full voice, slight air, reverb 2s, wide stereo spread.';
  if (gear < 0.8) return 'Vocal Gear 0.7: full voice + doubling -6dB, reverb 1.5s, harmonies optional.';
  return 'Vocal Gear 0.9: power stack, harmonic 3-part, reverb 1s, hard center + wide harmonies.';
}

function buildGrooveDescription(bpm: number, density: BeatDensity): string {
  const swingFeel = bpm < 85 ? 'slight swing 52% (triplet feel)' : 'straight 50%';
  const pushPull = density === 'sparse' || density === 'ultra-sparse' ? 'micro-rubato allowed' : 'locked to grid';
  return `${swingFeel}, ${pushPull}. Tempo: ${bpm}BPM. No quantize on organic elements (room to breathe).`;
}

export function calculateBPM(emotion: EmotionVector): number {
  const raw = calculateRawBpm(emotion);
  return clampToBpmRange(raw, emotion);
}

export function buildBeatDesign(
  bpm: number,
  emotion: EmotionVector,
  key: string
): BeatDesign {
  const density = selectBeatDensity(emotion);

  return {
    bpm,
    density,
    anchor808: build808Description(bpm, key),
    kick: `Kick drum: ${bpm < 80 ? 'absent or on beat 1 only' : 'beats 1 and 3'}, sub-heavy, punchy attack, -6dB headroom.`,
    hihat: buildHihatPattern(density, bpm),
    snare: `Snare: ${bpm < 80 ? 'absent' : 'beat 2 and 4'}, organic room mic, reverb 0.8s, velocity 75/127.`,
    texture: `Texture layer: granular processed ${emotion.label === 'surrender' || emotion.label === 'peace' ? 'rain/forest field recording' : 'organic instrument samples'} at -20dB. Stereo width 80%. No rhythmic pattern.`,
    silence: buildSilenceDesign(density, emotion),
    vocalGear: buildVocalGear(emotion),
    groove: buildGrooveDescription(bpm, density),
  };
}
