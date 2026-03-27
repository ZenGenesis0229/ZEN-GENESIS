'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StarField from '@/components/StarField';
import { QUESTIONS } from '@/lib/questions';

type Step = 'birthdate' | 'questions' | 'loading';

export default function DiagnosisPage() {
  const router = useRouter();

  const [step, setStep] = useState<Step>('birthdate');
  const [birthdate, setBirthdate] = useState('');
  const [birthdateError, setBirthdateError] = useState('');
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);

  // ─── Birthdate submit ───
  const handleBirthdateSubmit = () => {
    if (!birthdate) {
      setBirthdateError('生年月日を入力してください');
      return;
    }
    const d = new Date(birthdate);
    if (isNaN(d.getTime())) {
      setBirthdateError('有効な日付を入力してください');
      return;
    }
    const now = new Date();
    const age = now.getFullYear() - d.getFullYear();
    if (age < 0 || age > 120) {
      setBirthdateError('正しい生年月日を入力してください');
      return;
    }
    setBirthdateError('');
    setStep('questions');
  };

  // ─── Option select ───
  const handleSelect = (idx: number) => {
    setSelected(idx);
    setTimeout(() => {
      const newAnswers = [...answers, idx];
      if (currentQ + 1 < QUESTIONS.length) {
        setAnswers(newAnswers);
        setCurrentQ(currentQ + 1);
        setSelected(null);
      } else {
        // All questions answered
        setAnswers(newAnswers);
        setStep('loading');
        const params = new URLSearchParams({
          bd: birthdate,
          ans: newAnswers.join(','),
        });
        setTimeout(() => {
          router.push(`/result?${params.toString()}`);
        }, 2000);
      }
    }, 350);
  };

  const progress = step === 'birthdate' ? 0 : ((currentQ + 1) / QUESTIONS.length) * 100;
  const question = QUESTIONS[currentQ];

  // ─── Loading screen ───
  if (step === 'loading') {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center">
        <StarField />
        <div className="relative z-10 animate-fade-up">
          <div
            className="w-20 h-20 rounded-full mx-auto mb-8 animate-float flex items-center justify-center text-3xl"
            style={{
              background: 'radial-gradient(circle, rgba(124,111,223,.3) 0%, transparent 70%)',
              border: '1px solid rgba(124,111,223,.4)',
              boxShadow: '0 0 60px rgba(124,111,223,.2)',
            }}
          >
            ✦
          </div>
          <h2 className="text-xl font-light mb-3">あなたの魂の地図を生成中…</h2>
          <p className="text-sm text-[var(--muted)]">宇宙の座標を計算しています</p>
          <div className="mt-8 w-48 h-px mx-auto overflow-hidden bg-[var(--border)]">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-[2000ms]"
              style={{ width: '100%', animation: 'none' }}
            />
          </div>
        </div>
      </div>
    );
  }

  // ─── Birthdate screen ───
  if (step === 'birthdate') {
    return (
      <div className="relative min-h-screen flex flex-col items-center justify-center px-6">
        <StarField />
        <div className="relative z-10 w-full max-w-md text-center animate-fade-up">
          <p className="text-xs tracking-[0.3em] text-[var(--accent)] uppercase mb-2">Step 1 / 2</p>
          <h1 className="text-2xl font-light mb-2">生年月日を教えてください</h1>
          <p className="text-sm text-[var(--muted)] mb-10">
            あなたの魂の設計図（星座）を読み解きます
          </p>

          <div className="glass rounded-2xl p-8">
            <input
              type="date"
              value={birthdate}
              onChange={(e) => {
                setBirthdate(e.target.value);
                setBirthdateError('');
              }}
              max={new Date().toISOString().split('T')[0]}
              className="w-full bg-transparent border border-[var(--border)] rounded-xl px-5 py-4 text-center text-lg text-[var(--text)] focus:outline-none focus:border-[var(--accent)] transition-colors"
              style={{ colorScheme: 'dark' }}
            />
            {birthdateError && (
              <p className="mt-2 text-xs text-red-400">{birthdateError}</p>
            )}
            <button
              onClick={handleBirthdateSubmit}
              className="btn-primary w-full mt-6 py-4 rounded-xl text-base font-medium"
            >
              次へ →
            </button>
          </div>

          <p className="mt-6 text-xs text-[var(--muted)] opacity-60">
            次に15問の質問があります（約3分）
          </p>
        </div>
      </div>
    );
  }

  // ─── Question screen ───
  return (
    <div className="relative min-h-screen flex flex-col px-6 pt-8 pb-16">
      <StarField />

      {/* Progress bar */}
      <div className="relative z-10 w-full max-w-lg mx-auto mb-10">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-[var(--muted)]">
            Q{currentQ + 1} / {QUESTIONS.length}
          </span>
          <span className="text-xs text-[var(--muted)]">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-px bg-[var(--border)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="relative z-10 w-full max-w-lg mx-auto flex-1 flex flex-col justify-center">
        <div className="animate-fade-up" key={currentQ}>
          <div
            className="text-xs tracking-[0.25em] text-[var(--accent)] uppercase mb-4"
            style={{ opacity: 0.7 }}
          >
            Question {String(currentQ + 1).padStart(2, '0')}
          </div>
          <h2 className="text-xl md:text-2xl font-light leading-relaxed mb-10">
            {question.text}
          </h2>

          <div className="space-y-4">
            {question.options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                className={`option-card glass w-full text-left rounded-xl px-5 py-4 border border-[var(--border)] ${
                  selected === idx ? 'selected' : ''
                }`}
              >
                <div className="flex gap-3 items-start">
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center shrink-0 text-xs transition-all"
                    style={{
                      borderColor: selected === idx ? 'var(--accent)' : 'var(--border)',
                      background: selected === idx ? 'var(--accent)' : 'transparent',
                      color: '#fff',
                    }}
                  >
                    {selected === idx ? '✓' : String.fromCharCode(65 + idx)}
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--text)]">{opt.text}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Back button */}
      {currentQ > 0 && (
        <button
          onClick={() => {
            const newAnswers = answers.slice(0, -1);
            setAnswers(newAnswers);
            setCurrentQ(currentQ - 1);
            setSelected(null);
          }}
          className="relative z-10 mx-auto mt-8 text-xs text-[var(--muted)] hover:text-[var(--text)] transition-colors"
        >
          ← 前の質問に戻る
        </button>
      )}
    </div>
  );
}
