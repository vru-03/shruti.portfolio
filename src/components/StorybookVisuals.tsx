import React from 'react';
import { motion } from 'motion/react';
import { ServiceItem } from '../data/translations';

/* Ambient subtle storybook background shapes so canvas never feels empty/blank */
export const AmbientPlayBackdrop: React.FC = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
  >
    <div className="absolute -top-28 -right-24 h-[420px] w-[420px] rounded-full bg-[#FFF2C7]/55 blur-3xl" />
    <div className="absolute top-[36%] -left-32 h-[380px] w-[380px] rounded-full bg-[#DCF3EB]/55 blur-3xl" />
    <div className="absolute -bottom-24 right-[15%] h-[340px] w-[340px] rounded-full bg-[#FCE5DC]/50 blur-3xl" />
  </div>
);

const DR_SHRUTI_PHOTO_URL = '/assets/aistudio/PXL_20241227_074706712.PORTRAIT_bb98198e.jpg';

/* 1. Home Hero: Dr. Shruti's Real Portrait in a Joyful Pediatric Storybook Frame */
export const PlayfulDoctorHeroScene: React.FC<{
  doctorName: string;
  doctorSub: string;
}> = ({ doctorName, doctorSub }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 210, damping: 20 }}
      className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
    >
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#FFF4D1] via-[#E8F6F1] to-[#FDEAE2] p-4 sm:p-5 border-2 border-[#EDE3D2] shadow-[0_24px_56px_-26px_rgba(29,45,42,0.18)]">
        {/* Decorative floating corner pediatric accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -top-3 -left-3 h-24 w-24 opacity-80"
          fill="none"
        >
          <path d="M10 92C10 46 46 10 92 10" stroke="#F9C6B6" strokeWidth="10" strokeLinecap="round" />
          <path d="M24 92C24 54 54 24 92 24" stroke="#FDE18E" strokeWidth="9" strokeLinecap="round" />
          <path d="M38 92C38 62 62 38 92 38" stroke="#BCE4D6" strokeWidth="8" strokeLinecap="round" />
        </svg>

        {/* Real Portrait Photo Frame — cropped cleanly onto Dr. Shruti's smiling face & upper body */}
        <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[28px] border-[3px] border-white bg-[#E5F4EF] shadow-inner">
          <img
            src={DR_SHRUTI_PHOTO_URL}
            alt="Dr. Shruti Prajapati, Pediatric Physiotherapist"
            loading="eager"
            className="h-full w-full object-cover object-bottom scale-[1.28] origin-[50%_92%]"
          />

          {/* Subtle warm bottom vignette for smooth visual transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#1D2D2A]/18 to-transparent"
          />

          {/* Floating cheerful pediatric medical cross sticker (top-right) */}
          <div
            aria-hidden="true"
            className="animate-float-slow absolute top-3.5 right-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/95 shadow-md border border-[#DCEEE7]"
          >
            <svg viewBox="0 0 28 28" className="h-7 w-7" fill="none">
              <rect x="11.5" y="4" width="5" height="20" rx="2.5" fill="#1D7A6E" />
              <rect x="4" y="11.5" width="20" height="5" rx="2.5" fill="#1D7A6E" />
              <circle cx="22.5" cy="5.5" r="2.5" fill="#F4B942" />
            </svg>
          </div>

          {/* Floating playful star & heart doodle sticker (top-left) */}
          <div
            aria-hidden="true"
            className="animate-float-gentle absolute top-4 left-3.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF5D6]/95 shadow-sm border border-[#F3D57C]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
              <path
                d="M12 20s-7-4.2-7-9.2A4 4 0 0 1 12 8.2a4 4 0 0 1 7 2.6C19 15.8 12 20 12 20z"
                fill="#E86F54"
              />
            </svg>
          </div>
        </div>

        {/* Highlighted "I'm Dr. Shruti Prajapati" Nameplate */}
        <div className="mt-3.5 rounded-2xl bg-white/95 backdrop-blur-sm border border-[#E5EAE6] px-4 py-3.5 flex items-center justify-between gap-3 shadow-xs">
          <div>
            <p className="font-display text-base sm:text-lg font-bold text-[#1D2D2A] leading-snug">
              {doctorName}
            </p>
            <p className="text-xs font-medium text-[#52635F]">{doctorSub}</p>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DFF5EE] text-[#1D7A6E]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="M12 5v14M5 12h14" strokeLinecap="round" />
            </svg>
          </span>
        </div>
      </div>
    </motion.div>
  );
};

