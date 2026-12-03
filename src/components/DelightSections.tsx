import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Heart,
  MessageCircle,
  Quote,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { DOCTOR_CONTACT, Language } from '../data/translations';
import { EXTRAS } from '../data/extras';

/* 1. Playful Minimalist Dotted Baby Footsteps Divider */
export const FootstepDivider: React.FC = () => (
  <div aria-hidden="true" className="flex items-center justify-center py-1">
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-56 sm:w-64 h-7 opacity-75"
    >
      <path
        d="M10 14C65 6 115 22 170 14C210 8 240 18 270 13"
        stroke="#DDD3BE"
        strokeWidth="1.8"
        strokeDasharray="3 7"
        strokeLinecap="round"
      />
      {/* Tiny playful alternating baby footprints */}
      <g fill="#1D7A6E" fillOpacity="0.45">
        <ellipse cx="66" cy="11" rx="4.2" ry="2.6" transform="rotate(-12 66 11)" />
        <circle cx="72" cy="8.5" r="1.2" />
        <circle cx="74" cy="10.8" r="1.1" />
      </g>
      <g fill="#E86F54" fillOpacity="0.5">
        <ellipse cx="140" cy="17" rx="4.2" ry="2.6" transform="rotate(10 140 17)" />
        <circle cx="146" cy="15" r="1.2" />
        <circle cx="147.5" cy="17.5" r="1.1" />
      </g>
      <g fill="#F4B942" fillOpacity="0.75">
        <ellipse cx="212" cy="11.5" rx="4.2" ry="2.6" transform="rotate(-10 212 11.5)" />
        <circle cx="218" cy="9.5" r="1.2" />
        <circle cx="219.5" cy="12" r="1.1" />
      </g>
    </svg>
  </div>
);

