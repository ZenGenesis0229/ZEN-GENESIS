# Video Prompt Engine — ZEN GENESIS Owned Media OS

---

## ENGINE IDENTITY

**Name**: ZEN GENESIS Video Prompt Engine v1.0
**Role**: 感情ベクトル × シーン設計 → Seedance / Runway / Luma プロンプト自動生成
**Output**: 9:16縦構図、カメラワーク指定、モーション強度指定

---

## TOOL SELECTION MATRIX

| シーン特性 | 推奨ツール |
|---|---|
| マクロ・テクスチャー・製品ループ | Seedance |
| リアルな人物・感情・ライフスタイル | Runway Gen-3 |
| 夢想的・変容・抽象的ビジュアル | Luma Dream Machine |
| 時間経過・ライティング変化 | Runway Gen-3 |
| 粒子・エフェクト・抽象動き | Luma Dream Machine |

---

## PROMPT ARCHITECTURE

全プロンプトは以下の要素で構成する。

```
[Tool prefix]: [Visual subject]. [State/Condition]. 
Camera: [camera type]. Motion: [motion description at X speed]. 
[Atmospheric detail]. [Duration]s. [Loop instruction if needed].
```

---

## CAMERA DICTIONARY

| カメラワーク | 英語表現 | 使用場面 |
|---|---|---|
| 静止 | Locked off, static | テクスチャー・細部・ループ |
| スローズームイン | Very slow push in (zoom in) | 親密さ・深化 |
| スローズームアウト | Very slow pull back (zoom out) | 文脈・空間提示 |
| 上チルト | Slow tilt up | 解放・上昇・夜明け |
| 下チルト | Slow tilt down | 降下・重力・根づき |
| 軌道パン | Slow orbit pan | 立体・構造・商品 |
| 真俯瞰 | Top-down, overhead | 全体像・俯瞰・身体 |
| クレーン下降 | Slow crane down | 着陸・接地・現実 |

---

## MOTION INTENSITY SCALE

| レベル | 強度 | 内容 |
|---|---|---|
| Very Low | ほぼ静止 | 光の変化・微細な揺れのみ |
| Low | 0.1–0.3x speed | スロー粒子・呼吸・露の動き |
| Medium | 0.5x speed | 波紋・葉・煙の自然な動き |
| High | 1.0x speed | 人物動作・流れる水 |
| Ultra | 2.0x+ | 原則不使用（NEO ZEN違反） |

**ルール**: 商品・世界観動画は最大 Medium まで。激しい動きは NEO ZEN 違反。

---

## SCENE TEMPLATES

### 商品ループ（8–15秒）
```
[Tool]: [Product] slowly rotating 360 degrees in [deep color] space.
Interior visible through translucent shell — [content] suspended in [medium].
[Light source] creates [glow effect] through [material].
[Optional element] orbit at [angle].
Loop seamlessly at [duration]s. Camera: locked. Motion: [product] rotation only at [rpm]rpm.
9:16 vertical. Hyperreal product render quality.
```

### マクロテクスチャー（8秒）
```
Seedance: Macro video of [ingredient/material] [structure detail].
Camera begins [position], [camera move] reveals [detail level].
[Light type] makes [material property] visible.
Ultra slow motion [speed]x. [Atmospheric quality]. Duration [duration]s. [Loop/No loop].
```

### 身体ビジュアル（12–20秒）
```
[Tool]: Close-up of [body part] in state of [emotion].
[Effect emanating] from [body part] outward in [pattern]. 
[Motion type] at [speed]. [Light quality] from [direction].
[Transition]: [start state] → [end state]. Hyperrealistic skin. No stylization.
```

### ライフスタイル（8秒/シーン）
```
[Tool]: [Location/Setting], [time of day]. [Action without dialogue].
Camera: [camera move] at [speed]. [Atmospheric detail].
[Subject] in [state]. [Light quality]. [Color grade instruction].
```

### トランジション・時間経過
```
Runway Gen-3: Time lapse compressed to [duration]s: [start condition] transitions 
to [end condition]. [Specific detail of change]. Camera: [camera type].
[Element that moves/changes]. [Cinematic quality descriptor].
```

---

## COLOR GRADE SYSTEM

```
ZEN GENESIS Standard Grade:
- Shadows: Deep teal (#0a2a2a) / Indigo (#0a0a2a)
- Midtones: Desaturated natural
- Highlights: Cold white / Warm amber (practical light sources only)
- Skin: Slightly cooler than neutral
- Overall: -15% saturation from natural, +contrast

Time-based Grades:
- 深夜 3am: Deep teal shadows, single warm practical light
- 夜明け前: Transition from indigo to pale gold
- 朝: Cool neutral with warm window light
- 昼: Not used (ZEN GENESIS is nocturnal/liminal)
```

---

## TECHNICAL SPECS

```
Format: 9:16 vertical (明示必須)
Frame Rate: 24fps base
Slow Motion: 120fps (stated as "120fps slow motion" or "0.X speed")
Resolution: 4K minimum implied
Seamless Loop: "Loop seamlessly at Xs" (ループ動画のみ)
No text / No logos / No direct camera eye contact

Duration Guidelines:
- Product loop: 8–15s
- Atmosphere/mood: 10–20s
- Lifestyle shot: 6–10s
- Full brand film: 30–90s (scene-by-scene breakdown必須)
```

---

## MANDATORY SCENE STRUCTURE FOR BRAND FILMS

```
フルブランドフィルム構成（必須順序）:

SCENE 1 (Opening):    テクスチャー/マクロ → 興味喚起
SCENE 2 (Problem):    身体状態 / 感情状態 → 共感
SCENE 3 (Solution):   商品/成分/行動 → 提示
SCENE 4 (Effect):     変容 / 解放 / 統合 → 感情頂点
SCENE 5 (Resolution): 朝 / 光 / 帰還 → 着地

各シーン: Camera / Motion / Duration / Atmospheric detail 全て指定必須
```

---
