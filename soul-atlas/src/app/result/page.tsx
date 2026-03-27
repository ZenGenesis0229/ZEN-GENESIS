'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import StarField from '@/components/StarField';
import { generateResult } from '@/lib/result-generator';
import type { DiagnosisResult } from '@/lib/types';

// ─── suppressionLevel をビジュアル表現 ───
function SuppressionMeter({ level }: { level: number }) {
  const label =
    level < 30 ? '低い（本来性と一致）' : level < 60 ? '中程度（部分的ズレ）' : '高い（強いズレ）';
  const color =
    level < 30 ? '#4ade80' : level < 60 ? '#facc15' : '#f87171';

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex justify-between items-center mb-3">
        <span className="text-xs text-[var(--muted)] uppercase tracking-widest">本来性の抑圧レベル</span>
        <span className="text-xs font-medium" style={{ color }}>{label}</span>
      </div>
      <div className="w-full h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${level}%`, background: color }}
        />
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-[var(--muted)]">本来性と一致</span>
        <span className="text-[10px] text-[var(--muted)]">強い抑圧</span>
      </div>
    </div>
  );
}

// ─── 種族スコアバー ───
function SpeciesScoreBar({
  label,
  score,
  color,
  active,
}: {
  label: string;
  score: number;
  color: string;
  active: boolean;
}) {
  return (
    <div className={`rounded-xl p-4 glass ${active ? 'border border-[var(--accent)]' : ''}`}>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-medium" style={active ? { color: 'var(--accent)' } : {}}>
          {active && '★ '}{label}
        </span>
        <span className="text-xs text-[var(--muted)]">{score}%</span>
      </div>
      <div className="w-full h-1 bg-[var(--border)] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000"
          style={{ width: `${score}%`, background: active ? 'var(--accent)' : color }}
        />
      </div>
    </div>
  );
}

// ─── 結果セクション ───
function ResultSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="glass rounded-2xl p-6 md:p-8">
      <p
        className="text-[10px] tracking-[0.3em] uppercase mb-4"
        style={{ color: 'var(--accent)', opacity: 0.8 }}
      >
        {title}
      </p>
      <div className="text-sm leading-relaxed text-[var(--text)]">{children}</div>
    </div>
  );
}

