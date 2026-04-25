import type { EmotionVector } from '../types/sonus';
import type { ImageContent, ImagePrompt } from '../types/content';

interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  light: string;
}

const EMOTION_PALETTES: Partial<Record<string, ColorPalette>> = {
  surrender: {
    primary: '#1a1a3e',
    secondary: '#c9b8e8',
    accent: '#d4a85a',
    background: '#0d0d1a',
    light: '#f0f0fa',
  },
  peace: {
    primary: '#0d1b2a',
    secondary: '#8fad88',
    accent: '#c8d4e3',
    background: '#080f18',
    light: '#e8f0f8',
  },
  longing: {
    primary: '#2d1b4e',
    secondary: '#c4a4a4',
    accent: '#d4a85a',
    background: '#150d26',
    light: '#f0e8f8',
  },
  love: {
    primary: '#3d1a1a',
    secondary: '#e8c4b8',
    accent: '#d4a85a',
    background: '#1a0a0a',
    light: '#fff0ec',
  },
  awe: {
    primary: '#0a0a15',
    secondary: '#00c8a0',
    accent: '#fffff0',
    background: '#050508',
    light: '#f0fff8',
  },
  hope: {
    primary: '#0f2318',
    secondary: '#e8d4a0',
    accent: '#a8d4c0',
    background: '#080f0c',
    light: '#f8f4e8',
  },
};

function getPalette(label: string): ColorPalette {
  return (
    EMOTION_PALETTES[label] ?? {
      primary: '#1a1a3e',
      secondary: '#c9b8e8',
      accent: '#d4a85a',
      background: '#0d0d1a',
      light: '#f0f0fa',
    }
  );
}

function buildProductPrompt(emotion: EmotionVector, palette: ColorPalette): ImagePrompt {
  return {
    id: 'product-main',
    purpose: 'product',
    midjourneyPrompt: [
      `A single minimal supplement capsule floating in mid-air,`,
      `surrounded by dried lavender stems and ashwagandha roots,`,
      `suspended in ${palette.primary} deep space.`,
      `Translucent capsule shell revealing botanical particles inside.`,
      `Mist trails dissolve into black.`,
      `Sacred geometry faint overlay.`,
      `NEO ZEN aesthetic. Clean, cinematic, hyperreal macro photography. 8K.`,
      `--ar 9:16 --v 6.1 --style raw`,
    ].join(' '),
    gptImagePrompt: [
      `Product photography: A single translucent supplement capsule floating`,
      `against deep ${palette.primary} background.`,
      `Inside the capsule, visible dried lavender and ashwagandha plant fibers`,
      `suspended in liquid. Delicate mist trails rise from the capsule.`,
      `Sacred geometry lines barely visible as holographic overlay.`,
      `Ultra-clean Japanese minimalist aesthetic meets futuristic pharmaceutical design.`,
      `Macro lens, extreme detail, 9:16 vertical format.`,
    ].join(' '),
  };
}

function buildWorldviewPrompt(emotion: EmotionVector, palette: ColorPalette): ImagePrompt {
  const timeMap: Record<string, string> = {
    surrender: '3am',
    peace: 'just before dawn',
    longing: 'midnight',
    awe: 'deep night',
    hope: 'pre-dawn',
  };
  const time = timeMap[emotion.label] ?? 'deep night';

  return {
    id: 'worldview-mood',
    purpose: 'worldview',
    midjourneyPrompt: [
      `Japanese zen garden at ${time}, moonlight casting blue shadows across white gravel.`,
      `In the center, a glowing sound wave visualizer made of translucent plant roots.`,
      `Lavender fields dissolve into digital frequency lines.`,
      `Absolute stillness. NEO ZEN.`,
      `Color palette: ${palette.primary} and white.`,
      `Fog at the edges. No humans. Architectural silence.`,
      `--ar 9:16 --v 6.1 --style raw --q 2`,
    ].join(' '),
    gptImagePrompt: [
      `${time} Japanese zen garden.`,
      `White gravel raked in perfect concentric circles.`,
      `Center: a bioluminescent plant with roots that transform into sound wave patterns.`,
      `Color palette: deep navy, white, ${palette.secondary}, soft gold accent.`,
      `Ultra-clean, cinematic, minimal, mystical. Vertical 9:16 composition.`,
    ].join(' '),
  };
}

