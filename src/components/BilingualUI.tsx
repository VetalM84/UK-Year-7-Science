import React, {useState} from 'react';
import {Eye, Volume2} from 'lucide-react';
import {LanguageMode} from '../types/textbook';
import {speakBritishEnglish} from '../utils/speech';

interface SpeakBtnProps {
  text: string;
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

export function SpeakBtn({
  text,
  size = 'sm',
  label,
  className = '',
}: SpeakBtnProps) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSpeaking(true);
    speakBritishEnglish(text, () => setSpeaking(false));
    window.setTimeout(() => setSpeaking(false), 3000);
  };

  if (label) {
    return (
      <button
        type="button"
        onClick={handleSpeak}
        title="Pronounce in British English (en-GB)"
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
          speaking
            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
            : 'bg-white hover:bg-teal-50 text-slate-700 hover:text-teal-800 border-slate-200 hover:border-teal-300'
        } ${className}`}
      >
        <Volume2 className="w-3.5 h-3.5 shrink-0" />
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title="Pronounce in British English (en-GB)"
      aria-label={`Pronounce ${text.slice(0, 40)}`}
      className={`inline-flex items-center justify-center rounded-full border transition-all active:scale-95 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
        speaking
          ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
          : 'bg-white/95 hover:bg-teal-50 text-slate-600 hover:text-teal-700 border-slate-200 hover:border-teal-300'
      } ${size === 'sm' ? 'w-7 h-7' : 'w-9 h-9'} ${className}`}
    >
      <Volume2 className={size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
    </button>
  );
}

interface BiTextProps {
  en: string;
  ru?: string;
  mode: LanguageMode;
  className?: string;
  ruClassName?: string;
  inline?: boolean;
  sideBySide?: boolean;
}

export function BiText({
  en,
  ru,
  mode,
  className = '',
  ruClassName = 'text-slate-600 text-sm mt-1.5 leading-relaxed',
  inline = false,
  sideBySide = false,
}: BiTextProps) {
  const [revealed, setRevealed] = useState(false);

  if (mode === 'EN_ONLY') {
    return <span className={className}>{en}</span>;
  }

  if (mode === 'EN_HINTS') {
    return (
      <span
        className={
          inline ? 'inline-flex flex-wrap items-center gap-1.5' : 'block'
        }
      >
        <span className={className}>{en}</span>
        {ru && (
          <span className={inline ? 'inline-block' : 'block mt-1.5'}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setRevealed((prev) => !prev);
              }}
              className={`inline-flex items-start gap-1.5 text-left px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                revealed
                  ? 'bg-indigo-50 text-indigo-900 border-indigo-200'
                  : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
            >
              <Eye className="w-3.5 h-3.5 mt-0.5 shrink-0" />
              <span>{revealed ? ru : 'Tap for RU hint'}</span>
            </button>
          </span>
        )}
      </span>
    );
  }

  // Dual Textbook Mode (EN + RU)
  if (inline) {
    return (
      <span className={className}>
        {en}{' '}
        {ru && <span className="text-slate-500 font-normal">({ru})</span>}
      </span>
    );
  }

  if (sideBySide && ru) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div className={className}>{en}</div>
        <div className={`${ruClassName} md:mt-0 md:pl-4 md:border-l md:border-slate-200`}>
          {ru}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className={className}>{en}</div>
      {ru && <div className={ruClassName}>{ru}</div>}
    </div>
  );
}
