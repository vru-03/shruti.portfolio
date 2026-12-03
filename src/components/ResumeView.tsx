import React from 'react';
import { ArrowLeft, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { DOCTOR_CONTACT, TranslationContent } from '../data/translations';

interface ResumeViewProps {
  t: TranslationContent;
  onBack: () => void;
}

export const ResumeView: React.FC<ResumeViewProps> = ({ t, onBack }) => {
  return (
    <div className="max-w-3xl mx-auto pb-16 space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#E5DDD0] bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#1D2D2A] hover:bg-[#FFF5D6] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.resumeModal.backBtn}</span>
        </button>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl bg-[#1D7A6E] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-[0_3px_0_#135249] hover:bg-[#166056] transition-colors cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          <span>{t.resumeModal.printBtn}</span>
        </button>
      </div>

      {/* Printable Official Resume Sheet matching Dr. Shruti Prajapati's real verified resume */}
      <article className="rounded-[28px] border-2 border-[#E6DFD3] bg-white p-7 sm:p-10 shadow-sm space-y-8">
        <header className="border-b border-[#EDE7DC] pb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-bold text-[#1D2D2A]">
              Dr. Shruti Prajapati
            </h1>
            <p className="text-sm font-semibold text-[#1D7A6E]">
              Pediatric Physiotherapist · MPT (Pediatrics), BPT
            </p>
          </div>
          <div className="text-xs text-[#52635F] space-y-1 sm:text-right">
            <p className="inline-flex items-center gap-1.5 tabular-nums">
              <Phone className="h-3.5 w-3.5 text-[#1D7A6E]" />
              <span>{DOCTOR_CONTACT.phone}</span>
            </p>
            <br />
            <p className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-[#1D7A6E]" />
              <span>{DOCTOR_CONTACT.email}</span>
            </p>
          </div>
        </header>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#1D7A6E]">
            01. Professional Profile
          </h2>
          <p className="text-sm leading-relaxed text-[#455652]">
            Passionate and dedicated Pediatric Physiotherapist (MPT Pediatrics, Charusat University)
            with hands-on experience across child development centers, NICUs, and children’s
            hospitals. Committed to promoting mobility, independence, and joyful well-being through
            evidence-based, family-centred and child-centric care.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#1D7A6E]">
            02. Work Experience
          </h2>
          <ul className="space-y-3 text-sm text-[#2C3E3A]">
            <li className="rounded-2xl border border-[#EDE7DC] bg-[#FCFBF8] px-4 py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-bold text-[#1D2D2A]">
                  Full-Time Job · Pediatric Physiotherapist (Current)
                </p>
                <p className="text-xs sm:text-sm text-[#455652]">
                  Helping Hands Child Development &amp; Education Center
                </p>
              </div>
              <span className="inline-flex items-center gap-1 self-start rounded-lg border border-[#CBE6DC] bg-[#E8F6F1] px-2.5 py-1 text-xs font-semibold text-[#1D7A6E] shrink-0">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Anand, Gujarat</span>
              </span>
            </li>

            <li className="rounded-2xl border border-[#EDE7DC] bg-[#FCFBF8] px-4 py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-bold text-[#1D2D2A]">
                  Personal Home Visits (Ongoing)
                </p>
                <p className="text-xs sm:text-sm text-[#455652]">
                  Individual home-based physiotherapy sessions (work-based charges)
                </p>
              </div>
              <span className="inline-flex items-center gap-1 self-start rounded-lg border border-[#F3DC96] bg-[#FFF8DF] px-2.5 py-1 text-xs font-semibold text-[#8A6114] shrink-0">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Home-Based Visits</span>
              </span>
            </li>

            <li className="rounded-2xl border border-[#EDE7DC] bg-[#FCFBF8] px-4 py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-bold text-[#1D2D2A]">
                  On-Call Hospital Care &amp; NGO Seva (Ongoing)
                </p>
                <p className="text-xs sm:text-sm text-[#455652]">
                  Shaishav Hospital, Sadguru Children Hospital, and Saksham Divyang Center (NGO)
                </p>
              </div>
              <span className="inline-flex items-center gap-1 self-start rounded-lg border border-[#E6DFD3] bg-white px-2.5 py-1 text-xs font-semibold text-[#52635F] shrink-0">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Hospitals &amp; NGO</span>
              </span>
            </li>

            <li className="rounded-2xl border border-[#EDE7DC] bg-[#FCFBF8] px-4 py-3 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div className="space-y-0.5">
                <p className="font-bold text-[#1D2D2A]">
                  Previous Job · Pediatric Clinical Therapist
                </p>
                <p className="text-xs sm:text-sm text-[#455652]">
                  Relife Developmental Center for Children &amp; Adults (RDCC)
                </p>
              </div>
              <span className="inline-flex items-center gap-1 self-start rounded-lg border border-[#F4C8B9] bg-[#FEF0EB] px-2.5 py-1 text-xs font-semibold text-[#B94A32] shrink-0">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Vadodara, Gujarat</span>
              </span>
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#1D7A6E]">
            03. Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="rounded-2xl bg-[#F6F9F8] p-4 space-y-1">
              <p className="text-xs font-bold text-[#E86F54] tabular-nums">2023 – 2025 · GPA 8.12</p>
              <p className="font-bold text-[#1D2D2A]">Masters of Pediatric Physiotherapy (MPT)</p>
              <p className="text-xs text-[#52635F]">Charusat University</p>
            </div>
            <div className="rounded-2xl bg-[#F6F9F8] p-4 space-y-1">
              <p className="text-xs font-bold text-[#E86F54] tabular-nums">2018 – 2023 · GPA 7.60</p>
              <p className="font-bold text-[#1D2D2A]">Bachelors of Physiotherapy (BPT)</p>
              <p className="text-xs text-[#52635F]">Charusat University</p>
            </div>
          </div>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-sm font-bold tracking-wide text-[#1D7A6E]">
            04. PG Clinical Postings &amp; Certifications
          </h2>
          <ul className="space-y-1.5 text-sm text-[#455652]">
            <li>• Clinical Postings: Charusat Hospital (NICU &amp; Pediatric OPD), Kashiben Goverdhandas Children Hospital, Sparsh Physiotherapy Clinic, KM Patel College of Physiotherapy, Matruchhaya Orphanage</li>
            <li>• Workshop on Sensory Integration &amp; Symposium on Essential Newborn Care</li>
            <li>• Poster Presentation — 15th International Physiotherapy Summit (Physiofest 2025, RK University): <em>Parental &amp; Physiotherapist Rehabilitation Priorities for Cerebral Palsy in India</em></li>
            <li>• Webinars on Assistive Technology for Cerebral Palsy &amp; Duchenne Muscular Dystrophy Diagnosis</li>
          </ul>
        </section>

        <section className="border-t border-[#EDE7DC] pt-4 flex flex-wrap justify-between gap-3 text-xs text-[#52635F]">
          <p>
            <strong className="text-[#1D2D2A]">Languages:</strong> English · Gujarati · Hindi · Basic French
          </p>
          <p>
            <strong className="text-[#1D2D2A]">Interests:</strong> Art &amp; Craft · Reading · Trekking
          </p>
        </section>
      </article>
    </div>
  );
};