/* 2. Services Tab: Colorful Kids' Clinic Room Illustration */
export const ClinicIllustration: React.FC = () => (
  <svg
    viewBox="0 0 380 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Colorful kids pediatric clinic room with bunting flags, birch ladders, rainbow mats, and therapy ball"
    className="w-full h-44 object-cover rounded-2xl"
  >
    <rect width="380" height="175" fill="#DFF2EB" />
    {/* Sunny window */}
    <rect x="236" y="18" width="114" height="106" rx="14" fill="#FFFDF7" stroke="#C5E2D7" strokeWidth="2" />
    <circle cx="312" cy="48" r="18" fill="#FFE082" />
    <line x1="293" y1="18" x2="293" y2="124" stroke="#DCECE6" strokeWidth="1.5" />
    <line x1="236" y1="71" x2="350" y2="71" stroke="#DCECE6" strokeWidth="1.5" />

    {/* Playful bunting flags */}
    <path d="M16 14Q120 42 224 14" stroke="#A7C9BC" strokeWidth="1.5" />
    <polygon points="40,21 56,24 46,39" fill="#EE7B63" />
    <polygon points="78,27 94,29 85,44" fill="#F4B942" />
    <polygon points="118,29 134,29 126,45" fill="#4689C8" />
    <polygon points="158,26 174,24 167,40" fill="#7C63C4" />

    {/* Birch Swedish wall ladder */}
    <rect x="34" y="42" width="7" height="94" rx="3" fill="#CFA97E" />
    <rect x="96" y="42" width="7" height="94" rx="3" fill="#CFA97E" />
    {[56, 74, 92, 110, 126].map((y) => (
      <rect key={y} x="38" y={y} width="62" height="5.5" rx="2.75" fill="#E3C49E" />
    ))}

    {/* Colorful floor play mats */}
    <rect x="18" y="134" width="116" height="26" rx="8" fill="#8CCCB9" />
    <rect x="134" y="134" width="114" height="26" rx="8" fill="#F9DF96" />
    <rect x="248" y="134" width="114" height="26" rx="8" fill="#F7C5B7" />

    {/* Bouncing therapy ball & stepping stones */}
    <g className="animate-float-gentle">
      <circle cx="152" cy="108" r="24" fill="#EE7B63" />
      <path d="M139 98C144 92 154 90 162 93" stroke="#FFFDF9" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </g>
    <path d="M196 140C196 131 204 127 216 127C228 127 236 131 236 140H196Z" fill="#4689C8" />
    <path d="M254 140C254 132 262 128 272 128C282 128 290 132 290 140H254Z" fill="#7C63C4" />
  </svg>
);

/* 3. Services Tab: Cozy Home Visit Illustration */
export const HomeVisitIllustration: React.FC = () => (
  <svg
    viewBox="0 0 380 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Cozy sunny home living room with Dr. Shruti's pastel therapy bag, wooden ring stacker, and soft rug"
    className="w-full h-44 object-cover rounded-2xl"
  >
    <rect width="380" height="175" fill="#FCEEC8" />
    {/* Cozy house roofline silhouette & sunlit arch */}
    <path d="M238 66C238 36 262 16 292 16C322 16 346 36 346 66V134H238V66Z" fill="#FFFDF9" stroke="#F0D99B" strokeWidth="2" />
    <circle cx="308" cy="54" r="15" fill="#F4B942" fillOpacity="0.85" />
    <path d="M262 96C274 86 290 86 302 96" stroke="#C5E2D7" strokeWidth="3" strokeLinecap="round" />

    {/* Warm woven home rug */}
    <rect x="24" y="132" width="332" height="28" rx="14" fill="#F2D7A1" />
    <line x1="48" y1="146" x2="332" y2="146" stroke="#E4C17E" strokeWidth="2" strokeDasharray="6 6" />

    {/* Doctor's cheerful portable home-visit kit bag */}
    <path d="M74 84C74 66 86 58 100 58C114 58 126 66 126 84" stroke="#1D7A6E" strokeWidth="5" strokeLinecap="round" />
    <rect x="50" y="82" width="100" height="60" rx="14" fill="#FFFFFF" stroke="#1D7A6E" strokeWidth="2.2" />
    <circle cx="100" cy="112" r="16" fill="#E5F4EF" />
    <rect x="97.5" y="103" width="5" height="18" rx="2.5" fill="#E86F54" />
    <rect x="91" y="109.5" width="18" height="5" rx="2.5" fill="#E86F54" />

    {/* Wooden rainbow ring stacker */}
    <rect x="190" y="80" width="7" height="60" rx="3.5" fill="#C9A276" />
    <rect x="172" y="128" width="43" height="12" rx="6" fill="#EE7B63" />
    <rect x="177" y="116" width="33" height="11" rx="5.5" fill="#F4B942" />
    <rect x="181" y="105" width="25" height="10" rx="5" fill="#1D7A6E" />
    <rect x="185" y="95" width="17" height="9" rx="4.5" fill="#4689C8" />

    {/* Floating sky sensory ball */}
    <g className="animate-float-slow">
      <circle cx="272" cy="120" r="20" fill="#4689C8" />
      <circle cx="265" cy="113" r="3.5" fill="#FFFFFF" fillOpacity="0.7" />
    </g>
  </svg>
);

