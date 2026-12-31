interface LetterStepProps {
  year: string;
  nickname: string;
  letterTitle: string;
  letterBody: string;
  senderName: string;
  onNext: () => void;
}

export function LetterStep({
  nickname,
  letterTitle,
  letterBody,
  senderName,
  onNext,
}: LetterStepProps) {
  const paragraphs = letterBody
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="animate-step-enter flex w-full max-w-[440px] flex-col items-center px-4 py-6">
      <h2 className="font-display text-center text-[30px] font-bold leading-[1.15] tracking-tight text-[#FCEBC8] text-balance sm:text-[34px]">
        Happy New Year
        <br />
        <span className="italic font-semibold text-[#F3CF8A]">{nickname}</span>
      </h2>

      {/* Cozy midnight candlelight scrollable letter card */}
      <article className="letter-scroll mt-5 max-h-[58vh] w-full overflow-y-auto rounded-[24px] border border-[#EFC676]/28 bg-[#19152E]/82 px-6 py-6 text-left shadow-[0_22px_50px_-16px_rgba(0,0,0,0.62),0_0_40px_-20px_rgba(243,207,138,0.22)] backdrop-blur-md sm:max-h-[60vh] sm:px-7">
        <h3 className="font-display mb-4 text-[19px] font-semibold italic text-[#F5D693]">
          {letterTitle}
        </h3>

        <div className="space-y-4 text-[14.5px] leading-[1.75] font-semibold text-[#EFE3E8]">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>

        <p className="font-display mt-3 text-[17px] font-semibold italic text-[#F5D693]">
          {senderName} 💛
        </p>
      </article>

      <button
        type="button"
        onClick={onNext}
        className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-8 py-2.5 text-[15.5px] font-extrabold text-[#2B1B0A] shadow-[0_6px_22px_-4px_rgba(243,207,138,0.42)] transition-all duration-150 hover:brightness-105 active:translate-y-[1px] active:scale-[0.98] whitespace-nowrap shrink-0"
      >
        next surprise 🤍
      </button>
    </div>
  );
}