/* 2. "What Happens in the First Visit?" 3-Step Illustrated Visual Strip */
export const FirstVisitStrip: React.FC<{ lang: Language }> = ({ lang }) => {
  const data = EXTRAS[lang].firstVisit;

  const renderStepIcon = (icon: 'play' | 'check' | 'plan', accent: string) => {
    if (icon === 'play') {
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <circle cx="18" cy="18" r="11" fill="#FFFFFF" stroke={accent} strokeWidth="2.1" />
          <circle cx="14.5" cy="16" r="1.4" fill={accent} />
          <circle cx="21.5" cy="16" r="1.4" fill={accent} />
          <path d="M14 21c1.3 1.7 6.7 1.7 8 0" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    }
    if (icon === 'check') {
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path
            d="M12 10v8a6 6 0 0 0 12 0v-8"
            stroke={accent}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path d="M18 24v3a3 3 0 0 0 6 0v-2" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="24" cy="23" r="2.8" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
        <rect x="8" y="7" width="20" height="22" rx="4" fill="#FFFFFF" stroke={accent} strokeWidth="2.1" />
        <path d="M13 14h10M13 19h8M13 24h6" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  };

  return (
    <section className="space-y-5">
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-xs sm:text-sm font-bold text-[#E86F54]">{data.kicker}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
          {data.heading}
        </h2>
        <p className="text-sm text-[#52635F] leading-relaxed">{data.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {data.steps.map((s, idx) => (
          <motion.div
            key={s.step}
            whileHover={{ y: -4 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
            className={`relative rounded-[26px] ${s.bg} border ${s.border} p-5 sm:p-6 space-y-3`}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xs">
                {renderStepIcon(s.icon, s.accent)}
              </span>
              <span
                className="font-display text-xl font-bold opacity-45 tabular-nums"
                style={{ color: s.accent }}
              >
                {s.step}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[#1D2D2A]">{s.title}</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[#425450]">{s.desc}</p>
            {idx < 2 && (
              <span
                aria-hidden="true"
                className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 h-7 w-7 items-center justify-center rounded-full bg-[#FFFDF9] border border-[#E7DEC9] text-[#52635F]"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* 3. Calm Age-by-Age Milestone Guide (0–6m, 6–12m, 1–2y, 2+y) */
export const MilestoneGuide: React.FC<{
  lang: Language;
  onAskStage: () => void;
}> = ({ lang, onAskStage }) => {
  const data = EXTRAS[lang].milestones;
  const [selectedId, setSelectedId] = useState<string>('0-6m');
  const activeStage = data.stages.find((s) => s.id === selectedId) || data.stages[0];

  return (
    <section className="rounded-[30px] bg-white border-2 border-[#ECE4D6] p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-xs sm:text-sm font-bold text-[#1D7A6E]">{data.kicker}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
          {data.heading}
        </h2>
        <p className="text-sm text-[#52635F] leading-relaxed">{data.sub}</p>
      </div>

      {/* 4 Age Stage Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {data.stages.map((stage) => {
          const isSelected = stage.id === activeStage.id;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={`rounded-2xl border-2 px-4 py-3 text-left transition-all cursor-pointer ${
                isSelected
                  ? `${stage.bg} ${stage.border} shadow-xs`
                  : 'bg-[#FAF8F4] border-transparent hover:border-[#E4DCCB]'
              }`}
            >
              <span
                className="font-display text-sm sm:text-base font-bold block tabular-nums"
                style={{ color: isSelected ? stage.accent : '#1D2D2A' }}
              >
                {stage.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Stage Detail Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeStage.id}-${lang}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className={`rounded-2xl ${activeStage.bg} border ${activeStage.border} p-5 sm:p-6 space-y-4`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3
              className="font-display text-lg sm:text-xl font-bold"
              style={{ color: activeStage.accent }}
            >
              {activeStage.title}
            </h3>
            <button
              type="button"
              onClick={onAskStage}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#1D7A6E] border border-[#DCEAE4] hover:bg-[#E5F4EF] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>{data.askBtn}</span>
            </button>
          </div>

          <ul className="space-y-2 text-sm text-[#243632]">
            {activeStage.signs.map((sign) => (
              <li key={sign} className="flex items-start gap-2.5">
                <Check
                  className="h-4 w-4 mt-0.5 shrink-0"
                  style={{ color: activeStage.accent }}
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs sm:text-sm font-medium text-[#4A5B57] pt-1 border-t border-black/5 flex items-start gap-2">
            <Heart className="h-4 w-4 text-[#E86F54] shrink-0 mt-0.5" />
            <span>{activeStage.reassurance}</span>
          </p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
};

/* 4. Success Stories (Verified Parent Testimonials on About Me) */
export const ParentKindWords: React.FC<{ lang: Language }> = ({ lang }) => {
  const data = EXTRAS[lang].parentWords;

  return (
    <section className="space-y-5">
      <div className="space-y-1 max-w-2xl">
        <p className="text-xs sm:text-sm font-bold text-[#E86F54]">{data.kicker}</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
          {data.heading}
        </h2>
        <p className="text-sm text-[#52635F]">{data.sub}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {data.items.map((item) => (
          <motion.blockquote
            key={item.author}
            whileHover={{ y: -3 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className={`rounded-[26px] ${item.bg} p-5 sm:p-6 flex flex-col justify-between space-y-4 border border-black/5`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Quote className="h-5 w-5 text-[#1D7A6E] opacity-65" />
                <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#1D7A6E] border border-[#CFE6DE]">
                  <BadgeCheck className="h-3.5 w-3.5 text-[#1D7A6E] shrink-0" />
                  <span>{data.verifiedLabel}</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-[#243632]">“{item.quote}”</p>
            </div>
            <footer className="pt-2.5 border-t border-black/5">
              <p className="text-xs font-bold text-[#1D2D2A]">{item.author}</p>
              <p className="text-[11px] font-medium text-[#52635F]">{item.context}</p>
            </footer>
          </motion.blockquote>
        ))}
      </div>
    </section>
  );
};

/* 5. 1-Tap "Share on WhatsApp" Referral Button */
export const ShareWhatsAppButton: React.FC<{ lang: Language }> = ({ lang }) => {
  const share = EXTRAS[lang].share;
  const pageUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareHref = `https://wa.me/?text=${encodeURIComponent(`${share.messagePrefix}${pageUrl}`)}`;

  return (
    <a
      href={shareHref}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-xl bg-[#E5F4EF] border border-[#BDE3D6] px-3 py-1.5 text-xs font-bold text-[#1D7A6E] hover:bg-[#D5EFE6] transition-colors whitespace-nowrap shrink-0"
    >
      <Share2 className="h-3.5 w-3.5" />
      <span>{share.btnLabel}</span>
    </a>
  );
};

/* 6. Floating Quick WhatsApp Button (bottom-right) + Cute Cartoon Dr. Shruti Corner Greeting (bottom-left) */
export const FloatingCornerBuddies: React.FC<{ lang: Language }> = ({ lang }) => {
  const data = EXTRAS[lang].floating;
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteIndex, setNoteIndex] = useState(0);

  const whatsappHref = `${DOCTOR_CONTACT.whatsappBase}?text=${encodeURIComponent(
    data.whatsappHello
  )}`;

  const handleMascotTap = () => {
    if (noteOpen) {
      setNoteIndex((prev) => (prev + 1) % data.mascotNotes.length);
    } else {
      setNoteOpen(true);
    }
  };

  return (
    <div className="no-print">
      {/* Bottom-Left: Cute Cartoon Dr. Shruti Corner Greeting Sticker */}
      <div className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2">
        <AnimatePresence>
          {noteOpen && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 360, damping: 26 }}
              className="relative max-w-[240px] rounded-2xl bg-white border-2 border-[#F3DC96] p-3.5 shadow-lg text-xs leading-relaxed text-[#1D2D2A]"
            >
              <button
                type="button"
                onClick={() => setNoteOpen(false)}
                aria-label="Close greeting"
                className="absolute top-2 right-2 text-[#7A8A86] hover:text-[#1D2D2A] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <p className="pr-4 font-medium flex items-start gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#E86F54] shrink-0 mt-0.5" />
                <span>{data.mascotNotes[noteIndex % data.mascotNotes.length]}</span>
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleMascotTap}
          whileHover={{ scale: 1.07, rotate: -4 }}
          whileTap={{ scale: 0.94 }}
          title={data.mascotTapHint}
          aria-label={data.mascotTapHint}
          className="group relative flex h-13 w-13 items-center justify-center rounded-full bg-white p-1 border-2 border-[#F4B942] shadow-[0_8px_22px_-6px_rgba(29,45,42,0.28)] cursor-pointer"
        >
          <img
            src="/favicon.png"
            alt="Dr. Shruti cartoon greeting"
            className="h-full w-full rounded-full object-cover"
          />
          <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#E86F54] text-[9px] font-bold text-white shadow-xs">
            hi
          </span>
        </motion.button>
      </div>

      {/* Bottom-Right: Floating Quick WhatsApp Button */}
      <motion.a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2, scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-label={data.whatsappLabel}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#1D7A6E] px-4 py-3 text-xs sm:text-sm font-bold text-white shadow-[0_8px_24px_-6px_rgba(29,122,110,0.55)] border-2 border-[#BFE6D9] hover:bg-[#166056] transition-colors"
      >
        <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
        <span className="hidden sm:inline">{data.whatsappLabel}</span>
      </motion.a>
    </div>
  );
};
