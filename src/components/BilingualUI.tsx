import React, {useState} from 'react';
import {Eye, Volume2} from 'lucide-react';
import {LanguageMode} from '../types/science';
import {speakBritishEnglish} from '../utils/speech';

interface SpeakBtnProps {
  text: string;
  size?: 'sm' | 'md';
  className?: string;
}

export function SpeakBtn({text, size = 'sm', className = ''}: SpeakBtnProps) {
  const [speaking, setSpeaking] = useState(false);

  const handleSpeak = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setSpeaking(true);
    speakBritishEnglish(text, () => setSpeaking(false));
    window.setTimeout(() => setSpeaking(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      title="Pronounce in British English (en-GB)"
      aria-label={`Pronounce ${text}`}
      className={`inline-flex items-center justify-center rounded-full border transition-all active:scale-95 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
        speaking
          ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
          : 'bg-white/90 hover:bg-teal-50 text-slate-600 hover:text-teal-700 border-slate-200 hover:border-teal-300'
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
}

export function BiText({
  en,
  ru,
  mode,
  className = '',
  ruClassName = 'text-slate-500 text-sm mt-0.5',
  inline = false,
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
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setRevealed((prev) => !prev);
            }}
            onMouseEnter={() => setRevealed(true)}
            onMouseLeave={() => setRevealed(false)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium border transition-all ${
              inline ? '' : 'mt-1'
            } ${
              revealed
                ? 'bg-indigo-50 text-indigo-800 border-indigo-200'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-indigo-50 hover:text-indigo-700'
            }`}
          >
            <Eye className="w-3 h-3" />
            <span>{revealed ? ru : 'RU Hint'}</span>
          </button>
        )}
      </span>
    );
  }

  if (inline) {
    return (
      <span className={className}>
        {en}{' '}
        {ru && <span className="text-slate-500 font-normal">({ru})</span>}
      </span>
    );
  }

  return (
    <div>
      <div className={className}>{en}</div>
      {ru && <div className={ruClassName}>{ru}</div>}
    </div>
  );
}