/* 4. About Tab: Dr. Shruti's Real Photo inside Decorative Sunburst Medallion + Floating Stickers */
export const AboutShrutiPortraitVisual: React.FC = () => (
  <div className="relative mx-auto flex items-center justify-center w-full max-w-[320px] py-3">
    {/* Soft decorative dashed sunburst backdrop */}
    <div className="relative flex h-64 w-64 sm:h-72 sm:w-72 items-center justify-center rounded-full bg-[#FFF4D1] p-3">
      <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-dashed border-[#F4B942] bg-white p-2.5">
        <div className="h-full w-full overflow-hidden rounded-full bg-[#E5F4EF] shadow-inner">
          <img
            src={DR_SHRUTI_PHOTO_URL}
            alt="Dr. Shruti Prajapati smiling warmly"
            className="h-full w-full object-cover object-bottom scale-[1.35] origin-[50%_90%]"
          />
        </div>
      </div>

      {/* Floating Art & Craft Palette Sticker (top-left) */}
      <div
        aria-hidden="true"
        className="animate-float-slow absolute -top-1 -left-2 flex h-13 w-13 items-center justify-center rounded-full bg-white border-2 border-[#F6C8B8] shadow-md"
      >
        <svg viewBox="0 0 36 36" className="h-8 w-8" fill="none">
          <circle cx="18" cy="18" r="13" fill="#FDECE6" />
          <circle cx="12.5" cy="14" r="2.8" fill="#E86F54" />
          <circle cx="21" cy="12.5" r="2.8" fill="#F4B942" />
          <circle cx="24" cy="20.5" r="2.8" fill="#4689C8" />
          <circle cx="15.5" cy="23.5" r="2.8" fill="#1D7A6E" />
        </svg>
      </div>

      {/* Floating Heart Sticker (top-right) */}
      <div
        aria-hidden="true"
        className="animate-float-gentle absolute top-2 -right-2 flex h-11 w-11 items-center justify-center rounded-full bg-white border-2 border-[#BCE4D6] shadow-md"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M12 20s-7-4.2-7-9.2A4 4 0 0 1 12 8.2a4 4 0 0 1 7 2.6C19 15.8 12 20 12 20z"
            fill="#E86F54"
          />
        </svg>
      </div>

      {/* Floating Storybook Sticker (bottom-right) */}
      <div
        aria-hidden="true"
        className="animate-float-gentle absolute bottom-1 -right-2 flex h-13 w-13 items-center justify-center rounded-full bg-white border-2 border-[#B0D2F5] shadow-md"
      >
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path
            d="M7 12C11.5 9.5 16 10.5 18 13C20 10.5 24.5 9.5 29 12V25C24.5 22.5 20 23.5 18 26C16 23.5 11.5 22.5 7 25V12Z"
            fill="#4689C8"
          />
        </svg>
      </div>
    </div>
  </div>
);

/* 5. Contact Tab: Cheerful Paper Plane & WhatsApp Care Visual */
export const WhatsAppPaperPlaneArt: React.FC = () => (
  <svg
    viewBox="0 0 360 150"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Playful paper airplane flying across soft clouds to a friendly chat bubble"
    className="w-full h-36"
  >
    <rect width="360" height="150" rx="24" fill="#E5F4EF" />
    {/* Soft clouds */}
    <rect x="26" y="28" width="58" height="18" rx="9" fill="#FFFFFF" fillOpacity="0.9" />
    <rect x="268" y="96" width="66" height="20" rx="10" fill="#FFFFFF" fillOpacity="0.85" />
    {/* Dotted flight trail */}
    <path
      d="M42 114 C 98 118, 128 54, 198 66 C 232 72, 248 54, 268 48"
      stroke="#1D7A6E"
      strokeWidth="2.5"
      strokeDasharray="5 6"
      strokeLinecap="round"
    />
    {/* Paper plane */}
    <g className="animate-float-gentle">
      <polygon points="184,56 244,44 202,84 196,68" fill="#E86F54" />
      <polygon points="184,56 244,44 196,68" fill="#F49A83" />
    </g>
    {/* Friendly green WhatsApp speech bubble */}
    <g className="animate-float-slow">
      <rect x="264" y="24" width="64" height="50" rx="18" fill="#1D7A6E" />
      <polygon points="274,70 288,70 272,84" fill="#1D7A6E" />
      <path
        d="M286 48C286 43.5 291.5 41 296 44.5C300.5 41 306 43.5 306 48C306 54 296 59.5 296 59.5C296 59.5 286 54 286 48Z"
        fill="#FFE082"
      />
    </g>
    <circle cx="84" cy="84" r="10" fill="#F4B942" />
    <path d="M132 34L134.5 40L140.5 42.5L134.5 45L132 51L129.5 45L123.5 42.5L129.5 40L132 34Z" fill="#E86F54" />
  </svg>
);

/* 6. Colorful Multi-Tone Service Icons */
export const ColorfulServiceIcon: React.FC<{
  type: ServiceItem['iconType'];
  color: string;
}> = ({ type, color }) => {
  switch (type) {
    case 'baby':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <circle cx="18" cy="16" r="8" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />
          <circle cx="15" cy="15" r="1.4" fill={color} />
          <circle cx="21" cy="15" r="1.4" fill={color} />
          <path d="M15 19c1.4 1.5 4.6 1.5 6 0" stroke={color} strokeWidth="2" strokeLinecap="round" />
          <path d="M18 8c0-2.5 2.5-3.5 4-2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M10 29c1.8-3.5 4.8-5 8-5s6.2 1.5 8 5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'steps':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <ellipse cx="13" cy="14" rx="4" ry="6.2" transform="rotate(-12 13 14)" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />
          <ellipse cx="23" cy="22" rx="4" ry="6.2" transform="rotate(12 23 22)" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />
          <circle cx="12.5" cy="24" r="2" fill={color} />
          <circle cx="23.5" cy="12" r="2" fill={color} />
        </svg>
      );
    case 'balance':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path d="M6 25c0-6.6 5.4-12 12-12s12 5.4 12 12" stroke={color} strokeWidth="3" strokeLinecap="round" />
          <path d="M11 25c0-3.9 3.1-7 7-7s7 3.1 7 7" stroke="#E86F54" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="18" cy="25" r="2.8" fill={color} />
        </svg>
      );
    case 'strength':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path
            d="M18 6l3.4 6.8 7.6 1.1-5.5 5.4 1.3 7.6-6.8-3.6-6.8 3.6 1.3-7.6L7 13.9l7.6-1.1L18 6z"
            fill="#FFFFFF"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'play':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <rect x="6" y="20" width="11" height="10" rx="2.5" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />
          <rect x="19" y="20" width="11" height="10" rx="2.5" fill="#FFFFFF" stroke={color} strokeWidth="2.2" />
          <rect x="12.5" y="8" width="11" height="10" rx="2.5" fill="#FCE7A8" stroke={color} strokeWidth="2.2" />
        </svg>
      );
    case 'breath':
      return (
        <svg viewBox="0 0 36 36" className="h-7 w-7" fill="none">
          <path
            d="M18 29s-10.5-6-10.5-13.5A5.8 5.8 0 0 1 18 11.8a5.8 5.8 0 0 1 10.5 3.7C28.5 23 18 29 18 29z"
            fill="#FFFFFF"
            stroke={color}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

/* 7. Minimalist Storybook Cartoon SVG: Doctor High-Fiving a Happy Child (Simple Words Guide) */
export const LineArtHighFiveGraphic: React.FC<{ className?: string }> = ({
  className = 'w-40 sm:w-48 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 210 142"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Friendly cartoon doctor giving a cheerful high-five to a smiling child"
    className={className}
  >
    {/* Soft pastel background blobs */}
    <ellipse cx="106" cy="126" rx="84" ry="10" fill="#F2E8D5" />
    <circle cx="62" cy="70" r="42" fill="#E6F5F0" />
    <circle cx="148" cy="78" r="34" fill="#FFF3CF" />

    {/* Joyful high-five sparkles */}
    <path d="M105 26v-9M95 30l-6-6M115 30l6-6" stroke="#E86F54" strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="105" cy="40" r="3.5" fill="#F4B942" />

    {/* Cartoon Doctor (left, kneeling warmly) */}
    {/* Hair bun & head */}
    <circle cx="48" cy="36" r="8" fill="#2A3B38" />
    <circle cx="61" cy="46" r="15" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2.2" />
    <path
      d="M47 44c2-10 10-15 19-13 6 1 10 5 10 11-5-4-11-5-17-3-4 1-8 3-12 5z"
      fill="#2A3B38"
    />
    {/* Doctor face */}
    <circle cx="57" cy="46" r="1.6" fill="#1D2D2A" />
    <circle cx="66" cy="46" r="1.6" fill="#1D2D2A" />
    <path d="M58 52c2.2 2.4 5.8 2.4 8 0" stroke="#1D2D2A" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="53.5" cy="50" r="2.2" fill="#F5A695" opacity="0.7" />
    <circle cx="69" cy="50" r="2.2" fill="#F5A695" opacity="0.7" />

    {/* Doctor white coat & teal scrubs */}
    <path
      d="M44 66c0-5 5-8 17-8s17 3 17 8l4 42H40l4-42z"
      fill="#FFFFFF"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M55 59l6 15 6-15" fill="#DFF5EE" stroke="#1D7A6E" strokeWidth="2" strokeLinejoin="round" />
    {/* Stethoscope curve */}
    <path
      d="M52 60c-3 10 1 18 9 18s12-8 9-18"
      stroke="#1D7A6E"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="61" cy="78" r="3" fill="#1D7A6E" />
    {/* Doctor kneeling legs */}
    <path
      d="M46 108h32c4 0 7 3 7 7s-3 6-7 6H48c-5 0-8-4-7-9l5-4z"
      fill="#1D7A6E"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Doctor raised arm for high-five */}
    <path
      d="M75 68c11-4 18-11 25-21"
      stroke="#FFFFFF"
      strokeWidth="9"
      strokeLinecap="round"
    />
    <path
      d="M75 68c11-4 18-11 25-21"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="101" cy="46" r="4.5" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2" />

    {/* Happy Child (right, sitting on soft coral cushion) */}
    <rect x="122" y="106" width="54" height="16" rx="8" fill="#F9C6B6" stroke="#1D2D2A" strokeWidth="2.1" />
    {/* Child head & curls */}
    <circle cx="147" cy="60" r="13.5" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2.2" />
    <path
      d="M134 57c1-8 8-12 15-11 7 1 12 6 11 12-4-4-9-5-14-4-5 1-8 2-12 3z"
      fill="#4A3528"
    />
    <circle cx="142.5" cy="60.5" r="1.5" fill="#1D2D2A" />
    <circle cx="151.5" cy="60.5" r="1.5" fill="#1D2D2A" />
    <path d="M143.5 66c2 2.2 5 2.2 7 0" stroke="#1D2D2A" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="139" cy="64" r="2" fill="#F5A695" opacity="0.7" />
    <circle cx="155" cy="64" r="2" fill="#F5A695" opacity="0.7" />

    {/* Child sunny yellow top */}
    <path
      d="M133 76c0-4 6-6 14-6s14 2 14 6l3 30h-34l3-30z"
      fill="#F4B942"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Child raised arm meeting high-five */}
    <path
      d="M134 78c-12-5-20-14-27-29"
      stroke="#F4B942"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M134 78c-12-5-20-14-27-29"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <circle cx="107" cy="47" r="4.2" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2" />
  </svg>
);

