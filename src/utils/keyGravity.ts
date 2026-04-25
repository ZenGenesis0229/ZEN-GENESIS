import type { EmotionVector, FrequencyMatrix, KeyStructure, TimeOfDay, Season } from '../types/sonus';

interface KeyGravityEntry {
  anchor: string;
  character: string;
  relatives: string[];
  driftTarget: string;
}

const KEY_GRAVITY_TABLE: Record<string, KeyGravityEntry> = {
  surrender: {
    anchor: 'D minor',
    character: 'dissolution, surrender to gravity',
    relatives: ['F major', 'A minor'],
    driftTarget: 'F major',
  },
  longing: {
    anchor: 'F# minor',
    character: 'yearning, beautiful distance',
    relatives: ['A major', 'B minor'],
    driftTarget: 'A major',
  },
  grief: {
    anchor: 'A minor',
    character: 'depth of feeling, ancient sorrow',
    relatives: ['C major', 'E minor'],
    driftTarget: 'C major',
  },
  rage: {
    anchor: 'C minor',
    character: 'compressed power, raw force',
    relatives: ['Eb major', 'G minor'],
    driftTarget: 'Eb major',
  },
  fear: {
    anchor: 'D# minor',
    character: 'instability, unresolved tension',
    relatives: ['F# major', 'B minor'],
    driftTarget: 'F# major',
  },
  awe: {
    anchor: 'E major',
    character: 'sacred expansion, transcendence',
    relatives: ['C# minor', 'B major'],
    driftTarget: 'B major',
  },
  love: {
    anchor: 'G major',
    character: 'warmth, generosity, openness',
    relatives: ['E minor', 'A major'],
    driftTarget: 'A major',
  },
  joy: {
    anchor: 'C major',
    character: 'pure light, forward momentum',
    relatives: ['A minor', 'G major'],
    driftTarget: 'G major',
  },
  peace: {
    anchor: 'F major',
    character: 'still water, resolved clarity',
    relatives: ['D minor', 'C major'],
    driftTarget: 'C major',
  },
  power: {
    anchor: 'A major',
    character: 'grounded authority, forward will',
    relatives: ['F# minor', 'E major'],
    driftTarget: 'E major',
  },
  melancholy: {
    anchor: 'C# minor',
    character: 'bittersweet distance, twilight',
    relatives: ['E major', 'G# minor'],
    driftTarget: 'E major',
  },
  hope: {
    anchor: 'F major',
    character: 'light returning, patient warmth',
    relatives: ['D minor', 'Bb major'],
    driftTarget: 'Bb major',
  },
  defiance: {
    anchor: 'D major',
    character: 'resolute clarity, earned authority',
    relatives: ['B minor', 'A major'],
    driftTarget: 'A major',
  },
  devotion: {
    anchor: 'E major',
    character: 'sacred commitment, luminous depth',
    relatives: ['C# minor', 'B major'],
    driftTarget: 'B major',
  },
  emptiness: {
    anchor: 'A minor',
    character: 'vast space, stripped signal',
    relatives: ['C major', 'D minor'],
    driftTarget: 'D minor',
  },
};

const ARCHETYPE_MAP: Record<string, string> = {
  surrender: 'The Sleeper — one who releases the need to control',
  longing: 'The Wanderer — searching across distances',
  grief: 'The Mourner — holding space for what is lost',
  rage: 'The Destroyer — clearing space for the new',
  fear: 'The Shadow — navigating the unseen',
  awe: 'The Mystic — dissolved into the vast',
  love: 'The Lover — giving without loss',
  joy: 'The Child — presence without weight',
  peace: 'The Elder — still because complete',
  power: 'The Sovereign — author of the present moment',
  melancholy: 'The Poet — finding beauty inside darkness',
  hope: 'The Pilgrim — moving toward the unproven light',
  defiance: 'The Warrior — choosing to stand despite the cost',
  devotion: 'The Priest — service as the highest form of self',
  emptiness: 'The Void — before the next form arrives',
};

function selectTimeOfDay(emotion: EmotionVector): TimeOfDay {
  if (emotion.arousal < 0.2 && emotion.valence < 0) return 'deep-night';
  if (emotion.arousal < 0.3) return 'night';
  if (emotion.valence > 0.5 && emotion.arousal < 0.5) return 'dawn';
  if (emotion.arousal > 0.6) return 'afternoon';
  return 'evening';
}

function selectSeason(emotion: EmotionVector): Season {
  if (emotion.valence > 0.5 && emotion.arousal > 0.4) return 'spring';
  if (emotion.arousal > 0.7) return 'summer';
  if (emotion.valence < -0.3 || emotion.depth > 0.8) return 'autumn';
  return 'winter';
}

function buildFrequencyShiftDescription(
  emotion: EmotionVector,
  entry: KeyGravityEntry,
  freq: FrequencyMatrix
): string {
  const intensity = emotion.depth > 0.7 ? 'deep' : 'moderate';
  return (
    `Opens on ${entry.anchor} at ${freq.primary}Hz carrier. ` +
    `${intensity.charAt(0).toUpperCase() + intensity.slice(1)} emotional arc drifts toward ` +
    `${entry.driftTarget} at chorus, resolving to ${entry.anchor} in outro. ` +
    `Binaural delta of ${freq.binauralDelta}Hz targets ${freq.brainwaveTarget} state.`
  );
}

export function resolveKey(emotion: EmotionVector, freq: FrequencyMatrix): string {
  return KEY_GRAVITY_TABLE[emotion.label]?.anchor ?? 'D minor';
}

export function buildKeyStructure(emotion: EmotionVector, freq: FrequencyMatrix): KeyStructure {
  const entry = KEY_GRAVITY_TABLE[emotion.label] ?? KEY_GRAVITY_TABLE['melancholy'];
  const intensity = emotion.depth;

  let drift: string[];
  if (intensity < 0.3) {
    drift = [entry.anchor];
  } else if (intensity < 0.7) {
    drift = [entry.anchor, entry.driftTarget, entry.anchor];
  } else {
    drift = [entry.anchor, ...entry.relatives, entry.driftTarget, entry.anchor];
  }

  return {
    anchor: entry.anchor,
    drift,
    resolution: entry.anchor,
    timeOfDay: selectTimeOfDay(emotion),
    season: selectSeason(emotion),
    archetype: ARCHETYPE_MAP[emotion.label] ?? ARCHETYPE_MAP['melancholy'],
    frequencyShift: buildFrequencyShiftDescription(emotion, entry, freq),
  };
}
