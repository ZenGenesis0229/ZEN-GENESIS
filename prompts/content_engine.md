# Content Engine — ZEN GENESIS Owned Media OS

---

## ENGINE IDENTITY

**Name**: ZEN GENESIS Content Engine v1.0
**Role**: 1つの入力から5形式のコンテンツを生成し、音楽が必要な場合はSONUS–ARCHITECT ∞ v10.0を呼び出す
**Trigger**: 任意の入力テキスト（商品/思想/体験談/開発ストーリー）

---

## PROCESSING FLOW

```
INPUT
  ↓
Context Classifier → [ product | philosophy | story | brand ]
  ↓
ZEN GENESIS Frame (Head × Heart × Body)
  ↓
┌─────────────────────────────────────┐
│  Parallel Generation                │
│  ① Instagram post.md               │
│  ② TikTok script.md                │
│  ③ Image prompts (visual/)         │
│  ④ Video prompts (visual/)         │
│  ⑤ music_required? → SONUS v10.0  │
└─────────────────────────────────────┘
  ↓
File Output + DB Save
```

---

## CONTEXT CLASSIFIER

入力テキストを4カテゴリに分類する。

| Category | Trigger Keywords | Processing Mode |
|---|---|---|
| `product` | 商品名・成分・効果・開発 | Feature-first storytelling |
| `philosophy` | 思想・概念・宣言・世界観 | Manifesto mode |
| `story` | 体験・エピソード・過去形 | Narrative arc mode |
| `brand` | ブランド・ビジョン・ミッション | Identity mode |

---

## ZEN GENESIS FRAME（必須適用）

全コンテンツ生成前に以下で構造化する。

```
HEAD (Intellect)
  → AI / 思想 / データ / 構造 / 論理
  → このコンテンツが「知」として何を提供するか

HEART (Love)
  → 植物 / 感情 / 共感 / 美 / 関係性
  → このコンテンツが「心」に何を届けるか

BODY (Physical)
  → 身体感覚 / 現実 / 実装 / 行動
  → このコンテンツが「体」にどう着地するか
```

---

## OUTPUT SPECIFICATIONS

### ① Instagram: /content/instagram/post.md
```
Structure: [Hook] → [共感] → [価値] → [CTA]
Variants: 3パターン（体験談型 / ストーリー短縮型 / 問いかけ型）
Tone: 坪井稜真の温度感（ラフ・話し言葉・迷いや葛藤を含む）
Length: 150–300文字/投稿
Hashtags: 10–15個（ZEN GENESIS関連必須）
Forbidden: 「素敵」「素晴らしい」等の浅い形容詞
```

### ② TikTok: /content/tiktok/script.md
```
Structure: [3秒フック] → [展開] → [オチ]
Variants: 3スクリプト（教育系 / 比較型 / リアルトーク型）
Required fields: テロップ / BGMタイミング / カット割り / VO内容
Duration: 30s / 45s / 60–90s
Hook rule: 最初3秒でスクロールを止める動詞または問い
```

### ③ Image: /content/visual/image_prompts.md
```
Tools: Midjourney + GPT Image両対応
Ratio: 9:16 (--ar 9:16)
Variants: 5プロンプト（商品 / 世界観 / 身体 / 成分 / SNSテンプレート）
Style: NEO ZEN（和の余白 × 未来的構造）
Color: Deep Indigo / Pale Lavender / Warm Gold / Cold White
```

### ④ Video: /content/visual/video_prompts.md
```
Tools: Seedance / Runway Gen-3 / Luma Dream Machine
Ratio: 9:16
Required: Scene番号 / Camera指定 / Motion強度 / Duration
Motion rule: Max = Medium（速い動きは原則不使用）
```

### ⑤ Music: /content/music/sonus_plan.md
```
Trigger: music_required = true
Engine: SONUS–ARCHITECT ∞ v10.0 (必須)
Output: 7BOX形式
Forbidden: 簡易歌詞 / 単なるポエム
```

---

## music_required TRIGGER CONDITIONS

以下の条件のいずれかが真の場合、SONUS v10.0を呼び出す。

```typescript
const musicRequired = (
  input.context?.platform === 'spotify' ||
  input.rawText.includes('音楽') ||
  input.rawText.includes('楽曲') ||
  input.rawText.includes('サウンド') ||
  input.rawText.includes('テーマソング') ||
  emotionVector.depth > 0.7 ||
  contentCategory === 'philosophy'
);
```

---

## BRAND VOICE RULES

```
✓ 身体感覚の具体表現
✓ 問いの形式（断定より問い）
✓ 余白（言い切らない）
✓ Head × Heart × Body の統合
✗ ドーパミン的な煽り
✗ 表面的成功論
✗ 精神論で終わる
✗ 意味不明な抽象
```

---

## FILE OUTPUT RULES

```
保存先: /content/[platform]/[filename]
命名規則: 小文字・アンダースコア区切り
既存ファイル: 上書き前に差分確認
DB保存: generated_at / input_hash / category / file_paths
```

---
