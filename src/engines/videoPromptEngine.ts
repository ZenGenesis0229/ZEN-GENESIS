import type { EmotionVector } from '../types/sonus';
import type { VideoContent, VideoScene } from '../types/content';

type MotionIntensity = VideoScene['motionIntensity'];

function selectTool(sceneType: string): VideoScene['tool'] {
  const toolMap: Record<string, VideoScene['tool']> = {
    macro: 'Seedance',
    product: 'Seedance',
    texture: 'Seedance',
    emotion: 'Runway',
    lifestyle: 'Runway',
    time: 'Runway',
    abstract: 'Luma',
    particle: 'Luma',
    transformation: 'Luma',
  };
  return toolMap[sceneType] ?? 'Runway';
}

function buildBrandFilmScenes(emotion: EmotionVector, bpm: number): VideoScene[] {
  const timeOfDay = emotion.arousal < 0.3 ? 'deep night (3am)' : 'late evening';
  const colorGrade = 'deep teal shadows, warm amber practical lights';

  return [
    {
      sceneId: 'opening-texture',
      tool: 'Seedance',
      timeRange: '0–7s',
      prompt: [
        `Extreme close-up macro shot of a single lavender stem.`,
        `Dew drops on each petal catch blue moonlight.`,
        `Camera begins static then slowly pulls back, revealing the stem floating in deep black space.`,
        `Motion: micro-tremor in the petals responding to inaudible sound.`,
        `Slow motion 0.3x speed. Shallow depth of field, background pure indigo darkness.`,
        `Cinematic, NEO ZEN aesthetic.`,
      ].join(' '),
      camera: 'Static → Very slow pull back (Zoom Out 0.2x)',
      motionIntensity: 'very-low',
      duration: 7,
      loop: false,
    },
    {
      sceneId: 'ingredient-float',
      tool: 'Luma',
      timeRange: '8–15s',
      prompt: [
        `Botanical particles — crushed ashwagandha root dust, dried lavender micro-fragments`,
        `— rise slowly from below frame in zero gravity.`,
        `They drift upward with deliberate slowness, rotating microscopically.`,
        `Some particles dissolve mid-air into blue light traces.`,
        `Camera: locked off. Background: deep space indigo. 120fps slow motion.`,
      ].join(' '),
      camera: 'Locked (Static)',
      motionIntensity: 'low',
      duration: 7,
      loop: false,
    },
    {
      sceneId: 'body-resonance',
      tool: 'Luma',
      timeRange: '16–22s',
      prompt: [
        `Close-up of a human neck and collarbone. Skin surface completely still.`,
        `Then: micro sound wave ripples begin emanating from the skin outward,`,
        `like a stone dropped in water — but from skin outward.`,
        `Bioluminescent blue rings spread slowly. Skin texture visible at pore level.`,
        `Ripples gradually slow to nothing. Expression of total surrender implied.`,
        `NEO ZEN. Hyperrealistic skin texture.`,
      ].join(' '),
      camera: 'Extreme close-up, locked',
      motionIntensity: 'low',
      duration: 6,
      loop: false,
    },
    {
      sceneId: 'dawn-resolution',
      tool: 'Runway',
      timeRange: '23–30s',
      prompt: [
        `Time lapse compressed to real-time: deep night indigo transitions to pre-dawn pale blue`,
        `through a bedroom window. Curtain moves slightly in breeze.`,
        `In foreground, soft-focus silhouette of person in bed — not moving, complete stillness.`,
        `First light enters slowly. Camera: very slow upward tilt as dawn arrives.`,
        `Cinematic, quiet, sacred morning light. Silhouette only — no clear face.`,
      ].join(' '),
      camera: 'Very slow Tilt Up',
      motionIntensity: 'very-low',
      duration: 7,
      loop: false,
    },
  ];
}

function buildProductLoop(key: string): VideoScene {
  const rootNote = key.split(' ')[0];
  return {
    sceneId: 'product-loop',
    tool: 'Seedance',
    timeRange: '0–15s (loop)',
    prompt: [
      `One supplement capsule slowly rotating 360 degrees in deep black space.`,
      `Interior of capsule visible through translucent shell —`,
      `dried botanical particles suspended inside golden-tinted liquid.`,
      `Ambient light source from below creates warm glow through capsule.`,
      `Sacred geometry lines slowly orbit the capsule at different angles.`,
      `Loop seamlessly at 15 seconds. Camera: locked. Motion: capsule rotation only at 3rpm.`,
      `9:16 vertical. Hyperreal product render quality. Root note ${rootNote} implied in visual rhythm.`,
    ].join(' '),
    camera: 'Locked (Static)',
    motionIntensity: 'low',
    duration: 15,
    loop: true,
  };
}