function buildBodyPrompt(emotion: EmotionVector): ImagePrompt {
  return {
    id: 'body-experience',
    purpose: 'body',
    midjourneyPrompt: [
      `Close-up of a human face in complete surrender, eyes closed, expression of absolute release.`,
      `Botanical particles — lavender, passionflower, ashwagandha — float dissolving into the skin.`,
      `Sound wave ripples emanate from the temples in slow motion.`,
      `Deep teal and indigo light. Skin pores visible.`,
      `The border between body and space is blurring. NEO ZEN. Hyperrealistic.`,
      `--ar 9:16 --v 6.1`,
    ].join(' '),
    gptImagePrompt: [
      `Extreme close-up portrait: person surrendering into sleep.`,
      `Eyes closed. Face in total release. Microscopic botanical particles`,
      `(lavender, ashwagandha) floating near skin surface, dissolving into the body.`,
      `Faint blue sound wave rings from temples. Deep teal and indigo background.`,
      `Body-space boundary dissolving. Cinematic, hyperreal, intimate. 9:16 vertical.`,
    ].join(' '),
  };
}

function buildIngredientPrompt(): ImagePrompt {
  return {
    id: 'ingredient-macro',
    purpose: 'ingredient',
    midjourneyPrompt: [
      `Macro photography: dried ashwagandha root cross-section on matte black surface,`,
      `golden interior cells visible under microscope-level detail.`,
      `Single lavender stem with dew drops.`,
      `Passionflower petals translucent in blue backlight.`,
      `Arranged with surgical precision on dark slate. NEO ZEN still life. Clinical + sacred.`,
      `--ar 9:16 --v 6.1 --style raw`,
    ].join(' '),
    gptImagePrompt: [
      `Macro still life: ashwagandha root cross-section showing golden interior cell structure.`,
      `Dried lavender stem with micro dew drops. Passionflower petals backlit in blue translucent.`,
      `All arranged geometrically on matte black stone surface.`,
      `Ultra sharp macro detail. Clinical precision meets spiritual reverence.`,
      `Clean, minimal, scientific-sacred. 9:16 vertical.`,
    ].join(' '),
  };
}

function buildTemplatePrompt(palette: ColorPalette): ImagePrompt {
  return {
    id: 'sns-template',
    purpose: 'template',
    midjourneyPrompt: [
      `Minimal vertical layout for social media.`,
      `Bottom third: supplement capsule with botanical elements on black background.`,
      `Upper two-thirds: pure ${palette.primary} space for text overlay.`,
      `Subtle particle dust floating upward. Single thin horizontal light beam.`,
      `Japanese aesthetic. Premium supplement branding. NEO ZEN.`,
      `--ar 9:16 --v 6.1 --style raw`,
    ].join(' '),
    gptImagePrompt: [
      `Minimalist vertical social media template.`,
      `Layout: bottom 30% product elements (capsule + dried plants + sound wave hint).`,
      `Upper 70%: pure ${palette.primary} for text overlay.`,
      `Micro particle dust drifting upward. One thin horizontal light streak.`,
      `Ultra-minimal, luxury supplement brand, Japanese design. 9:16 vertical.`,
    ].join(' '),
  };
}

export class ImagePromptEngine {
  static generate(emotion: EmotionVector, outputDir = './content'): ImageContent {
    const palette = getPalette(emotion.label);

    const prompts: ImagePrompt[] = [
      buildProductPrompt(emotion, palette),
      buildWorldviewPrompt(emotion, palette),
      buildBodyPrompt(emotion),
      buildIngredientPrompt(),
      buildTemplatePrompt(palette),
    ];

    return {
      prompts,
      colorPalette: {
        primary: palette.primary,
        secondary: palette.secondary,
        accent: palette.accent,
        background: palette.background,
        light: palette.light,
      },
      filePath: `${outputDir}/visual/image_prompts.md`,
    };
  }

  static formatOutput(content: ImageContent): string {
    const lines = [
      `# Image Prompts — ZEN GENESIS`,
      ``,
      `## Color Palette`,
      ...Object.entries(content.colorPalette).map(([k, v]) => `- **${k}**: \`${v}\``),
      ``,
    ];

    for (const prompt of content.prompts) {
      lines.push(
        `## PROMPT: ${prompt.id} (${prompt.purpose})`,
        ``,
        `**Midjourney**`,
        `\`\`\``,
        prompt.midjourneyPrompt,
        `\`\`\``,
        ``,
        `**GPT Image**`,
        `\`\`\``,
        prompt.gptImagePrompt,
        `\`\`\``,
        ``
      );
    }

    return lines.join('\n');
  }
}
