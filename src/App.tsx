/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  FileText,
  Globe,
  GraduationCap,
  Heart,
  Home,
  MessageCircle,
  Palette,
  Phone,
  Sparkles,
} from 'lucide-react';
import { Header } from './components/Header';
import {
  AboutShrutiPortraitVisual,
  AmbientPlayBackdrop,
  ClinicIllustration,
  ColorfulServiceIcon,
  HomeVisitIllustration,
  LineArtHighFiveGraphic,
  LineArtParentChatGraphic,
  LineArtPlayMatGraphic,
  PlayfulDoctorHeroScene,
} from './components/StorybookVisuals';
import { ContactTab } from './components/ContactTab';
import { ResumeView } from './components/ResumeView';
import {
  FirstVisitStrip,
  FloatingCornerBuddies,
  FootstepDivider,
  MilestoneGuide,
  ParentKindWords,
  ShareWhatsAppButton,
} from './components/DelightSections';
import {
  DOCTOR_CONTACT,
  Language,
  TabId,
  TRANSLATIONS,
} from './data/translations';
import { EXTRAS, getTimeOfDayKey } from './data/extras';

const LANGUAGE_OPTIONS: { id: Language; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'gu', label: 'ગુજરાતી' },
  { id: 'hi', label: 'हिन्दी' },
];

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showResume, setShowResume] = useState(false);
  const [selectedQuickHelpId, setSelectedQuickHelpId] = useState<string>('baby');
  const [openWordId, setOpenWordId] = useState<string>('sensory-int');

  const t = TRANSLATIONS[lang];
  const activeQuickHelp =
    t.quickHelp.items.find((item) => item.id === selectedQuickHelpId) || t.quickHelp.items[0];

  const handleSelectTab = (tab: TabId) => {
    setShowResume(false);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenResume = () => {
    setShowResume(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFFDF9] text-[#1D2D2A]">
      <AmbientPlayBackdrop />

      <Header activeTab={activeTab} content={t} onSelectTab={handleSelectTab} />

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-5 sm:px-8 pt-6 pb-20">
        {/* Top Time-of-Day Greeting + Compact Trilingual Switcher Bar */}
        {!showResume && (
          <div className="flex flex-wrap items-center justify-between gap-2.5 pb-6">
            <p className="text-xs sm:text-sm font-semibold text-[#52635F] flex flex-wrap items-center gap-1.5">
              <span className="text-[#E86F54] font-bold">
                {EXTRAS[lang].greetings[getTimeOfDayKey()]}
              </span>
              <span aria-hidden="true" className="text-[#D4CCB9]">·</span>
              <span>{t.doctorTitle}</span>
            </p>

            <div
              role="group"
              aria-label={t.languageLabel}
              className="inline-flex items-center gap-0.5 rounded-xl bg-[#F4EFE4] p-0.5 border border-[#E7DEC9]"
            >
              <Globe className="h-3 w-3 text-[#52635F] ml-1.5 mr-0.5 hidden sm:block" />
              {LANGUAGE_OPTIONS.map((opt) => {
                const active = lang === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLang(opt.id)}
                    className={`relative rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active ? 'text-white' : 'text-[#52635F] hover:text-[#1D2D2A]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeLangPill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-[#1D7A6E]"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {showResume ? (
          <ResumeView
            t={t}
            onBack={() => {
              setShowResume(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : (
          <AnimatePresence mode="wait">
            {/* ================= TAB 1: HOME ================= */}
            {activeTab === 'home' && (
              <motion.div
                key={`home-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-14"
              >
                {/* Hero Split — PHOTO FIRST on Mobile (order-1 lg:order-2), Details Second on Mobile */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
                  {/* Illustrated Pediatric Doctor Portrait (Appears FIRST on mobile!) */}
                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <PlayfulDoctorHeroScene
                      doctorName={t.hero.badgeDoctor}
                      doctorSub={t.hero.badgeSub}
                    />
                  </div>

                  {/* Hero Copy & Tactile Buttons (Appears SECOND on mobile, LEFT on desktop) */}
                  <div className="order-2 lg:order-1 lg:col-span-7 space-y-5">
                    {/* Highlighted "I'm Dr. Shruti Prajapati" Callout */}
                    <div>
                      <p className="inline-block font-display text-lg sm:text-xl font-bold text-[#1D7A6E] bg-[#E3F5EE] px-4 py-1.5 rounded-2xl border border-[#BDE4D6]">
                        {t.hero.introHighlight}
                      </p>
                    </div>

                    <h1 className="font-display text-4xl sm:text-[3.1rem] leading-[1.12] tracking-tight text-[#1D2D2A]">
                      {t.hero.headingLine1}{' '}
                      <span className="relative inline-block text-[#E86F54]">
                        {t.hero.headingHighlight}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 220 14"
                          fill="none"
                          className="absolute -bottom-1.5 left-0 w-full h-3"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M3 10C58 3 158 3 217 9"
                            stroke="#F4B942"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>{' '}
                      {t.hero.headingLine2}
                    </h1>

                    <p className="text-base sm:text-[17px] leading-relaxed text-[#4B5D59] max-w-[54ch]">
                      {t.hero.subtitle}
                    </p>

                    <p className="text-sm font-semibold text-[#1D7A6E] italic">
                      “{t.hero.heartNote}”
                    </p>

                    {/* Creative Tactile Action Row: Contact Me + Resume PDF + See Services */}
                    <div className="flex flex-wrap items-center gap-3.5 pt-2">
                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 2 }}
                        onClick={() => handleSelectTab('contact')}
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#E86F54] px-6 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-[0_4px_0_#C24D33] hover:bg-[#DC6044] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Phone className="h-4 w-4" />
                        <span>{t.hero.primaryBtn}</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 2 }}
                        onClick={handleOpenResume}
                        className="inline-flex items-center gap-2 rounded-2xl bg-[#FFF4D1] border-2 border-[#F2CF72] px-5 py-3 text-sm sm:text-[15px] font-bold text-[#7A5406] shadow-[0_4px_0_#E6BE54] hover:bg-[#FCEBBD] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <FileText className="h-4 w-4" />
                        <span>{t.hero.resumeBtn}</span>
                      </motion.button>

                      <motion.button
                        type="button"
                        whileHover={{ x: 2 }}
                        onClick={() => handleSelectTab('services')}
                        className="inline-flex items-center gap-1.5 px-2 py-2.5 text-sm font-bold text-[#1D7A6E] hover:text-[#14584F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{t.hero.secondaryBtn}</span>
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </div>
                </section>

                {/* Animated Colorful 3-Tile Highlights */}
                <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="rounded-[26px] bg-[#E5F4EF] border border-[#C3E5D9] p-5 sm:p-6 space-y-2.5"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#1D7A6E] shadow-xs">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#1D2D2A]">
                      {t.highlights.clinicTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#3A534E] leading-relaxed">
                      {t.highlights.clinicSub}
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="rounded-[26px] bg-[#FFF5D6] border border-[#F3DC96] p-5 sm:p-6 space-y-2.5"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#A6720A] shadow-xs">
                      <Home className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#1D2D2A]">
                      {t.highlights.homeTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5A4B24] leading-relaxed">
                      {t.highlights.homeSub}
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                    className="rounded-[26px] bg-[#FDECE6] border border-[#F5C7B8] p-5 sm:p-6 space-y-2.5"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#C45137] shadow-xs">
                      <Heart className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-lg font-bold text-[#1D2D2A]">
                      {t.highlights.ageTitle}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#633C33] leading-relaxed">
                      {t.highlights.ageSub}
                    </p>
                  </motion.div>
                </section>

                {/* Playful Interactive "How Can I Support Your Child?" Visual Picker */}
                <section className="rounded-[32px] bg-[#F7F2E7] border border-[#EAE1CF] p-6 sm:p-9 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1.5">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
                        {t.quickHelp.heading}
                      </h2>
                      <p className="text-sm text-[#52635F]">{t.quickHelp.sub}</p>
                      <button
                        type="button"
                        onClick={() => handleSelectTab('services')}
                        className="inline-flex items-center gap-1.5 pt-1 text-xs sm:text-sm font-bold text-[#1D7A6E] hover:text-[#14584F] whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.quickHelp.seeAllLink}</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                    <LineArtPlayMatGraphic className="w-36 sm:w-44 h-auto shrink-0 self-end sm:self-center" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {t.quickHelp.items.map((item) => {
                      const isSelected = item.id === activeQuickHelp.id;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          whileHover={{ y: -3 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedQuickHelpId(item.id)}
                          className={`rounded-2xl border-2 p-4 text-left transition-all duration-150 flex items-center gap-3 cursor-pointer ${
                            isSelected
                              ? `${item.bg} ${item.border} shadow-sm`
                              : 'bg-white border-transparent hover:border-[#E5DEC9]'
                          }`}
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/90">
                            <ColorfulServiceIcon type={item.iconType} color={item.accent} />
                          </span>
                          <span
                            className="font-display text-sm sm:text-[15px] font-bold leading-snug"
                            style={{ color: isSelected ? item.accent : '#1D2D2A' }}
                          >
                            {item.title}
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${activeQuickHelp.id}-${lang}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.16 }}
                      className="rounded-2xl bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#EBE3D4]"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#E5F4EF] text-[#1D7A6E]">
                          <Sparkles className="h-5 w-5" />
                        </span>
                        <p className="text-sm sm:text-[15px] leading-relaxed text-[#2A3B37]">
                          {activeQuickHelp.reply}
                        </p>
                      </div>
                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ y: 2 }}
                        onClick={() => handleSelectTab('contact')}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#1D7A6E] px-4 py-2.5 text-xs font-bold text-white shadow-[0_3px_0_#135249] hover:bg-[#166056] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t.contactCta}</span>
                      </motion.button>
                    </motion.div>
                  </AnimatePresence>
                </section>

                <FootstepDivider />

                {/* What Happens in the First Visit? 3-Step Visual Strip */}
                <FirstVisitStrip lang={lang} />

                <FootstepDivider />

                {/* Calm Age-by-Age Milestone Guide (0–6m, 6–12m, 1–2y, 2+y) */}
                <MilestoneGuide lang={lang} onAskStage={() => handleSelectTab('contact')} />

                <FootstepDivider />

                {/* Dedicated Resume PDF Spotlight Banner on Home Page */}
                <section className="rounded-[28px] bg-gradient-to-r from-[#EAF3FC] via-[#F2F7FD] to-[#E5F4EF] border-2 border-[#CBE0F5] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#2B67A6] shadow-xs">
                      <FileText className="h-6 w-6" />
                    </span>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-[#2B67A6]">{t.resumeStrip.kicker}</p>
                      <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1D2D2A]">
                        {t.resumeStrip.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-[#4B6073] max-w-xl">
                        {t.resumeStrip.sub}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    onClick={handleOpenResume}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#2B67A6] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_0_#1D4875] hover:bg-[#22548A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
                  >
                    <FileText className="h-4 w-4" />
                    <span>{t.resumeStrip.btnText}</span>
                  </motion.button>
                </section>
              </motion.div>
            )}

            {/* ================= TAB 2: SERVICES ================= */}
            {activeTab === 'services' && (
              <motion.div
                key={`services-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                <section className="max-w-4xl space-y-3">
                  <p className="text-xs sm:text-sm font-bold text-[#1D7A6E]">
                    {t.servicesPage.kicker}
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold leading-[1.2] tracking-tight text-[#1D2D2A]">
                    <span>{t.servicesPage.headingLead} </span>
                    <span className="inline sm:block lg:inline mt-0 sm:mt-1 lg:mt-0">
                      <span className="inline-block rounded-xl bg-[#E3F5EE] px-2.5 py-0.5 text-[#1D7A6E] sm:whitespace-nowrap">
                        {t.servicesPage.headingSpot1}
                      </span>{' '}
                      <span className="font-medium text-[#52635F]">{t.servicesPage.headingJoin}</span>{' '}
                      <span className="relative inline-block text-[#E86F54] sm:whitespace-nowrap">
                        {t.servicesPage.headingSpot2}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 220 12"
                          fill="none"
                          className="absolute -bottom-1 left-0 w-full h-2.5"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M3 9C62 2.5 156 2.5 217 8.5"
                            stroke="#F4B942"
                            strokeWidth="4"
                            strokeLinecap="round"
                          />
                        </svg>
                      </span>
                    </span>
                  </h1>
                  <p className="text-base text-[#52635F] leading-relaxed max-w-2xl">
                    {t.servicesPage.sub}
                  </p>
                </section>

                {/* Illustrated Clinic Role vs Home Visits Spread */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="rounded-[28px] bg-[#E5F4EF] border border-[#C0E3D7] p-5 sm:p-6 space-y-4"
                  >
                    <ClinicIllustration />
                    <div className="space-y-2 px-1">
                      <h2 className="font-display text-2xl font-bold text-[#1D2D2A]">
                        {t.servicesPage.clinicCardTitle}
                      </h2>
                      <p className="text-sm font-bold text-[#1D7A6E]">
                        {t.servicesPage.clinicCardClinicName}
                      </p>
                      <p className="text-sm leading-relaxed text-[#38504B]">
                        {t.servicesPage.clinicCardDesc}
                      </p>
                    </div>
                  </motion.article>

                  <motion.article
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                    className="rounded-[28px] bg-[#FFF5D6] border border-[#F3DC96] p-5 sm:p-6 space-y-4"
                  >
                    <HomeVisitIllustration />
                    <div className="space-y-2 px-1">
                      <h2 className="font-display text-2xl font-bold text-[#1D2D2A]">
                        {t.servicesPage.homeCardTitle}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#524520]">
                        {t.servicesPage.homeCardDesc}
                      </p>
                      <p className="pt-1 text-xs sm:text-sm font-bold text-[#966506]">
                        {t.servicesPage.homeCardNote}
                      </p>
                    </div>
                  </motion.article>
                </section>

                {/* 6 Colorful Animated Service Cards */}
                <section className="space-y-5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
                    {t.servicesPage.listHeading}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {t.servicesPage.items.map((svc, idx) => (
                      <motion.article
                        key={svc.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.04, duration: 0.25 }}
                        whileHover={{ y: -5, rotate: idx % 2 === 0 ? -0.4 : 0.4 }}
                        className={`rounded-[26px] ${svc.cardBg} border ${svc.borderColor} p-6 flex flex-col justify-between space-y-4`}
                      >
                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`flex h-13 w-13 items-center justify-center rounded-2xl ${svc.iconBg}`}
                            >
                              <ColorfulServiceIcon type={svc.iconType} color={svc.accentColor} />
                            </span>
                            <span className="text-xs font-semibold text-[#52635F] tabular-nums">
                              {svc.age}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-bold text-[#1D2D2A] leading-snug">
                            {svc.title}
                          </h3>
                          <p className="text-sm leading-relaxed text-[#455652]">{svc.shortDesc}</p>
                        </div>
                      </motion.article>
                    ))}
                  </div>
                </section>

                {/* Parents & All Ages General Physiotherapy Callout */}
                <motion.section
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="rounded-[28px] bg-gradient-to-br from-[#F3EEFB] via-[#FAF7FE] to-[#EAF5F1] border-2 border-[#D9CCF2] p-6 sm:p-8 space-y-5"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
                    <div className="space-y-2 max-w-2xl">
                      <p className="text-xs sm:text-sm font-bold text-[#664CB0]">
                        {t.servicesPage.allAgesCard.kicker}
                      </p>
                      <h2 className="font-display text-2xl sm:text-[1.7rem] font-bold text-[#1D2D2A] leading-snug">
                        {t.servicesPage.allAgesCard.title}
                      </h2>
                      <p className="text-sm sm:text-[15px] leading-relaxed text-[#424E59]">
                        {t.servicesPage.allAgesCard.desc}
                      </p>
                    </div>
                    <LineArtParentChatGraphic className="w-36 sm:w-44 h-auto shrink-0 self-end md:self-center" />
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#2A3B37]">
                    {t.servicesPage.allAgesCard.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 rounded-2xl bg-white/85 border border-[#E5DDF5] px-4 py-3"
                      >
                        <Check className="h-4 w-4 text-[#664CB0] mt-0.5 shrink-0" />
                        <span className="font-medium">{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.section>

                {/* Parent-Friendly Guide: Heavy Medical Words & Therapies Explained Simply */}
                <section className="rounded-[30px] bg-white border-2 border-[#ECE4D6] p-6 sm:p-8 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                      <p className="text-xs sm:text-sm font-bold text-[#E86F54]">
                        {t.servicesPage.simpleWords.kicker}
                      </p>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1D2D2A]">
                        {t.servicesPage.simpleWords.heading}
                      </h2>
                      <p className="text-sm text-[#52635F] leading-relaxed">
                        {t.servicesPage.simpleWords.sub}
                      </p>
                    </div>
                    <LineArtHighFiveGraphic className="w-40 sm:w-48 h-auto shrink-0 self-end md:self-center" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-start">
                    {t.servicesPage.simpleWords.items.map((word) => {
                      const isOpen = openWordId === word.id;
                      return (
                        <div
                          key={word.id}
                          className={`rounded-2xl border transition-colors ${
                            isOpen
                              ? `${word.bg} border-[#DDD4C4]`
                              : 'bg-[#FAF8F4] border-[#EFE8DA] hover:border-[#DCD3C2]'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenWordId(isOpen ? '' : word.id)}
                            aria-expanded={isOpen}
                            className="w-full px-5 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                          >
                            <div className="space-y-0.5">
                              <h3
                                className="font-display text-base font-bold leading-snug"
                                style={{ color: isOpen ? word.accent : '#1D2D2A' }}
                              >
                                {word.term}
                              </h3>
                              <p className="text-xs font-medium text-[#5C6D69]">{word.shortTag}</p>
                            </div>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-[#52635F] transition-transform duration-200 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: 'auto', opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="px-5 pb-4 pt-1 space-y-2.5 text-xs sm:text-sm leading-relaxed border-t border-black/5">
                                  <p className="text-[#263834]">
                                    <span
                                      className="font-bold mr-1.5"
                                      style={{ color: word.accent }}
                                    >
                                      {t.servicesPage.simpleWords.meaningLabel}:
                                    </span>
                                    {word.simpleMeaning}
                                  </p>
                                  <p className="text-[#455652]">
                                    <span className="font-bold text-[#1D7A6E] mr-1.5">
                                      {t.servicesPage.simpleWords.therapyLabel}:
                                    </span>
                                    {word.howItHelps}
                                  </p>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* Friendly WhatsApp CTA Ribbon */}
                <section className="rounded-[28px] bg-[#1D7A6E] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-2xl">
                    <h2 className="font-display text-2xl font-bold">
                      {t.servicesPage.feeRibbonTitle}
                    </h2>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[#DDF3EC]">
                      {t.servicesPage.feeRibbonText}
                    </p>
                  </div>
                  <motion.button
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ y: 2 }}
                    onClick={() => handleSelectTab('contact')}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#F4B942] px-6 py-3 text-sm font-bold text-[#1D2D2A] shadow-[0_4px_0_#C99220] hover:bg-[#E8AC31] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-center"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{t.servicesPage.feeRibbonBtn}</span>
                  </motion.button>
                </section>
              </motion.div>
            )}

            {/* ================= TAB 3: ABOUT ME (BIG "Meet Dr. Shruti Prajapati" Spotlight!) ================= */}
            {activeTab === 'about' && (
              <motion.div
                key={`about-${lang}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-12"
              >
                {/* Big Show-Stopping "Dr. Shruti Prajapati" Portrait Spotlight (PHOTO FIRST on mobile!) */}
                <section className="rounded-[34px] bg-gradient-to-br from-[#FFF6DC] via-[#FFFDF9] to-[#E5F4EF] border-2 border-[#ECE2CE] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                  {/* Illustrated Portrait Medallion — FIRST on mobile */}
                  <div className="order-1 lg:order-2 lg:col-span-5">
                    <AboutShrutiPortraitVisual />
                  </div>

                  {/* Huge Name & Heartfelt Personal Story — SECOND on mobile */}
                  <div className="order-2 lg:order-1 lg:col-span-7 space-y-4">
                    <p className="text-xs sm:text-sm font-bold text-[#E86F54]">
                      {t.aboutPage.kicker}
                    </p>
                    <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold leading-[1.08] tracking-tight text-[#1D2D2A]">
                      {t.aboutPage.heroName}
                    </h1>
                    <p className="text-sm sm:text-base font-bold text-[#1D7A6E]">
                      {t.aboutPage.heroRole}
                    </p>
                    <p className="text-base leading-relaxed text-[#384A46] pt-1">
                      {t.aboutPage.story1}
                    </p>
                    <p className="text-sm sm:text-base leading-relaxed text-[#52635F]">
                      {t.aboutPage.story2}
                    </p>

                    {/* Heartfelt Special-Ability Belief Quote */}
                    <div className="rounded-2xl bg-white/90 border border-[#DCEAE4] p-4 sm:p-5">
                      <p className="font-display text-sm sm:text-base font-semibold text-[#1D7A6E] leading-relaxed">
                        “{t.aboutPage.heartPromise}”
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[#52635F] pt-1">
                      <Palette className="h-4 w-4 text-[#E86F54] shrink-0" />
                      <span>{t.aboutPage.hobbyLine}</span>
                    </div>
                  </div>
                </section>

                {/* 3 Colorful Personality Pillars */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {t.aboutPage.pillars.map((pillar) => (
                    <motion.div
                      key={pillar.title}
                      whileHover={{ y: -4 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className={`rounded-[26px] ${pillar.bg} p-6 space-y-2`}
                    >
                      <h2
                        className="font-display text-xl font-bold"
                        style={{ color: pillar.accent }}
                      >
                        {pillar.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-[#3E504C]">{pillar.desc}</p>
                    </motion.div>
                  ))}
                </section>

                <FootstepDivider />

                {/* Parent Kind Words / Feedback Strip */}
                <ParentKindWords lang={lang} />

                <FootstepDivider />

                {/* Visual Education & Work Experience Timeline Cards */}
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                  {/* Education */}
                  <div className="lg:col-span-5 rounded-[28px] border-2 border-[#ECE4D6] bg-white p-6 sm:p-7 space-y-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFF5D6] text-[#A6720A]">
                        <GraduationCap className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#1D2D2A]">
                        {t.aboutPage.eduHeading}
                      </h2>
                    </div>

                    <div className="space-y-4">
                      {t.aboutPage.education.map((edu) => (
                        <div
                          key={edu.title}
                          className="rounded-2xl bg-[#FAF7F0] p-4 space-y-1 border border-[#EFE8DA]"
                        >
                          <p className="text-xs font-bold text-[#E86F54] tabular-nums">
                            {edu.year}
                          </p>
                          <h3 className="font-display text-base font-bold text-[#1D2D2A]">
                            {edu.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#52635F]">{edu.sub}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Real Work Experience (Actual Jobs + Home Visits) */}
                  <div className="lg:col-span-7 rounded-[28px] border-2 border-[#ECE4D6] bg-white p-6 sm:p-7 space-y-5">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E5F4EF] text-[#1D7A6E]">
                        <Briefcase className="h-5 w-5" />
                      </span>
                      <h2 className="font-display text-xl font-bold text-[#1D2D2A]">
                        {t.aboutPage.expHeading}
                      </h2>
                    </div>

                    <div className="space-y-3.5">
                      {t.aboutPage.experience.map((exp) => (
                        <div
                          key={exp.role}
                          className={`rounded-2xl p-4 space-y-0.5 border ${
                            exp.current
                              ? 'bg-[#F0F9F5] border-[#C6E6DA]'
                              : 'bg-[#FAF8F4] border-[#EFE9DD]'
                          }`}
                        >
                          <h3 className="text-sm sm:text-[15px] font-bold text-[#1D2D2A]">
                            {exp.role}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#52635F]">{exp.place}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Workshops & Conference Recognition */}
                <section className="rounded-[28px] bg-[#EAF3FC] border border-[#C6DFF7] p-6 sm:p-8 space-y-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#2B67A6]">
                      <Award className="h-5 w-5" />
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#1D2D2A]">
                      {t.aboutPage.certHeading}
                    </h2>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#2A425C]">
                    {t.aboutPage.certifications.map((cert) => (
                      <li key={cert} className="flex items-start gap-2.5">
                        <Check className="h-4 w-4 text-[#2B67A6] mt-0.5 shrink-0" />
                        <span>{cert}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </motion.div>
            )}

            {/* ================= TAB 4: CONTACT (With Direct WhatsApp Form!) ================= */}
            {activeTab === 'contact' && <ContactTab key={`contact-${lang}`} t={t} />}
          </AnimatePresence>
        )}
      </main>

      {/* Warm Footer with 1-Tap WhatsApp Share Referral */}
      <footer className="no-print border-t border-[#EDE6D8] bg-[#FAF5EA]">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 pt-6 pb-20 sm:pb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#52635F]">
          <p className="font-semibold text-[#1D2D2A]">{t.footerNote}</p>
          <div className="flex flex-wrap items-center gap-3.5">
            <ShareWhatsAppButton lang={lang} />
            <button
              type="button"
              onClick={handleOpenResume}
              className="font-semibold text-[#2B67A6] hover:underline cursor-pointer"
            >
              {t.hero.resumeBtn}
            </button>
            <span aria-hidden="true" className="text-[#D4CCB9]">·</span>
            <a
              href={DOCTOR_CONTACT.phoneHref}
              className="font-bold text-[#1D7A6E] hover:underline tabular-nums"
            >
              {DOCTOR_CONTACT.phone}
            </a>
            <span aria-hidden="true" className="text-[#D4CCB9]">·</span>
            <a
              href={`mailto:${DOCTOR_CONTACT.email}`}
              className="hover:text-[#1D7A6E] transition-colors"
            >
              {DOCTOR_CONTACT.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Floating Quick WhatsApp Button + Cute Cartoon Dr. Shruti Greeting Sticker */}
      <FloatingCornerBuddies lang={lang} />
    </div>
  );
}
