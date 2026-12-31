import { useEffect, useState } from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import { DinoMascot } from './DinoMascot';
import { musicBox } from '../utils/audio';

interface PinLockStepProps {
  correctPin: string;
  clue: string;
  nickname: string;
  onUnlock: () => void;
  onOpenCustomize: () => void;
}

const PIN_LENGTH = 6;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function PinLockStep({
  correctPin,
  clue,
  nickname,
  onUnlock,
  onOpenCustomize,
}: PinLockStepProps) {
  const [entered, setEntered] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleDigit = (digit: string) => {
    if (isSuccess || entered.length >= PIN_LENGTH) return;
    musicBox.playKeyTap();
    setIsError(false);
    const next = entered + digit;
    setEntered(next);

    if (next.length === PIN_LENGTH) {
      if (next === correctPin) {
        setIsSuccess(true);
        musicBox.playUnlockChime();
        window.setTimeout(() => {
          onUnlock();
        }, 420);
      } else {
        musicBox.playErrorBump();
        setIsError(true);
        window.setTimeout(() => {
          setEntered('');
          setIsError(false);
        }, 650);
      }
    }
  };

  const handleBackspace = () => {
    if (isSuccess || entered.length === 0) return;
    musicBox.playKeyTap();
    setIsError(false);
    setEntered((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    if (isSuccess || entered.length === 0) return;
    musicBox.playKeyTap();
    setIsError(false);
    setEntered('');
  };

  // Support physical keyboard input on desktop
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (/^\d$/.test(e.key)) {
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      } else if (e.key === 'Escape') {
        handleClear();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <div className="animate-step-enter w-full max-w-[396px] px-4">
      <div className="rounded-[28px] border border-[#EFC676]/30 bg-[#19152E]/78 px-6 py-7 text-center shadow-[0_22px_55px_-16px_rgba(0,0,0,0.65),0_0_45px_-20px_rgba(243,207,138,0.28)] backdrop-blur-md sm:px-7 sm:py-8">
        {/* Heading */}
        <h1 className="font-display text-[28px] font-bold leading-[1.2] tracking-tight text-[#FCEBC8] text-balance sm:text-[31px]">
          hallo {nickname}!!
          <br />
          <span className="italic font-semibold text-[#F3CF8A]">ada kejutan nihh 🤍</span>
        </h1>
        <p className="mt-2.5 text-[14px] font-semibold text-[#D6C8D9]">
          coba masukin passwordnya duluu hihiii
        </p>

        {/* Cute cheering mini dinos */}
        <div className="mt-3 mb-2">
          <DinoMascot pose="group" className="h-[92px] w-auto sm:h-[100px]" />
        </div>

        {/* 6 Heart Indicators */}
        <div
          className={`my-4 flex items-center justify-center gap-2.5 ${isError ? 'animate-shake-x' : ''}`}
          aria-live="polite"
          aria-label={`PIN terisi ${entered.length} dari ${PIN_LENGTH} digit`}
        >
          {Array.from({ length: PIN_LENGTH }).map((_, index) => {
            const filled = index < entered.length;
            return (
              <svg
                key={index}
                viewBox="0 0 24 24"
                className={`h-6 w-6 transition-transform duration-150 ${
                  filled ? 'animate-heart-pop scale-110 drop-shadow-[0_0_8px_rgba(243,207,138,0.65)]' : ''
                }`}
                fill={filled ? (isError ? '#F08080' : '#F3CF8A') : 'none'}
                stroke={isError ? '#F08080' : filled ? '#FCE8B6' : '#EFA1A8'}
                strokeWidth={filled ? '1.2' : '1.7'}
                aria-hidden="true"
              >
                <path d="M12 21s-7.4-4.7-9.6-9.1C.8 8.7 2.8 5 6.6 5c2.2 0 3.9 1.2 5.4 3 1.5-1.8 3.2-3 5.4-3 3.8 0 5.8 3.7 4.2 6.9C19.4 16.3 12 21 12 21z" />
              </svg>
            );
          })}
        </div>

        {/* Inline playful error feedback */}
        <div className="mb-2 min-h-[20px]">
          {isError && (
            <p className="text-[13px] font-bold text-[#F5A5AA]">
              ihh salahh sayangg, coba inget lagi yaaa 🤭
            </p>
          )}
          {isSuccess && (
            <p className="text-[13px] font-bold text-[#FCE2A6]">
              yeyyy benerrr! bentar yaa... ✨
            </p>
          )}
        </div>

        {/* Keypad */}
        <div className="mx-auto grid max-w-[290px] grid-cols-3 gap-2.5">
          {KEYS.map((digit) => (
            <button
              key={digit}
              type="button"
              onClick={() => handleDigit(digit)}
              className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#EFC676]/28 bg-white/[0.06] font-body text-[19px] font-bold tabular-nums text-[#FCEBC8] shadow-[0_2px_0_0_rgba(0,0,0,0.3)] transition-all duration-150 hover:border-[#F3CF8A]/55 hover:bg-[#EFC676]/16 active:translate-y-[1px] active:scale-[0.97] active:bg-[#EFC676]/28 active:shadow-none"
              aria-label={`Angka ${digit}`}
            >
              {digit}
            </button>
          ))}

          {/* Clear button */}
          <button
            type="button"
            onClick={handleClear}
            disabled={entered.length === 0}
            className="flex min-h-[48px] items-center justify-center rounded-xl border border-transparent text-[#CBBCD0] transition-all duration-150 hover:border-[#EFC676]/25 hover:bg-white/[0.06] hover:text-[#FCEBC8] active:scale-[0.96] disabled:opacity-30 disabled:hover:border-transparent disabled:hover:bg-transparent"
            aria-label="Hapus semua digit"
            title="Hapus semua"
          >
            <RotateCcw className="h-4.5 w-4.5" />
          </button>

          {/* Zero button */}
          <button
            type="button"
            onClick={() => handleDigit('0')}
            className="flex min-h-[48px] items-center justify-center rounded-xl border border-[#EFC676]/28 bg-white/[0.06] font-body text-[19px] font-bold tabular-nums text-[#FCEBC8] shadow-[0_2px_0_0_rgba(0,0,0,0.3)] transition-all duration-150 hover:border-[#F3CF8A]/55 hover:bg-[#EFC676]/16 active:translate-y-[1px] active:scale-[0.97] active:bg-[#EFC676]/28 active:shadow-none"
            aria-label="Angka 0"
          >
            0
          </button>

          {/* Backspace button */}
          <button
            type="button"
            onClick={handleBackspace}
            disabled={entered.length === 0}
            className="flex min-h-[48px] items-center justify-center rounded-xl border border-transparent text-[#CBBCD0] transition-all duration-150 hover:border-[#EFC676]/25 hover:bg-white/[0.06] hover:text-[#FCEBC8] active:scale-[0.96] disabled:opacity-30 disabled:hover:border-transparent disabled:hover:bg-transparent"
            aria-label="Hapus satu digit"
            title="Hapus"
          >
            <Delete className="h-5 w-5" />
          </button>
        </div>

        {/* Clue */}
        <p className="mt-5 text-[13px] font-semibold text-[#D6C5BA]">
          clue: {clue}
        </p>
      </div>

      {/* Quiet unboxed helper line below card */}
      <div className="mt-4 flex items-center justify-center gap-2 text-[12px] font-semibold text-[#CBBCD0]/85">
        <span>PIN awal: {correctPin === '010127' ? '010127' : '******'}</span>
        <span aria-hidden="true">·</span>
        <button
          type="button"
          onClick={onOpenCustomize}
          className="text-[#F3CF8A] underline decoration-[#F3CF8A]/55 underline-offset-2 transition-colors hover:text-[#FFF4DC]"
        >
          ubah pesan & PIN
        </button>
      </div>
    </div>
  );
}
