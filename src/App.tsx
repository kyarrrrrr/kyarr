import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, PenLine, Volume2, VolumeX } from 'lucide-react';
import { BackgroundWallpaper } from './components/BackgroundWallpaper';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { DinoMascot } from './components/DinoMascot';
import { LetterStep } from './components/LetterStep';
import { PinLockStep } from './components/PinLockStep';
import {
  TapHearts,
  type BurstParticle,
  type ShowerHeart,
} from './components/TapHearts';
import {
  loadInitialConfig,
  POUT_MESSAGES,
  STEP_ORDER,
  STORAGE_KEY,
  type SurpriseConfig,
  type SurpriseStep,
} from './types/surprise';
import { musicBox } from './utils/audio';

const BURST_COLORS = ['#F5D896', '#EFA1A8', '#FFF1D6', '#E2B466', '#D88A9A'];
const SHOWER_COLORS = ['#F5D896', '#FCEBC8', '#EFA1A8', '#E2B466', '#F7C6CA'];

export default function App() {
  const [config, setConfig] = useState<SurpriseConfig>(() => loadInitialConfig());
  const [step, setStep] = useState<SurpriseStep>('lock');
  const [poutCount, setPoutCount] = useState(0);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);

  const [bursts, setBursts] = useState<BurstParticle[]>([]);
  const [shower, setShower] = useState<ShowerHeart[]>([]);
  const nextParticleId = useRef(1);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  // Trigger a celebratory burst of falling/floating hearts
  const triggerShower = useCallback((count = 20) => {
    const baseId = nextParticleId.current;
    nextParticleId.current += count;
    const newHearts: ShowerHeart[] = Array.from({ length: count }).map((_, i) => ({
      id: baseId + i,
      left: `${4 + Math.random() * 92}%`,
      delay: `${Math.random() * 0.9}s`,
      duration: `${2.8 + Math.random() * 2.2}s`,
      size: 14 + Math.floor(Math.random() * 14),
      color: SHOWER_COLORS[i % SHOWER_COLORS.length],
      sway: `${(Math.random() - 0.5) * 80}px`,
      rot: `${(Math.random() - 0.5) * 240}deg`,
      outline: Math.random() < 0.35,
    }));

    setShower((prev) => [...prev.slice(-30), ...newHearts]);
    window.setTimeout(() => {
      const ids = new Set(newHearts.map((h) => h.id));
      setShower((prev) => prev.filter((h) => !ids.has(h.id)));
    }, 5800);
  }, []);

  // Spawn tiny golden/pink hearts where user clicks/taps
  const spawnTapBurst = useCallback((clientX: number, clientY: number) => {
    const count = 5;
    const baseId = nextParticleId.current;
    nextParticleId.current += count;
    const created: BurstParticle[] = Array.from({ length: count }).map((_, i) => {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const distance = 26 + Math.random() * 34;
      return {
        id: baseId + i,
        x: clientX,
        y: clientY,
        tx: Math.cos(angle) * distance,
        ty: Math.sin(angle) * distance - 18,
        rot: (Math.random() - 0.5) * 60,
        size: 10 + Math.floor(Math.random() * 7),
        color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
        shape: i % 2 === 0 ? 'heart' : 'sparkle',
      };
    });
    setBursts((prev) => [...prev.slice(-24), ...created]);
    window.setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setBursts((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 800);
  }, []);

  const handleGlobalPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Skip tap burst when interacting with the customize drawer form inputs
    const target = e.target as HTMLElement;
    if (target.closest('[role="dialog"]')) return;
    spawnTapBurst(e.clientX, e.clientY);
  };

  const handleToggleMusic = () => {
    const nowPlaying = musicBox.toggle();
    setIsMusicOn(nowPlaying);
  };

  const handleSaveConfig = (next: SurpriseConfig) => {
    setConfig(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const goToStep = (next: SurpriseStep, withShower = false) => {
    musicBox.playKeyTap();
    setStep(next);
    if (withShower) {
      triggerShower(next === 'finale' ? 28 : 18);
    }
  };

  const handleUnlock = () => {
    setPoutCount(0);
    setStep('unlocked');
    triggerShower(24);
  };

  const handleThinkClick = () => {
    musicBox.playErrorBump();
    setPoutCount((prev) => prev + 1);
  };

  const handleReplay = () => {
    musicBox.playKeyTap();
    setPoutCount(0);
    setStep('lock');
  };

  const handleBack = () => {
    const currentIndex = STEP_ORDER.indexOf(step);
    if (currentIndex > 0) {
      musicBox.playKeyTap();
      setStep(STEP_ORDER[currentIndex - 1]);
    }
  };

  const currentIndex = STEP_ORDER.indexOf(step);
  const yesScale = Math.min(1 + poutCount * 0.08, 1.28);
  const noScale = Math.max(1 - poutCount * 0.08, 0.72);
  const poutMessage =
    poutCount > 0 ? POUT_MESSAGES[(poutCount - 1) % POUT_MESSAGES.length] : null;

  return (
    <div
      className="relative min-h-[100dvh] w-full overflow-x-hidden"
      onPointerDown={handleGlobalPointerDown}
    >
      <BackgroundWallpaper />
      <TapHearts bursts={bursts} shower={shower} />

      {/* Minimal Floating Top Controls (<= 56px height) */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-30 flex items-center justify-between px-4 py-3 sm:px-6">
        <div className="pointer-events-auto flex items-center">
          {step !== 'lock' && (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#EFC676]/30 bg-[#19152E]/75 text-[#FCEBC8] shadow-sm backdrop-blur-md transition-all duration-150 hover:border-[#F3CF8A]/60 hover:bg-[#EFC676]/16 active:scale-95"
              aria-label="Kembali ke halaman sebelumnya"
              title="Kembali"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Tiny heart progress indicator once unlocked */}
        {step !== 'lock' && (
          <nav
            aria-label="Progres kejutan"
            className="pointer-events-auto hidden items-center gap-1.5 sm:flex"
          >
            {STEP_ORDER.slice(1).map((s, idx) => {
              const targetIdx = idx + 1;
              const active = currentIndex === targetIdx;
              const passed = currentIndex >= targetIdx;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => goToStep(s, s === 'finale')}
                  className="flex h-7 w-7 items-center justify-center rounded-full transition-transform hover:scale-110"
                  aria-label={`Buka bagian ${idx + 1}`}
                  aria-current={active ? 'step' : undefined}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className={`transition-all duration-200 ${active ? 'h-4.5 w-4.5 drop-shadow-[0_0_6px_rgba(243,207,138,0.65)]' : 'h-3.5 w-3.5'}`}
                    fill={passed ? '#F3CF8A' : 'none'}
                    stroke={passed ? '#FCEBC8' : '#EFA1A8'}
                    strokeWidth={passed ? '1' : '1.8'}
                  >
                    <path d="M12 21s-7.4-4.7-9.6-9.1C.8 8.7 2.8 5 6.6 5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.8 0 5.8 3.7 4.2 6.9C19.4 16.3 12 21 12 21z" />
                  </svg>
                </button>
              );
            })}
          </nav>
        )}

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleMusic}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border backdrop-blur-md shadow-sm transition-all duration-150 active:scale-95 ${
              isMusicOn
                ? 'border-[#FCE7B2]/65 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] text-[#281A0B]'
                : 'border-[#EFC676]/30 bg-[#19152E]/75 text-[#FCEBC8] hover:border-[#F3CF8A]/60 hover:bg-[#EFC676]/16'
            }`}
            aria-label={isMusicOn ? 'Matikan musik latar' : 'Nyalakan musik latar'}
            title={isMusicOn ? 'Matikan musik' : 'Nyalakan musik'}
          >
            {isMusicOn ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={() => setIsCustomizeOpen(true)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#EFC676]/30 bg-[#19152E]/75 text-[#FCEBC8] shadow-sm backdrop-blur-md transition-all duration-150 hover:border-[#F3CF8A]/60 hover:bg-[#EFC676]/16 active:scale-95"
            aria-label="Ubah pesan dan PIN"
            title="Ubah pesan & PIN"
          >
            <PenLine className="h-4.5 w-4.5" />
          </button>
        </div>
      </header>

      {/* Main Centered Stage */}
      <main className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center py-16">
        {step === 'lock' && (
          <PinLockStep
            correctPin={config.pin}
            clue={config.clue}
            nickname={config.nickname}
            onUnlock={handleUnlock}
            onOpenCustomize={() => setIsCustomizeOpen(true)}
          />
        )}

        {step === 'unlocked' && (
          <section className="animate-step-enter flex w-full max-w-[440px] flex-col items-center px-6 text-center">
            <DinoMascot pose="peek" className="h-[155px] w-auto sm:h-[175px]" />

            <h1 className="font-display mt-3 text-[31px] font-bold leading-[1.2] tracking-tight text-[#FCEBC8] text-balance sm:text-[36px]">
              WAAAAA!!
              <br />
              <span className="italic font-semibold text-[#F3CF8A]">berhasil dibukaaa 😭🤍</span>
            </h1>

            <p className="mt-3 max-w-[320px] text-[15px] font-semibold leading-relaxed text-[#E3D6E2]">
              ternyata kamu masih inget passwordnya hihiii.
            </p>

            <button
              type="button"
              onClick={() => goToStep('question')}
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-8 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              tap disinii sayang ♡
            </button>
          </section>
        )}

        {step === 'question' && (
          <section className="animate-step-enter flex w-full max-w-[460px] flex-col items-center px-6 text-center">
            <DinoMascot
              pose={poutCount > 0 ? 'pout' : 'shy'}
              className="h-[155px] w-auto sm:h-[175px]"
            />

            <h1 className="font-display mt-3 text-[26px] font-bold leading-[1.28] tracking-tight text-[#FCEBC8] text-balance sm:text-[30px]">
              {config.nickname}, udah siap masuk ke tahun yang baru bareng aku??
            </h1>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => goToStep('ready', true)}
                style={{ transform: `scale(${yesScale})` }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-7 py-2.5 text-[15px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-200 hover:brightness-105 active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                OF COURSEEEE!!
              </button>

              <button
                type="button"
                onClick={handleThinkClick}
                style={{ transform: `scale(${noScale})` }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#EFC676]/35 bg-[#19152E]/70 px-6 py-2.5 text-[14.5px] font-bold text-[#F3E6DA] shadow-sm backdrop-blur-md transition-all duration-200 hover:border-[#F3CF8A]/60 hover:bg-white/[0.1] active:translate-y-[1px] whitespace-nowrap shrink-0"
              >
                hmm pikir-pikir dulu
              </button>
            </div>

            {poutMessage && (
              <p
                key={poutCount}
                className="animate-step-enter mt-5 max-w-[340px] text-[14px] font-bold leading-relaxed text-[#F5C1C6]"
                aria-live="polite"
              >
                {poutMessage}
              </p>
            )}
          </section>
        )}

        {step === 'ready' && (
          <section className="animate-step-enter flex w-full max-w-[440px] flex-col items-center px-6 text-center">
            <DinoMascot pose="bath" className="h-[155px] w-auto sm:h-[175px]" />

            <h1 className="font-display mt-3 text-[34px] font-bold leading-tight tracking-tight text-[#F3CF8A] sm:text-[38px]">
              YEAYYYY!!
            </h1>

            <p className="mt-3 max-w-[340px] text-[15px] font-semibold leading-relaxed text-[#E3D6E2]">
              makasih udah mau buka kejutan kecil dari aku. sekarang siap-siap yaa, ada pesan spesial buat manusia favorit akuuu 🤍
            </p>

            <button
              type="button"
              onClick={() => goToStep('banner', true)}
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-8 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              GASSS BUKA!! ♡
            </button>
          </section>
        )}

        {step === 'banner' && (
          <section className="animate-step-enter flex w-full max-w-[460px] flex-col items-center px-6 text-center">
            <DinoMascot pose="kiss" className="h-[158px] w-auto sm:h-[180px]" />

            <h1 className="font-display mt-3 text-[34px] font-bold leading-[1.14] tracking-tight text-[#FCEBC8] text-balance sm:text-[40px]">
              Happy New Year{' '}
              <span className="italic font-semibold text-[#F3CF8A]">{config.year}</span>
            </h1>

            <p className="mt-3 max-w-[360px] text-[15.5px] font-semibold leading-relaxed text-[#E3D6E2]">
              new year, new memories, but still the same person i wanna spend my days with. YOUUU!!
            </p>

            <button
              type="button"
              onClick={() => goToStep('letter')}
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-8 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              next surprise 🤍
            </button>
          </section>
        )}

        {step === 'letter' && (
          <LetterStep
            year={config.year}
            nickname={config.nickname}
            letterTitle={config.letterTitle}
            letterBody={config.letterBody}
            senderName={config.senderName}
            onNext={() => goToStep('cheers', true)}
          />
        )}

        {step === 'cheers' && (
          <section className="animate-step-enter flex w-full max-w-[440px] flex-col items-center px-6 text-center">
            <DinoMascot pose="hearts" className="h-[160px] w-auto sm:h-[182px]" />

            <h1 className="font-display mt-3 text-[33px] font-bold leading-[1.15] tracking-tight text-[#FCEBC8] text-balance sm:text-[38px]">
              Cheers to
              <br />
              <span className="italic font-semibold text-[#F3CF8A]">{config.year}</span>
            </h1>

            <p className="mt-3 max-w-[340px] text-[15px] font-semibold leading-relaxed text-[#E3D6E2]">
              makasih ya udah jadi salah satu cerita paling indah di hidup aku. i&apos;m so lucky to have youuu! 🥰
            </p>
            <p className="mt-2.5 max-w-[320px] text-[14.5px] font-semibold text-[#D6C5BA]">
              more laughter, more hugs, more memories, and more us!!
            </p>

            <button
              type="button"
              onClick={() => goToStep('finale', true)}
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-8 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              last one ♡
            </button>
          </section>
        )}

        {step === 'finale' && (
          <section className="animate-step-enter flex w-full max-w-[460px] flex-col items-center px-6 text-center">
            <DinoMascot pose="blush" className="h-[160px] w-auto sm:h-[182px]" />

            <h1 className="font-display mt-3 text-[31px] font-bold leading-[1.16] tracking-tight text-[#FCEBC8] text-balance sm:text-[37px]">
              Let&apos;s Make
              <br />
              <span className="italic font-semibold text-[#F3CF8A]">{config.year} Unforgettable</span>
            </h1>

            <p className="mt-3 max-w-[350px] text-[15px] font-semibold leading-relaxed text-[#E3D6E2]">
              tahun baru, cerita baru, tapi orang favorit aku tetap kamu. see you in every beautiful moment, {config.nickname}!! 🤍
            </p>

            <p className="font-display mt-3 text-[18px] font-semibold italic text-[#F5D693]">
              i love you, always. ♡
            </p>

            <button
              type="button"
              onClick={handleReplay}
              className="mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-9 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
            >
              replay ♡
            </button>
          </section>
        )}
      </main>

      <CustomizeDrawer
        isOpen={isCustomizeOpen}
        config={config}
        onSave={handleSaveConfig}
        onClose={() => setIsCustomizeOpen(false)}
      />
    </div>
  );
}
