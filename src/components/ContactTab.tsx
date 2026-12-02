import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Building2,
  Check,
  Copy,
  Home,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { DOCTOR_CONTACT, TranslationContent } from '../data/translations';
import { WhatsAppPaperPlaneArt } from './StorybookVisuals';

interface ContactTabProps {
  t: TranslationContent;
}

export const ContactTab: React.FC<ContactTabProps> = ({ t }) => {
  const [parentName, setParentName] = useState('');
  const [phone, setPhone] = useState('');
  const [childAge, setChildAge] = useState('');
  const [visitType, setVisitType] = useState<'home' | 'clinic'>('home');
  const [problem, setProblem] = useState('');
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const [copiedField, setCopiedField] = useState<'phone' | 'email' | null>(null);

  const buildWhatsAppUrl = () => {
    const typeText =
      visitType === 'home' ? t.contactPage.visitHome : t.contactPage.visitClinic;
    const message = [
      `Hello Dr. Shruti Prajapati,`,
      ``,
      `Name: ${parentName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Patient / Child Age: ${childAge.trim()}`,
      `Preferred Option: ${typeText}`,
      `Details / Problem: ${problem.trim()}`,
    ].join('\n');

    return `${DOCTOR_CONTACT.whatsappBase}?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parentName.trim() || !phone.trim() || !childAge.trim() || !problem.trim()) {
      return;
    }

    const url = buildWhatsAppUrl();
    setSentUrl(url);

    // Safe anchor click (avoids window.open while opening WhatsApp directly)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async (value: string, field: 'phone' | 'email') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="space-y-10"
    >
      {/* Header */}
      <section className="max-w-2xl space-y-2.5">
        <p className="text-xs sm:text-sm font-bold text-[#E86F54]">
          {t.contactPage.kicker}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1D2D2A]">
          {t.contactPage.heading}
        </h1>
        <p className="text-base text-[#52635F] leading-relaxed">{t.contactPage.sub}</p>
      </section>

      {/* Main Split: WhatsApp Inquiry Form (Left 7 cols) + Visual & Direct Cards (Right 5 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        {/* Direct-to-WhatsApp Form */}
        <div className="lg:col-span-7 rounded-[30px] border-2 border-[#BCE3D6] bg-white p-6 sm:p-8 shadow-[0_18px_40px_-24px_rgba(29,122,110,0.22)]">
          {sentUrl ? (
            <div className="py-6 space-y-5 text-center sm:text-left">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#DFF5EE] text-[#1D7A6E]">
                <MessageCircle className="h-7 w-7" />
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-bold text-[#1D2D2A]">
                  {t.contactPage.sentSuccessTitle}
                </h2>
                <p className="text-sm text-[#52635F] leading-relaxed">
                  {t.contactPage.sentSuccessDesc}
                </p>
              </div>

              <div className="rounded-2xl bg-[#F4F8F6] border border-[#DCEAE4] p-4 text-left text-xs sm:text-sm text-[#2C3F3B] space-y-1">
                <p>
                  <strong>{t.contactPage.nameLabel}:</strong> {parentName}
                </p>
                <p>
                  <strong>{t.contactPage.phoneLabel}:</strong> {phone}
                </p>
                <p>
                  <strong>{t.contactPage.ageLabel}:</strong> {childAge}
                </p>
                <p>
                  <strong>{t.contactPage.problemLabel}:</strong> {problem}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={sentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#1D7A6E] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_0_#135249] hover:bg-[#17645A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.contactPage.openAgainBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSentUrl(null)}
                  className="rounded-2xl border-2 border-[#E4DDD0] bg-[#FFFDF9] px-5 py-2.5 text-sm font-semibold text-[#1D2D2A] hover:bg-[#FFF5D6] cursor-pointer"
                >
                  {t.contactPage.sendAnotherBtn}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1 border-b border-[#EFEAE0] pb-4">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1D2D2A]">
                  {t.contactPage.formTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#52635F]">{t.contactPage.formSub}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-parent-name"
                    className="block text-xs font-bold text-[#2C3E3A]"
                  >
                    {t.contactPage.nameLabel} *
                  </label>
                  <input
                    id="wa-parent-name"
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder={t.contactPage.namePlaceholder}
                    className="w-full rounded-xl border-2 border-[#E6DFD3] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1D2D2A] placeholder:text-[#9AA8A3] focus:border-[#1D7A6E] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-parent-phone"
                    className="block text-xs font-bold text-[#2C3E3A]"
                  >
                    {t.contactPage.phoneLabel} *
                  </label>
                  <input
                    id="wa-parent-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.contactPage.phonePlaceholder}
                    className="w-full rounded-xl border-2 border-[#E6DFD3] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1D2D2A] placeholder:text-[#9AA8A3] focus:border-[#1D7A6E] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="wa-child-age"
                    className="block text-xs font-bold text-[#2C3E3A]"
                  >
                    {t.contactPage.ageLabel} *
                  </label>
                  <input
                    id="wa-child-age"
                    type="text"
                    required
                    value={childAge}
                    onChange={(e) => setChildAge(e.target.value)}
                    placeholder={t.contactPage.agePlaceholder}
                    className="w-full rounded-xl border-2 border-[#E6DFD3] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1D2D2A] placeholder:text-[#9AA8A3] focus:border-[#1D7A6E] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-[#2C3E3A]">
                    {t.contactPage.visitTypeLabel}
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setVisitType('home')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        visitType === 'home'
                          ? 'border-[#1D7A6E] bg-[#E5F4EF] text-[#1D7A6E]'
                          : 'border-[#E6DFD3] bg-[#FFFDF9] text-[#52635F] hover:text-[#1D2D2A]'
                      }`}
                    >
                      <Home className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.contactPage.visitHome}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisitType('clinic')}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-xl border-2 px-3 py-2.5 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        visitType === 'clinic'
                          ? 'border-[#1D7A6E] bg-[#E5F4EF] text-[#1D7A6E]'
                          : 'border-[#E6DFD3] bg-[#FFFDF9] text-[#52635F] hover:text-[#1D2D2A]'
                      }`}
                    >
                      <Building2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{t.contactPage.visitClinic}</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="wa-problem"
                  className="block text-xs font-bold text-[#2C3E3A]"
                >
                  {t.contactPage.problemLabel} *
                </label>
                <textarea
                  id="wa-problem"
                  rows={3}
                  required
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  placeholder={t.contactPage.problemPlaceholder}
                  className="w-full rounded-xl border-2 border-[#E6DFD3] bg-[#FFFDF9] px-4 py-2.5 text-sm text-[#1D2D2A] placeholder:text-[#9AA8A3] focus:border-[#1D7A6E] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <p className="text-xs text-[#52635F]">{t.contactPage.feeReminder}</p>
                <motion.button
                  type="submit"
                  whileHover={{ y: -1 }}
                  whileTap={{ y: 2 }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#1D7A6E] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_0_#135249] hover:bg-[#17645A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>{t.contactPage.sendBtn}</span>
                </motion.button>
              </div>
            </form>
          )}
        </div>

        {/* Right Column: Cheerful Paper Plane Visual + Quick Call / Email / Clinic Info */}
        <div className="lg:col-span-5 space-y-5">
          <WhatsAppPaperPlaneArt />

          {/* Direct Call Card */}
          <div className="rounded-[24px] bg-[#FFF5D6] border border-[#F3DC96] p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#A6720A]">
                <Phone className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#7A560C]">
                  {t.contactPage.callTitle}
                </p>
                <a
                  href={DOCTOR_CONTACT.phoneHref}
                  className="font-display text-base font-bold text-[#1D2D2A] hover:underline tabular-nums block"
                >
                  {DOCTOR_CONTACT.phone}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(DOCTOR_CONTACT.phoneDisplayShort, 'phone')}
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#1D2D2A] hover:bg-[#FAF6EC] shrink-0 cursor-pointer"
            >
              {copiedField === 'phone' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1D7A6E]" />
                  <span>{t.contactPage.copiedText}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.contactPage.copyText}</span>
                </>
              )}
            </button>
          </div>

          {/* Direct Email Card */}
          <div className="rounded-[24px] bg-[#FDECE6] border border-[#F6C8B8] p-5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-[#C45137]">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#913B27]">
                  {t.contactPage.emailTitle}
                </p>
                <a
                  href={`mailto:${DOCTOR_CONTACT.email}`}
                  className="text-xs sm:text-sm font-bold text-[#1D2D2A] hover:underline truncate block"
                >
                  {DOCTOR_CONTACT.email}
                </a>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleCopy(DOCTOR_CONTACT.email, 'email')}
              className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#1D2D2A] hover:bg-[#FAF6EC] shrink-0 cursor-pointer"
            >
              {copiedField === 'email' ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#1D7A6E]" />
                  <span>{t.contactPage.copiedText}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{t.contactPage.copyText}</span>
                </>
              )}
            </button>
          </div>

          {/* Clinic & Home Visits Summary */}
          <div className="rounded-[24px] bg-[#EAF3FC] border border-[#C6DFF7] p-5 space-y-3">
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-[#2B67A6]">{t.contactPage.clinicBoxTitle}</p>
              <p className="font-display text-base font-bold text-[#1D2D2A]">
                {t.contactPage.clinicBoxName}
              </p>
              <p className="text-xs text-[#3C5670] leading-relaxed">
                {t.contactPage.clinicBoxDesc}
              </p>
            </div>
            <div className="border-t border-[#CDE3F8] pt-3 space-y-0.5">
              <p className="text-xs font-bold text-[#1D7A6E]">{t.contactPage.homeBoxTitle}</p>
              <p className="text-xs text-[#3C5670] leading-relaxed">
                {t.contactPage.homeBoxDesc}
              </p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
