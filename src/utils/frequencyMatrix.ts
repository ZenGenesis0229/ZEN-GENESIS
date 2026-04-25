import type {
  EmotionVector,
  FrequencyMatrix,
  BrainwaveState,
  BaseTuning,
} from '../types/sonus';

interface BrainwaveRange {
  min: number;
  max: number;
  center: number;
}

const BRAINWAVE_RANGES: Record<BrainwaveState, BrainwaveRange> = {
  delta: { min: 0.5, max: 4.0, center: 2.0 },
  theta: { min: 4.0, max: 8.0, center: 6.0 },
  alpha: { min: 8.0, max: 13.0, center: 10.5 },
  beta: { min: 13.0, max: 30.0, center: 20.0 },
  gamma: { min: 30.0, max: 80.0, center: 40.0 },
};

const NOTE_FREQUENCIES: Record<string, number> = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, G2: 98.0, A2: 110.0, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
};

function selectBrainwaveTarget(emotion: EmotionVector): BrainwaveState {
  if (emotion.arousal < 0.2 && emotion.tension < 0.3) return 'delta';
  if (emotion.depth > 0.7 && emotion.arousal < 0.4) return 'theta';
  if (emotion.valence > 0.3 && emotion.arousal < 0.6) return 'alpha';
  if (emotion.arousal > 0.6 || emotion.dominance > 0.7) return 'beta';
  if (emotion.label === 'awe' && emotion.depth > 0.8) return 'gamma';
  return 'alpha';
}

function selectBaseTuning(emotion: EmotionVector): BaseTuning {
  if (
    emotion.label === 'love' ||
    emotion.label === 'devotion' ||
    emotion.label === 'hope'
  ) {
    return 528;
  }
  if (emotion.arousal > 0.6) {
    return 440;
  }
  return 432;
}

function buildResonanceNote(primaryHz: number, tuning: BaseTuning): string {
  const tuningRatio = tuning / 440;
  const adjustedFreq = primaryHz / tuningRatio;

  let closestNote = 'A3';
  let minDiff = Infinity;
  for (const [note, freq] of Object.entries(NOTE_FREQUENCIES)) {
    const diff = Math.abs(freq - adjustedFreq);
    if (diff < minDiff) {
      minDiff = diff;
      closestNote = note;
    }
  }
  return closestNote;
}

export function buildFrequencyMatrix(emotion: EmotionVector): FrequencyMatrix {
  const brainwaveTarget = selectBrainwaveTarget(emotion);
  const tuning = selectBaseTuning(emotion);
  const range = BRAINWAVE_RANGES[brainwaveTarget];

  // Primary carrier in sub-bass range: 40Hz + depth influence
  const primaryCarrier = Math.round(40 + emotion.depth * 60 + emotion.arousal * 20);

  // Binaural delta derived from brainwave center + minor tension adjustment
  const binauralDelta = parseFloat(
    (range.center + (emotion.tension - 0.5) * 0.5).toFixed(2)
  );

  const secondaryCarrier = primaryCarrier + binauralDelta;
  const resonanceNote = buildResonanceNote(primaryCarrier * 2, tuning);

  return {
    primary: primaryCarrier,
    secondary: parseFloat(secondaryCarrier.toFixed(2)),
    binauralDelta,
    brainwaveTarget,
    tuning,
    resonanceNote,
  };
}