// ─── メイン結果コンポーネント ───
function ResultContent() {
  const params = useSearchParams();
  const bd = params.get('bd') ?? '';
  const ans = params.get('ans') ?? '';

  if (!bd || !ans) {
    return (
      <div className="relative z-10 text-center py-20">
        <p className="text-[var(--muted)] mb-6">診断データが見つかりません</p>
        <Link href="/diagnosis" className="btn-primary px-8 py-3 rounded-full text-sm">
          診断を始める
        </Link>
      </div>
    );
  }

  let result: DiagnosisResult;
  try {
    const answers = ans.split(',').map(Number);
    result = generateResult({ birthdate: bd, answers });
  } catch {
    return (
      <div className="relative z-10 text-center py-20">
        <p className="text-[var(--muted)] mb-6">診断結果の生成に失敗しました</p>
        <Link href="/diagnosis" className="btn-primary px-8 py-3 rounded-full text-sm">
          もう一度診断する
        </Link>
      </div>
    );
  }

  const { zodiac, species, speciesScores, drift } = result;

  const speciesColorMap: Record<string, string> = {
    harmonic: '#44aaff',
    transmission: '#ff8844',
    architect: '#aaffaa',
  };

  const shareText = `【SOUL ATLAS】私の魂の地図\n${zodiac.symbol} ${zodiac.name}「${zodiac.title}」×「${species.name}」\n${result.title}\n\n#SOULATLAS`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: 'SOUL ATLAS 診断結果', text: shareText });
    } else {
      navigator.clipboard.writeText(shareText).then(() => alert('コピーしました！'));
    }
  };

  return (
    <div className="relative z-10 w-full max-w-2xl mx-auto px-4 py-12 space-y-6 animate-fade-up">

      {/* ─── Header ─── */}
      <div className="text-center mb-8">
        <p className="text-xs tracking-[0.3em] text-[var(--accent)] uppercase mb-2">Soul Atlas Result</p>
        <div
          className="inline-block text-5xl mb-4 animate-float"
          style={{ filter: 'drop-shadow(0 0 20px rgba(124,111,223,.4))' }}
        >
          {zodiac.symbol}
        </div>
        <h1 className="text-2xl md:text-3xl font-light leading-snug mb-2">
          <span className="gradient-text">{result.title}</span>
        </h1>
        <p className="text-sm text-[var(--muted)]">
          {zodiac.name}「{zodiac.title}」× {species.name}
        </p>
      </div>

      {/* ─── Identity chips ─── */}
      <div className="flex flex-wrap gap-3 justify-center">
        <div
          className="px-4 py-2 rounded-full text-xs font-medium border"
          style={{ borderColor: zodiac.color, color: zodiac.color, background: `${zodiac.color}15` }}
        >
          {zodiac.symbol} {zodiac.name} · {zodiac.dateRange}
        </div>
        <div
          className="px-4 py-2 rounded-full text-xs font-medium border"
          style={{
            borderColor: speciesColorMap[species.id],
            color: speciesColorMap[species.id],
            background: `${speciesColorMap[species.id]}15`,
          }}
        >
          {species.name} · {species.subtitle}
        </div>
      </div>

      {/* ─── Suppression Meter ─── */}
      <SuppressionMeter level={drift.suppressionLevel} />

      {/* ─── Species Scores ─── */}
      <div className="glass rounded-2xl p-6">
        <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: 'var(--accent)', opacity: 0.8 }}>
          地球人格スコア
        </p>
        <div className="space-y-3">
          {(['harmonic', 'transmission', 'architect'] as const).map((id) => (
            <SpeciesScoreBar
              key={id}
              label={id === 'harmonic' ? 'ハーモニック族' : id === 'transmission' ? 'トランスミッション族' : 'アーキテクト族'}
              score={speciesScores[id]}
              color={speciesColorMap[id]}
              active={species.id === id}
            />
          ))}
        </div>
      </div>

      {/* ─── Soul Essence ─── */}
      <ResultSection title="魂の本質">
        <p>{result.soulEssence}</p>
      </ResultSection>

      {/* ─── Earth Personality ─── */}
      <ResultSection title="地球人格（社会適応OS）">
        <p>{result.earthPersonality}</p>
      </ResultSection>

      {/* ─── Drift ─── */}
      <ResultSection title="ズレの構造">
        <div className="mb-3">
          <span
            className="inline-block text-xs px-3 py-1 rounded-full mr-2 mb-2"
            style={{ background: 'rgba(124,111,223,.15)', color: 'var(--accent)' }}
          >
            {drift.driftType}
          </span>
        </div>
        <p>{result.driftDescription}</p>
      </ResultSection>

      {/* ─── Averaging Filter ─── */}
      <ResultSection title="平均化フィルターの影響">
        <p>{result.averagingFilter}</p>
      </ResultSection>

      {/* ─── Talents ─── */}
      <ResultSection title="才能">
        <p>{result.talentDescription}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {zodiac.talents.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--muted)]"
            >
              {t}
            </span>
          ))}
        </div>
      </ResultSection>

      {/* ─── Love & Work ─── */}
      <div className="grid md:grid-cols-2 gap-4">
        <ResultSection title="恋愛傾向">
          <p>{result.loveTendency}</p>
        </ResultSection>
        <ResultSection title="仕事傾向">
          <p>{result.workTendency}</p>
        </ResultSection>
      </div>

      {/* ─── Liberation Key ─── */}
      <div
        className="glass rounded-2xl p-6 md:p-8"
        style={{ borderColor: 'rgba(124,111,223,.3)', boxShadow: '0 0 40px rgba(124,111,223,.1)' }}
      >
        <p className="text-[10px] tracking-[0.3em] uppercase mb-4" style={{ color: '#a78bfa' }}>
          解放キー
        </p>
        <p className="text-sm leading-relaxed">{result.liberationKey}</p>
      </div>

      {/* ─── Awakening Message ─── */}
      <div
        className="rounded-2xl p-8 text-center"
        style={{
          background: 'linear-gradient(135deg, rgba(124,111,223,.1) 0%, rgba(91,141,238,.1) 100%)',
          border: '1px solid rgba(124,111,223,.2)',
        }}
      >
        <div className="text-4xl mb-4">{zodiac.symbol}</div>
        <p className="text-sm leading-relaxed italic text-[var(--text)]">
          {result.awakeningMessage}
        </p>
      </div>

      {/* ─── Actions ─── */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleShare}
          className="btn-primary flex-1 py-4 rounded-xl text-sm font-medium"
        >
          ✦ 結果をシェアする
        </button>
        <Link
          href="/diagnosis"
          className="flex-1 py-4 rounded-xl text-sm font-medium text-center glass border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
        >
          もう一度診断する
        </Link>
      </div>

      {/* ─── Disclaimer ─── */}
      <p className="text-[10px] text-[var(--muted)] text-center leading-relaxed opacity-60">
        ※ SOUL ATLASはエンターテインメント・自己理解支援を目的としたサービスです。
        医学的・科学的な根拠に基づくものではなく、人を優劣で判断するものでもありません。
      </p>
    </div>
  );
}

// ─── Page ─── (Suspense required for useSearchParams)
export default function ResultPage() {
  return (
    <div className="relative min-h-screen">
      <StarField />
      <Suspense
        fallback={
          <div className="relative z-10 flex items-center justify-center min-h-screen">
            <div className="text-center">
              <div className="text-4xl animate-float mb-4">✦</div>
              <p className="text-sm text-[var(--muted)]">読み込み中…</p>
            </div>
          </div>
        }
      >
        <ResultContent />
      </Suspense>
    </div>
  );
}
