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

/* 7. Minimalist Continuous Line-Art + Pastel Fill: Doctor High-Fiving a Seated Child */
export const LineArtHighFiveGraphic: React.FC<{ className?: string }> = ({
  className = 'w-40 sm:w-44 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 220 135"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Minimalist line drawing of a friendly pediatric doctor high-fiving a little child"
    className={className}
  >
    {/* Soft pastel fills behind crisp continuous ink strokes */}
    <path
      d="M22 118C28 84 44 58 66 56C78 55 88 64 95 79L80 118H22Z"
      fill="#EAF5F1"
    />
    <circle cx="72" cy="40" r="16" fill="#F3C39D" />
    <path d="M55 34C50 22 62 14 75 18C85 21 89 31 85 40C77 32 65 30 55 34Z" fill="#7D5E55" />
    <path d="M44 26C38 22 39 14 48 16C55 18 57 25 54 31C50 29 47 28 44 26Z" fill="#7D5E55" />
    {/* Warm pastel high-five hands */}
    <circle cx="107" cy="64" r="9" fill="#F3C39D" />
    {/* Seated toddler pastel fills */}
    <circle cx="152" cy="59" r="14" fill="#F5C9A5" />
    <path d="M139 54C141 42 156 39 165 48C168 52 168 59 166 64C158 55 148 52 139 54Z" fill="#8B6A5E" />
    <path d="M137 74C142 71 158 71 163 76L166 101H138L137 74Z" fill="#F6B0A4" />
    <path d="M138 100L110 112L116 122L146 111L130 126L140 130L166 112L164 100H138Z" fill="#9ED3C5" />
    <ellipse cx="107" cy="116" rx="7" ry="4" transform="rotate(-24 107 116)" fill="#B5A4D6" />
    <ellipse cx="131" cy="127" rx="7" ry="4" transform="rotate(14 131 127)" fill="#B5A4D6" />

    {/* Crisp minimalist single-line ink strokes */}
    <path
      d="M6 119H24C29 85 44 59 64 56C78 54 88 66 95 79L105 64C108 60 113 61 113 65L103 86C99 95 88 99 82 92C76 85 78 72 86 68"
      stroke="#23322E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M56 35C52 24 62 15 74 18C86 21 91 34 86 46C82 54 71 57 64 53C58 49 56 42 56 35ZM55 31C46 31 41 25 43 19C45 14 53 15 57 22"
      stroke="#23322E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M113 64C121 72 130 78 139 76C146 74 159 73 164 78C168 83 168 95 166 102L142 126C136 130 128 128 131 122L146 108L116 118C108 120 103 113 110 109L137 98"
      stroke="#23322E"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M139 58C139 46 150 40 161 45C170 50 170 64 161 70C152 75 140 69 139 58ZM166 119H214"
      stroke="#23322E"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Tiny happy sparkle above high-five */}
    <path d="M110 42V48M104 46L107 49M116 46L113 49" stroke="#E86F54" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

/* 8. Minimalist Pastel Vignette: Doctor & Child Playing on a Floor Mat */
export const LineArtPlayMatGraphic: React.FC<{ className?: string }> = ({
  className = 'w-36 sm:w-44 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 210 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Minimalist pastel illustration of a pediatric physiotherapist playing with blocks on a mat with a smiling child"
    className={className}
  >
    {/* Soft round mint floor mat */}
    <ellipse cx="105" cy="96" rx="92" ry="18" fill="#CBEAE0" />
    {/* Child sitting left */}
    <circle cx="56" cy="52" r="13" fill="#F5C9A5" />
    <path d="M43 49C45 38 58 35 66 43C69 46 69 51 67 54C61 48 51 47 43 49Z" fill="#C96A42" />
    <circle cx="53" cy="53" r="1.4" fill="#23322E" />
    <circle cx="61" cy="53" r="1.4" fill="#23322E" />
    <path d="M55 58C56.5 60 59.5 60 61 58" stroke="#7A3E30" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M46 67C46 64 66 64 66 67L68 88H44L46 67Z" fill="#89BD8E" />
    <path d="M46 87H67C71 87 74 91 72 95H46C42 95 42 87 46 87Z" fill="#5278A8" />

    {/* Playful wooden blocks between them */}
    <rect x="86" y="83" width="16" height="12" rx="3" fill="#F4B942" stroke="#23322E" strokeWidth="1.4" />
    <rect x="104" y="83" width="16" height="12" rx="3" fill="#E86F54" stroke="#23322E" strokeWidth="1.4" />
    <rect x="95" y="70" width="16" height="13" rx="3" fill="#FFFFFF" stroke="#23322E" strokeWidth="1.4" />

    {/* Friendly Doctor sitting right on the mat */}
    <circle cx="148" cy="40" r="15" fill="#F3C39D" />
    <path d="M133 38C134 22 152 18 162 28C167 34 167 45 162 51C156 44 146 37 133 38Z" fill="#5B4138" />
    <circle cx="143" cy="41" r="1.5" fill="#23322E" />
    <circle cx="151" cy="41" r="1.5" fill="#23322E" />
    <path d="M144 46.5C146 48.5 149 48.5 151 46.5" stroke="#7A3E30" strokeWidth="1.5" strokeLinecap="round" />
    {/* Soft white doctor coat + pastel sweater */}
    <path d="M131 58C134 53 162 53 166 60L172 88H126L131 58Z" fill="#FFFFFF" stroke="#23322E" strokeWidth="1.6" />
    <path d="M143 56H155L153 79H145L143 56Z" fill="#FDE18E" />
    <path d="M124 86C124 81 174 81 174 89C174 96 124 97 124 86Z" fill="#7D6252" />
    {/* Doctor reaching gently toward the blocks */}
    <path d="M132 64L113 73" stroke="#23322E" strokeWidth="1.8" strokeLinecap="round" />
    <circle cx="111" cy="74" r="3.5" fill="#F3C39D" stroke="#23322E" strokeWidth="1.2" />
    {/* Soft floating heart */}
    <path
      d="M99 47C99 44 103 42.5 105 45C107 42.5 111 44 111 47C111 51 105 54.5 105 54.5C105 54.5 99 51 99 47Z"
      fill="#E86F54"
      fillOpacity="0.8"
    />
  </svg>
);

/* 9. Minimalist Pastel Vignette: Physiotherapist Chatting Warmly With a Parent / Adult */
export const LineArtParentChatGraphic: React.FC<{ className?: string }> = ({
  className = 'w-36 sm:w-44 h-auto shrink-0',
}) => (
  <svg
    viewBox="0 0 210 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Minimalist pastel illustration of a smiling physiotherapist listening warmly to a parent"
    className={className}
  >
    <ellipse cx="105" cy="105" rx="88" ry="11" fill="#ECE6F9" />
    {/* Warm smiling physiotherapist (left) */}
    <circle cx="62" cy="34" r="14" fill="#F5C9A5" />
    <path d="M48 31C48 19 64 15 73 23C76 26 76 31 74 34C66 28 56 28 48 31Z" fill="#6D4E42" />
    <path d="M42 29C38 22 44 16 50 21" stroke="#6D4E42" strokeWidth="4" strokeLinecap="round" />
    <circle cx="64" cy="34" r="1.4" fill="#23322E" />
    <circle cx="70" cy="33.5" r="1.4" fill="#23322E" />
    <path d="M64 39.5C66 41.5 69.5 41.5 71 39" stroke="#7A3E30" strokeWidth="1.5" strokeLinecap="round" />
    {/* Mint clinical scrubs + clipboard */}
    <path d="M48 52C52 48 70 48 74 54L77 78H45L48 52Z" fill="#9ED3C5" stroke="#23322E" strokeWidth="1.5" />
    <path d="M48 78H78C83 78 86 84 86 101H78V86H48V78Z" fill="#7DBBA9" stroke="#23322E" strokeWidth="1.5" />
    <rect x="75" y="55" width="14" height="17" rx="2.5" transform="rotate(14 75 55)" fill="#FFF5D6" stroke="#23322E" strokeWidth="1.4" />
    {/* Stool */}
    <path d="M43 87H72M49 87L46 104M66 87L69 104" stroke="#6E5A4F" strokeWidth="2.2" strokeLinecap="round" />

    {/* Cozy pastel chair + smiling parent/adult (right) */}
    <path d="M132 60H174C178 60 181 64 181 69V92H128V65C128 62 130 60 132 60Z" fill="#F5CED0" stroke="#23322E" strokeWidth="1.4" />
    <path d="M136 92L133 104M173 92L176 104" stroke="#8C6D6B" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="145" cy="39" r="13.5" fill="#F7D0B0" />
    <path d="M135 32C140 23 158 24 160 39C160 45 157 48 152 48C152 41 146 34 135 32Z" fill="#4D3A33" />
    <circle cx="140" cy="39" r="1.4" fill="#23322E" />
    <path d="M137 44C139 46 142 46 144 44" stroke="#7A3E30" strokeWidth="1.5" strokeLinecap="round" />
    {/* Warm mustard cardigan */}
    <path d="M134 55C138 51 154 52 158 59L160 80H131L134 55Z" fill="#F4B942" stroke="#23322E" strokeWidth="1.5" />
    <path d="M131 80H154V87H124V101H116V84C116 81 122 80 131 80Z" fill="#B5D8D0" stroke="#23322E" strokeWidth="1.5" />
    {/* Friendly conversation dots between them */}
    <circle cx="99" cy="34" r="2.2" fill="#1D7A6E" />
    <circle cx="107" cy="31" r="2.6" fill="#E86F54" />
    <circle cx="115" cy="34" r="2.2" fill="#F4B942" />
  </svg>
);