/* 8. Minimalist Storybook Cartoon SVG: Playful Floor Mat, Wooden Blocks & Child (Home Quick Help) */
export const LineArtPlayMatGraphic: React.FC<{ className?: string }> = ({
  className = 'w-36 sm:w-44 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 196 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Cartoon illustration of a child and doctor playing with wooden blocks and a therapy ball on a cozy mat"
    className={className}
  >
    {/* Soft pastel play mat */}
    <ellipse cx="98" cy="116" rx="84" ry="14" fill="#DFF2EB" stroke="#1D7A6E" strokeWidth="2" />
    <ellipse cx="98" cy="116" rx="64" ry="8" fill="#FFFDF7" opacity="0.75" />

    {/* Floating playful stars & rainbow arc */}
    <path d="M24 44a22 22 0 0 1 40-12" stroke="#F6C8B8" strokeWidth="4.5" strokeLinecap="round" />
    <path d="M30 45a16 16 0 0 1 28-8" stroke="#FDE18E" strokeWidth="4" strokeLinecap="round" />
    <circle cx="164" cy="30" r="4" fill="#F4B942" />
    <circle cx="176" cy="44" r="2.6" fill="#E86F54" />

    {/* Big cheerful therapy ball (right) */}
    <circle cx="152" cy="86" r="24" fill="#FFE49E" stroke="#1D2D2A" strokeWidth="2.2" />
    <path d="M131 76c12 5 28 5 42 0" stroke="#F4B942" strokeWidth="3" strokeLinecap="round" />
    <path d="M130 92c13 5 30 5 44 0" stroke="#E86F54" strokeWidth="2.5" strokeLinecap="round" />

    {/* Happy seated toddler playing with blocks */}
    <circle cx="66" cy="54" r="14" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2.2" />
    {/* Cute hair tuft */}
    <path
      d="M54 50c1-8 8-13 16-11 6 1 10 6 10 11-4-3-9-4-14-3-4 1-8 2-12 3z"
      fill="#3B2E28"
    />
    <path d="M66 39c1-4 5-6 8-4" stroke="#3B2E28" strokeWidth="2.2" strokeLinecap="round" />
    {/* Toddler smiling face */}
    <circle cx="62" cy="55" r="1.5" fill="#1D2D2A" />
    <circle cx="71" cy="55" r="1.5" fill="#1D2D2A" />
    <path d="M63 61c2 2.2 5 2.2 7 0" stroke="#1D2D2A" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="58.5" cy="58.5" r="2" fill="#F5A695" opacity="0.7" />
    <circle cx="74.5" cy="58.5" r="2" fill="#F5A695" opacity="0.7" />

    {/* Toddler coral dungaree / shirt */}
    <path
      d="M50 74c0-5 7-8 16-8s16 3 16 8l4 31H46l4-31z"
      fill="#E86F54"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <rect x="56" y="76" width="20" height="20" rx="4" fill="#1D7A6E" stroke="#1D2D2A" strokeWidth="2" />
    {/* Toddler outstretched reaching arm */}
    <path d="M80 79l16 7" stroke="#FCE0CA" strokeWidth="7" strokeLinecap="round" />
    <path d="M80 79l16 7" stroke="#1D2D2A" strokeWidth="2.1" strokeLinecap="round" />

    {/* Colorful stacked wooden blocks in the center */}
    <rect x="94" y="96" width="18" height="18" rx="4" fill="#F4B942" stroke="#1D2D2A" strokeWidth="2" />
    <rect x="114" y="96" width="18" height="18" rx="4" fill="#E86F54" stroke="#1D2D2A" strokeWidth="2" />
    <rect x="103" y="77" width="18" height="18" rx="4" fill="#1D7A6E" stroke="#1D2D2A" strokeWidth="2" />
    {/* Tiny star on top block */}
    <circle cx="112" cy="86" r="2.6" fill="#FFF5D6" />
  </svg>
);

/* 9. Minimalist Storybook Cartoon SVG: Caring Physiotherapist Chatting with Family / All Ages */
export const LineArtParentChatGraphic: React.FC<{ className?: string }> = ({
  className = 'w-36 sm:w-44 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 198 136"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Cartoon illustration of a friendly physiotherapist sharing a recovery plan with a smiling adult"
    className={className}
  >
    {/* Soft pastel backdrop */}
    <ellipse cx="99" cy="122" rx="82" ry="9" fill="#EAE2F8" />
    <circle cx="64" cy="70" r="38" fill="#E6F5F0" />
    <circle cx="138" cy="74" r="34" fill="#F5EEFC" />

    {/* Warm speech bubble with heart between them */}
    <rect x="84" y="14" width="38" height="26" rx="13" fill="#FFFFFF" stroke="#664CB0" strokeWidth="2" />
    <path d="M98 40l-4 7 9-6" fill="#FFFFFF" stroke="#664CB0" strokeWidth="2" strokeLinejoin="round" />
    <path
      d="M103 32s-6-3.5-6-7.6a3.4 3.4 0 0 1 6-2.1 3.4 3.4 0 0 1 6 2.1c0 4.1-6 7.6-6 7.6z"
      fill="#E86F54"
    />

    {/* Friendly Physiotherapist (left) */}
    <circle cx="49" cy="40" r="7.5" fill="#2A3B38" />
    <circle cx="62" cy="50" r="14" fill="#FCE0CA" stroke="#1D2D2A" strokeWidth="2.2" />
    <path
      d="M49 48c2-9 9-14 18-12 5 1 9 5 9 10-4-3-10-4-15-3-4 1-8 3-12 5z"
      fill="#2A3B38"
    />
    <circle cx="58" cy="51" r="1.5" fill="#1D2D2A" />
    <circle cx="66.5" cy="51" r="1.5" fill="#1D2D2A" />
    <path d="M59 56.5c2 2.1 5 2.1 7 0" stroke="#1D2D2A" strokeWidth="1.9" strokeLinecap="round" />

    {/* Doctor coat */}
    <path
      d="M44 70c0-5 7-8 18-8s18 3 18 8l4 46H40l4-46z"
      fill="#FFFFFF"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    <path d="M56 63l6 14 6-14" fill="#DFF5EE" stroke="#1D7A6E" strokeWidth="2" strokeLinejoin="round" />
    {/* Clipboard exercise plan */}
    <rect x="74" y="76" width="22" height="28" rx="4" fill="#FFF5D6" stroke="#1D2D2A" strokeWidth="2" />
    <rect x="81" y="73" width="8" height="5" rx="2" fill="#1D7A6E" />
    <path d="M79 86h12M79 92h9M79 98h11" stroke="#1D7A6E" strokeWidth="2" strokeLinecap="round" />

    {/* Smiling Adult / Family Member (right) */}
    <circle cx="140" cy="52" r="14" fill="#F8D4BA" stroke="#1D2D2A" strokeWidth="2.2" />
    <path
      d="M126 51c1-9 8-14 16-13 8 1 13 6 12 14-4-4-9-6-15-5-5 1-9 2-13 4z"
      fill="#3A2D28"
    />
    <circle cx="135.5" cy="53" r="1.5" fill="#1D2D2A" />
    <circle cx="144.5" cy="53" r="1.5" fill="#1D2D2A" />
    <path d="M136.5 58.5c2 2.1 5 2.1 7 0" stroke="#1D2D2A" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="132" cy="56.5" r="2" fill="#F5A695" opacity="0.65" />
    <circle cx="148" cy="56.5" r="2" fill="#F5A695" opacity="0.65" />

    {/* Cozy lavender sweater */}
    <path
      d="M122 72c0-5 7-8 18-8s18 3 18 8l4 44h-44l4-44z"
      fill="#8A6FD1"
      stroke="#1D2D2A"
      strokeWidth="2.2"
      strokeLinejoin="round"
    />
    {/* Friendly waving / gesturing hand */}
    <path d="M123 82l-13 6" stroke="#8A6FD1" strokeWidth="7" strokeLinecap="round" />
    <path d="M123 82l-13 6" stroke="#1D2D2A" strokeWidth="2.1" strokeLinecap="round" />
    <circle cx="109" cy="88" r="3.8" fill="#F8D4BA" stroke="#1D2D2A" strokeWidth="1.9" />
  </svg>
);