function buildIngredientScenes(): VideoScene[] {
  return [
    {
      sceneId: 'ingredient-ashwagandha',
      tool: 'Seedance',
      timeRange: '0–8s',
      prompt: [
        `Macro video of ashwagandha root cross-section.`,
        `Camera begins on extreme close-up of golden cell structure.`,
        `Slow push in reveals increasingly microscopic detail — cells becoming visible.`,
        `Root texture fills frame. Ultra slow motion. Warm amber backlight.`,
        `Visual silence. Duration 8s seamless loop.`,
      ].join(' '),
      camera: 'Slow Zoom In',
      motionIntensity: 'low',
      duration: 8,
      loop: true,
    },
    {
      sceneId: 'ingredient-passionflower',
      tool: 'Seedance',
      timeRange: '0–8s',
      prompt: [
        `Macro video: passionflower petal held up to blue light source.`,
        `Camera static. The translucent petal reveals vein structure as light passes through.`,
        `A single micro water droplet forms and slowly rolls down the petal's surface`,
        `— slow motion at 0.1x speed. Droplet catches blue and violet light. Duration 8s.`,
      ].join(' '),
      camera: 'Static',
      motionIntensity: 'very-low',
      duration: 8,
      loop: false,
    },
    {
      sceneId: 'soundwave-visual',
      tool: 'Runway',
      timeRange: '0–8s',
      prompt: [
        `Abstract close-up of sound wave visualization.`,
        `Low frequency delta wave pattern rendered as translucent blue-white rings in black space.`,
        `Camera slowly orbits around the wave center.`,
        `Rings pulse with biological rhythm matching resting breath rate.`,
        `Duration 8s seamless loop. No text.`,
      ].join(' '),
      camera: 'Slow Orbit Pan',
      motionIntensity: 'low',
      duration: 8,
      loop: true,
    },
  ];
}

export class VideoPromptEngine {
  static generate(
    emotion: EmotionVector,
    bpm: number,
    key: string,
    outputDir = './content'
  ): VideoContent {
    const brandFilm = buildBrandFilmScenes(emotion, bpm);
    const productLoop = buildProductLoop(key);
    const ingredients = buildIngredientScenes();

    const allScenes: VideoScene[] = [...brandFilm, productLoop, ...ingredients];

    return {
      scenes: allScenes,
      colorGrade: [
        `ZEN GENESIS Standard: Deep teal shadows (#0a2a2a), warm amber highlights.`,
        `Skin: slightly cooler than neutral. Overall: -15% saturation, +contrast.`,
        `Deep night: single warm practical light. Dawn: indigo → pale gold transition.`,
      ].join(' '),
      technicalSpecs: {
        format: '9:16 vertical',
        frameRate: 24,
        slowMotionFPS: 120,
        maxMotionIntensity: 'Medium',
        loopSupport: 'Seamless loop available for product and ingredient scenes',
        maxDuration: '90s for brand films, 15s for loops',
      },
      filePath: `${outputDir}/visual/video_prompts.md`,
    };
  }

  static formatOutput(content: VideoContent): string {
    const lines = [
      `# Video Prompts — ZEN GENESIS`,
      ``,
      `## Technical Specs`,
      ...Object.entries(content.technicalSpecs).map(([k, v]) => `- **${k}**: ${v}`),
      ``,
      `## Color Grade`,
      content.colorGrade,
      ``,
    ];

    for (const scene of content.scenes) {
      lines.push(
        `## SCENE: ${scene.sceneId}`,
        `**Tool**: ${scene.tool} | **Duration**: ${scene.duration}s | **Loop**: ${scene.loop}`,
        `**Time Range**: ${scene.timeRange}`,
        `**Camera**: ${scene.camera}`,
        `**Motion**: ${scene.motionIntensity}`,
        ``,
        `\`\`\``,
        `${scene.tool}: ${scene.prompt}`,
        `\`\`\``,
        ``
      );
    }

    return lines.join('\n');
  }
}
