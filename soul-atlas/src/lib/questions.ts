// SOUL ATLAS - 診断質問15問
// 6軸スコアを測定し、種族判定と抑圧レベル算出に使用する
//
// スコア設計:
//   harmonic     = 感情・調和・安定・共鳴を重視する傾向
//   transmission = 直感・変化・表現・創造を重視する傾向
//   architect    = 論理・分析・安定・制御・独立を重視する傾向

import type { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: '重要な決断をするとき、あなたはどうしますか？',
    options: [
      {
        text: '周りの人の気持ちや関係への影響を一番に考える',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '直感やワクワク感に従って動く',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: 'メリット・デメリットを整理して論理的に判断する',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: 'まず感じてから、その感情を分析して決める',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 2,
    text: '新しいアイデアが浮かんだとき、あなたはどうしますか？',
    options: [
      {
        text: '仲間に共有して一緒に膨らませる',
        scores: { harmonic: 2, transmission: 1, architect: 0 },
      },
      {
        text: 'すぐ動き出す。とにかく形にしてみる',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '実現可能性や課題を先に検討する',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: 'ノートに書き留めて、じっくり育てる',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 3,
    text: '友人から悩みを打ち明けられたとき、あなたはどうしますか？',
    options: [
      {
        text: 'まず共感して、一緒に感じる',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '「こうしたらいいよ」とインスピレーションで答える',
        scores: { harmonic: 0, transmission: 2, architect: 1 },
      },
      {
        text: '問題を整理して、解決策を一緒に考える',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '話を聞きながら、何が本質か探る',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 4,
    text: '自分がもっとも充実感を感じるのはどんなとき？',
    options: [
      {
        text: '誰かに感謝されたとき、助けになれたとき',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '何か新しいものを作り上げたとき',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '複雑な問題を解決できたとき',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '自分が成長していると感じたとき',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 5,
    text: '職場や学校で最もストレスを感じるのはどんな状況？',
    options: [
      {
        text: '人間関係がギスギスしていて、雰囲気が悪いとき',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '自由がなく、同じことを繰り返すだけのとき',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '非効率で意味のないルールや作業があるとき',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '自分の能力が認められないと感じるとき',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 6,
    text: 'チームで仕事をするとき、あなたが自然に担う役割は？',
    options: [
      {
        text: '場の空気を和らげ、全員が参加できるようにする',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: 'アイデアを出し、場にエネルギーをもたらす',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '計画を立て、役割分担を整理する',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '全体を見ながら必要なところを補う',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 7,
    text: '「本当の自分」に近いと感じる描写はどれ？',
    options: [
      {
        text: '人の痛みや喜びを自分のことのように感じる、深い共感者',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '既存の枠を突き破り、新しい何かを生み出すクリエイター',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '複雑な現実を整理し、最適な道を設計するストラテジスト',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '状況に応じて複数の顔を使い分けられる、多面的な存在',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 8,
    text: '変化に対してあなたはどのように反応しますか？',
    options: [
      {
        text: '慣れ親しんだ環境が変わると不安になる',
        scores: { harmonic: 2, transmission: 0, architect: 1 },
      },
      {
        text: '変化にワクワクする、むしろ変化を求める',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '変化のメリット・デメリットを検討してから受け入れる',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '流れに身を任せ、変化が来たら対応する',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 9,
    text: '自分のエネルギーを最も消耗させるものは？',
    options: [
      {
        text: '誰かと対立すること、争いごと',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '退屈なルーティンや制限された環境',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '感情的な議論や非論理的な状況',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '自分の価値観と矛盾することを続けること',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 10,
    text: '理想の働き方はどれに近いですか？',
    options: [
      {
        text: '仲間と支え合いながら、誰かの役に立つ仕事',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '自由に創造できる、常に新鮮な刺激がある仕事',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '問題を解決し、システムを改善し続ける仕事',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '自分のペースで深く追求できる、専門的な仕事',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 11,
    text: '人間関係で大切にしていることは？',
    options: [
      {
        text: '信頼と安心感。本音を言い合える関係',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '刺激と成長。お互いを高め合える関係',
        scores: { harmonic: 0, transmission: 2, architect: 1 },
      },
      {
        text: '対等さと自由。依存しない自立した関係',
        scores: { harmonic: 0, transmission: 1, architect: 2 },
      },
      {
        text: '深さと誠実さ。少数でも深い繋がり',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 12,
    text: '子どもの頃、どんな子どもでしたか？',
    options: [
      {
        text: '友達の輪の中で、みんなが仲良くいられるよう気を配っていた',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '空想したり、何かを作ったり、新しいことを試していた',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '「なぜ？」「どうして？」と考え、物事を理解しようとしていた',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '本や一人の世界に没頭することが多かった',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 13,
    text: '「もっと自由になれたら」と感じるのはどんなとき？',
    options: [
      {
        text: '人の期待に応えることに疲れたとき',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '自分の表現が制限されると感じるとき',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '感情的な対応を求められて合理性が通じないとき',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '自分が何者かわからなくなるとき',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 14,
    text: '直感と論理、どちらをより信頼しますか？',
    options: [
      {
        text: '直感を信じる。感じることに正直でいたい',
        scores: { harmonic: 1, transmission: 2, architect: 0 },
      },
      {
        text: '直感を信じるが、後から論理で検証もする',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
      {
        text: '論理を優先する。証拠と根拠があれば動ける',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: '状況による。どちらも大切なツール',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
  {
    id: 15,
    text: 'あなたの「才能」はどこにあると感じますか？',
    options: [
      {
        text: '人の感情や状況を感じ取り、寄り添うこと',
        scores: { harmonic: 3, transmission: 0, architect: 0 },
      },
      {
        text: '新しいアイデアを生み出し、表現すること',
        scores: { harmonic: 0, transmission: 3, architect: 0 },
      },
      {
        text: '複雑な問題を整理し、解決すること',
        scores: { harmonic: 0, transmission: 0, architect: 3 },
      },
      {
        text: 'まだ言語化できていないが、何か特別なものがある気がする',
        scores: { harmonic: 1, transmission: 1, architect: 1 },
      },
    ],
  },
];
