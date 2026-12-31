import { useState, useEffect } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  DEFAULT_CONFIG,
  encodeConfigToHash,
  type SurpriseConfig,
} from '../types/surprise';

interface CustomizeDrawerProps {
  isOpen: boolean;
  config: SurpriseConfig;
  onSave: (next: SurpriseConfig) => void;
  onClose: () => void;
}

export function CustomizeDrawer({
  isOpen,
  config,
  onSave,
  onClose,
}: CustomizeDrawerProps) {
  const [draft, setDraft] = useState<SurpriseConfig>(config);
  const [pinError, setPinError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(config);
      setPinError('');
      setCopied(false);
    }
  }, [isOpen, config]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validateAndBuild = (): SurpriseConfig | null => {
    const cleanPin = draft.pin.replace(/\D/g, '');
    if (cleanPin.length !== 6) {
      setPinError('PIN harus terdiri dari tepat 6 angka.');
      return null;
    }
    setPinError('');
    return {
      ...draft,
      pin: cleanPin,
      clue: draft.clue.trim() || DEFAULT_CONFIG.clue,
      year: draft.year.trim() || DEFAULT_CONFIG.year,
      nickname: draft.nickname.trim() || DEFAULT_CONFIG.nickname,
      senderName: draft.senderName.trim() || DEFAULT_CONFIG.senderName,
      letterTitle: draft.letterTitle.trim() || DEFAULT_CONFIG.letterTitle,
      letterBody: draft.letterBody.trim() || DEFAULT_CONFIG.letterBody,
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = validateAndBuild();
    if (!cleaned) return;
    onSave(cleaned);
    onClose();
  };

  const handleCopyLink = async () => {
    const cleaned = validateAndBuild();
    if (!cleaned) return;
    onSave(cleaned);
    const hash = encodeConfigToHash(cleaned);
    const baseUrl = window.location.href.split('#')[0];
    const shareUrl = `${baseUrl}#c=${hash}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.history.replaceState(null, '', `#c=${hash}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleReset = () => {
    setDraft(DEFAULT_CONFIG);
    setPinError('');
  };

  const inputClass =
    'w-full rounded-xl border border-[#EFC676]/28 bg-white/[0.06] px-3.5 py-2.5 text-[14px] font-semibold text-[#FCEBC8] placeholder:text-[#B5A4BA] focus:border-[#F3CF8A]/65 focus:bg-white/[0.09] transition-colors';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#060714]/70 p-0 backdrop-blur-sm animate-fade-in sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customize-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="animate-drawer-up flex max-h-[88vh] w-full max-w-[480px] flex-col rounded-t-[28px] border border-[#EFC676]/32 bg-[#16132A] shadow-[0_24px_60px_rgba(0,0,0,0.75)] sm:rounded-[28px]">
        {/* Mobile grab handle */}
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-[#EFC676]/35 sm:hidden" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EFC676]/18 px-6 py-4">
          <div>
            <h2 id="customize-title" className="font-display text-[21px] font-bold text-[#FCEBC8]">
              Ubah Pesan & PIN
            </h2>
            <p className="text-[12.5px] font-semibold text-[#CBBCD0]">
              Personalisasi kejutan lalu salin link untuk pasanganmu
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#CBBCD0] transition-colors hover:bg-white/[0.08] hover:text-[#FCEBC8]"
            aria-label="Tutup panel ubah pesan"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form body */}
        <form id="customize-form" onSubmit={handleSubmit} className="letter-scroll flex-1 space-y-4 overflow-y-auto px-6 py-5">
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
                PIN Rahasia (6 angka)
              </span>
              <input
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={draft.pin}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                  setDraft((prev) => ({ ...prev, pin: val }));
                  if (pinError) setPinError('');
                }}
                className={`${inputClass} tabular-nums font-bold text-[15px]`}
                placeholder="010127"
              />
              {pinError && (
                <span className="mt-1 block text-[12px] font-bold text-[#F5A5AA]">
                  {pinError}
                </span>
              )}
            </label>

            <label className="block">
              <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
                Tahun Kejutan
              </span>
              <input
                type="text"
                maxLength={8}
                value={draft.year}
                onChange={(e) => setDraft((prev) => ({ ...prev, year: e.target.value }))}
                className={`${inputClass} tabular-nums font-bold text-[15px]`}
                placeholder="2027"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
              Clue PIN
            </span>
            <input
              type="text"
              value={draft.clue}
              onChange={(e) => setDraft((prev) => ({ ...prev, clue: e.target.value }))}
              className={inputClass}
              placeholder="tanggal spesial kitaa 🤍"
            />
          </label>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
                Panggilan Pasangan
              </span>
              <input
                type="text"
                value={draft.nickname}
                onChange={(e) => setDraft((prev) => ({ ...prev, nickname: e.target.value }))}
                className={inputClass}
                placeholder="sayanggg"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
                Nama Pengirim
              </span>
              <input
                type="text"
                value={draft.senderName}
                onChange={(e) => setDraft((prev) => ({ ...prev, senderName: e.target.value }))}
                className={inputClass}
                placeholder="aku"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
              Judul Surat
            </span>
            <input
              type="text"
              value={draft.letterTitle}
              onChange={(e) => setDraft((prev) => ({ ...prev, letterTitle: e.target.value }))}
              className={inputClass}
              placeholder="selamat tahun baru sayangku 🥰🤍"
            />
          </label>

          <label className="block">
            <span className="mb-1 block text-[13px] font-bold text-[#F3CF8A]">
              Isi Surat Cinta
            </span>
            <textarea
              rows={6}
              value={draft.letterBody}
              onChange={(e) => setDraft((prev) => ({ ...prev, letterBody: e.target.value }))}
              className={`${inputClass} letter-scroll text-[13.5px] leading-relaxed`}
              placeholder="Tulis pesan manismu di sini..."
            />
          </label>
        </form>

        {/* Footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#EFC676]/18 px-6 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-bold text-[#CBBCD0] transition-colors hover:bg-white/[0.08] hover:text-[#FCEBC8]"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#EFC676]/35 bg-white/[0.06] px-4 py-2 text-[13px] font-bold text-[#FCEBC8] transition-colors hover:bg-[#EFC676]/16 whitespace-nowrap shrink-0"
            >
              {copied ? <Check className="h-4 w-4 text-[#9FE0B8]" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Link disalin' : 'Salin Link'}
            </button>
            <button
              type="submit"
              form="customize-form"
              className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#FCE7B2]/70 bg-gradient-to-b from-[#F5DA9A] to-[#D9A755] px-5 py-2 text-[14px] font-extrabold text-[#2B1B0A] transition-all hover:brightness-105 whitespace-nowrap shrink-0"
            >
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
