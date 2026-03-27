import Link from "next/link";
import StarField from "@/components/StarField";

const features = [
  {
    icon: "✦",
    title: "12星座 = 魂情報",
    desc: "生年月日から宇宙人格を読み解く。本来の性質・使命・才能のブループリント。",
  },
  {
    icon: "◈",
    title: "3種族 = 地球人格",
    desc: "15問の診断から、社会に適応するために形成されたあなたのOSを特定する。",
  },
  {
    icon: "⟳",
    title: "統合結果 = ズレの地図",
    desc: "才能・生きづらさ・抑圧・解放キー。本来の自分と適応の間にあるズレを可視化する。",
  },
];

const faq = [
  {
    q: "占いと何が違うのですか？",
    a: "占いではなく自己理解ツールです。医学的・科学的な断定はしません。エンタメ×内省支援として設計しています。",
  },
  {
    q: "診断にどのくらいかかりますか？",
    a: "生年月日の入力と15問の質問で、約3〜5分で完了します。",
  },
  {
    q: "結果はどこに保存されますか？",
    a: "結果はURLパラメータとして保持されます。シェアや保存はブラウザのブックマークをご利用ください。",
  },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen">
      <StarField />

      {/* ─── Hero ─── */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 text-center">
        {/* Logo mark */}
        <div className="animate-float mb-8">
          <div
            className="w-20 h-20 rounded-full mx-auto flex items-center justify-center text-3xl"
            style={{
              background: "radial-gradient(circle, rgba(124,111,223,.25) 0%, transparent 70%)",
              border: "1px solid rgba(124,111,223,.3)",
              boxShadow: "0 0 60px rgba(124,111,223,.15)",
            }}
          >
            ✦
          </div>
        </div>

        <p className="text-xs tracking-[0.3em] text-[var(--muted)] mb-3 uppercase">
          Soul Atlas
        </p>
        <h1 className="text-4xl md:text-6xl font-thin tracking-tight leading-tight mb-6">
          <span className="gradient-text font-light">あなたの魂の地図</span>
          <br />
          <span className="text-[var(--text)] opacity-80">を、読み解く。</span>
        </h1>
        <p className="max-w-md text-[var(--muted)] text-base md:text-lg leading-relaxed mb-4">
          12星座 × 3種族 × ズレの可視化。
          <br />
          動物占いのように軽く楽しめて、
          <br />
          でも深い自己理解に繋がる診断。
        </p>
        <p className="text-sm text-[var(--muted)] opacity-60 mb-10">
          「自分がダメなのではなく、本来性と適応のズレがあるだけ」
        </p>

        <Link
          href="/diagnosis"
          className="btn-primary inline-block px-10 py-4 rounded-full text-base font-medium tracking-wide"
        >
          無料で診断を始める →
        </Link>

        <p className="mt-4 text-xs text-[var(--muted)]">約3〜5分 / 無料 / 登録不要</p>

        {/* Scroll hint */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <span className="text-xs tracking-widest text-[var(--muted)]">SCROLL</span>
          <div className="w-px h-8 bg-gradient-to-b from-[var(--accent)] to-transparent" />
        </div>
      </section>

      {/* ─── What is SOUL ATLAS ─── */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-xs tracking-[0.3em] text-[var(--accent)] uppercase mb-4">What is Soul Atlas</p>
          <h2 className="text-2xl md:text-3xl font-light leading-relaxed">
            あなたが「生きづらい」のは、<br />
            <span className="text-[var(--text)]">才能がないからじゃない。</span>
          </h2>
          <p className="mt-6 text-[var(--muted)] leading-relaxed max-w-xl mx-auto">
            本来の自分（魂）と、社会に適応するために形成された自分（地球人格）の間に
            ズレが生じているだけ。SOUL ATLASはそのズレを地図として可視化します。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {features.map((f) => (
            <div
              key={f.title}
              className="glass rounded-2xl p-6 text-center"
              style={{ boxShadow: "0 4px 40px rgba(0,0,0,.3)" }}
            >
              <div className="text-3xl mb-4 text-[var(--accent)]">{f.icon}</div>
              <h3 className="text-sm font-medium tracking-wide mb-3">{f.title}</h3>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── How it works ─── */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs tracking-[0.3em] text-[var(--accent)] uppercase mb-4 text-center">How it works</p>
          <h2 className="text-2xl font-light text-center mb-14">たった2ステップ</h2>

          <div className="space-y-8">
            {[
              {
                step: "01",
                title: "生年月日を入力",
                desc: "星座を自動判定。12の宇宙人格プロフィールから、あなたの魂の設計図を特定します。",
              },
              {
                step: "02",
                title: "15問に答える",
                desc: "感情・論理・直感・調和…6つの軸で種族スコアを測定。あなたの地球適応パターンを解析します。",
              },
              {
                step: "03",
                title: "ズレの地図を受け取る",
                desc: "才能・生きづらさ・抑圧の構造・解放キー。自分専用のSoul Atlasが生成されます。",
              },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 items-start">
                <div
                  className="text-3xl font-thin w-12 shrink-0 text-center"
                  style={{ color: "var(--accent)", opacity: 0.5 }}
                >
                  {s.step}
                </div>
                <div>
                  <h3 className="text-base font-medium mb-1">{s.title}</h3>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="relative z-10 py-24 px-6 text-center">
        <div
          className="max-w-xl mx-auto rounded-3xl p-12 glass"
          style={{ boxShadow: "0 0 80px rgba(124,111,223,.1)" }}
        >
          <p className="text-[var(--muted)] text-sm mb-2">あなたの魂の地図は</p>
          <h2 className="text-2xl font-light mb-6">
            まだ、読まれていない。
          </h2>
          <Link
            href="/diagnosis"
            className="btn-primary inline-block px-10 py-4 rounded-full text-base font-medium tracking-wide"
          >
            今すぐ診断する →
          </Link>
          <p className="mt-4 text-xs text-[var(--muted)]">無料 / 登録不要 / 約3〜5分</p>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative z-10 py-16 px-6 max-w-2xl mx-auto">
        <h2 className="text-lg font-light text-center mb-10 text-[var(--muted)]">よくある質問</h2>
        <div className="space-y-4">
          {faq.map((item) => (
            <div key={item.q} className="glass rounded-xl p-5">
              <p className="text-sm font-medium mb-2">{item.q}</p>
              <p className="text-xs text-[var(--muted)] leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="relative z-10 py-10 px-6 text-center border-t border-[var(--border)]">
        <p className="text-xs text-[var(--muted)] leading-relaxed max-w-lg mx-auto">
          ※ SOUL ATLASはエンターテインメント・自己理解支援を目的としたサービスです。
          医学的・科学的な根拠に基づくものではありません。人を優劣で判断するものではありません。
          診断結果は自己理解の参考としてご活用ください。
        </p>
        <p className="mt-4 text-xs text-[var(--muted)] opacity-40">© 2025 SOUL ATLAS</p>
      </footer>
    </div>
  );
}
