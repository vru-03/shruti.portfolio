export type Language = 'en' | 'gu' | 'hi';
export type TabId = 'home' | 'services' | 'about' | 'contact';

export const DOCTOR_CONTACT = {
  phone: '+91 63559 67016',
  phoneRaw: '916355967016',
  phoneDisplayShort: '6355967016',
  phoneHref: 'tel:+916355967016',
  whatsappBase: 'https://wa.me/916355967016',
  email: 'shruti1262001@gmail.com',
};

export interface ServiceItem {
  id: string;
  title: string;
  age: string;
  shortDesc: string;
  cardBg: string;
  borderColor: string;
  iconBg: string;
  accentColor: string;
  iconType: 'baby' | 'steps' | 'balance' | 'strength' | 'play' | 'breath';
}

export interface QuickHelpItem {
  id: string;
  title: string;
  reply: string;
  bg: string;
  border: string;
  accent: string;
  iconType: 'baby' | 'steps' | 'balance' | 'play';
}

export interface TranslationContent {
  brandName: string;
  doctorTitle: string;
  nav: {
    home: string;
    services: string;
    about: string;
    contact: string;
  };
  contactCta: string;
  languageLabel: string;
  hero: {
    introHighlight: string;
    kicker: string;
    headingLine1: string;
    headingHighlight: string;
    headingLine2: string;
    subtitle: string;
    heartNote: string;
    primaryBtn: string;
    resumeBtn: string;
    secondaryBtn: string;
    badgeDoctor: string;
    badgeSub: string;
  };
  resumeStrip: {
    kicker: string;
    title: string;
    sub: string;
    btnText: string;
  };
  highlights: {
    clinicTitle: string;
    clinicSub: string;
    homeTitle: string;
    homeSub: string;
    ageTitle: string;
    ageSub: string;
  };
  quickHelp: {
    heading: string;
    sub: string;
    items: QuickHelpItem[];
    seeAllLink: string;
  };
  servicesPage: {
    kicker: string;
    heading: string;
    headingLead: string;
    headingSpot1: string;
    headingJoin: string;
    headingSpot2: string;
    sub: string;
    clinicCardTitle: string;
    clinicCardClinicName: string;
    clinicCardDesc: string;
    homeCardTitle: string;
    homeCardDesc: string;
    homeCardNote: string;
    listHeading: string;
    allAgesCard: {
      kicker: string;
      title: string;
      desc: string;
      points: string[];
    };
    simpleWords: {
      kicker: string;
      heading: string;
      sub: string;
      meaningLabel: string;
      therapyLabel: string;
      items: {
        id: string;
        term: string;
        shortTag: string;
        simpleMeaning: string;
        howItHelps: string;
        accent: string;
        bg: string;
      }[];
    };
    feeRibbonTitle: string;
    feeRibbonText: string;
    feeRibbonBtn: string;
    items: ServiceItem[];
  };
  aboutPage: {
    kicker: string;
    heroName: string;
    heroRole: string;
    heading: string;
    story1: string;
    story2: string;
    heartPromise: string;
    hobbyLine: string;
    pillars: { title: string; desc: string; bg: string; accent: string }[];
    eduHeading: string;
    education: { year: string; title: string; sub: string }[];
    expHeading: string;
    experience: { role: string; place: string; current?: boolean }[];
    certHeading: string;
    certifications: string[];
  };
  contactPage: {
    kicker: string;
    heading: string;
    sub: string;
    formTitle: string;
    formSub: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    visitTypeLabel: string;
    visitHome: string;
    visitClinic: string;
    problemLabel: string;
    problemPlaceholder: string;
    sendBtn: string;
    sentSuccessTitle: string;
    sentSuccessDesc: string;
    openAgainBtn: string;
    sendAnotherBtn: string;
    callTitle: string;
    callSub: string;
    emailTitle: string;
    emailSub: string;
    clinicBoxTitle: string;
    clinicBoxName: string;
    clinicBoxDesc: string;
    homeBoxTitle: string;
    homeBoxDesc: string;
    feeReminder: string;
    copyText: string;
    copiedText: string;
  };
  resumeModal: {
    backBtn: string;
    printBtn: string;
    noteBanner: string;
  };
  footerNote: string;
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  /* ===================== ENGLISH (Warm, Empowering, Joyful) ===================== */
  en: {
    brandName: 'Dr. Shruti Prajapati',
    doctorTitle: 'Welcome to my care space',
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About Me',
      contact: 'Contact',
    },
    contactCta: 'Contact Me',
    languageLabel: 'Language',
    hero: {
      introHighlight: "I'm Dr. Shruti Prajapati",
      kicker: '',
      headingLine1: 'Every child has a',
      headingHighlight: 'special ability',
      headingLine2: 'waiting to shine.',
      subtitle:
        'I work full-time at Helping Hands Child Development & Education Center (Anand, Gujarat) and also take personal home visits—turning movement therapy into laughter, play, and proud milestones.',
      heartNote: 'Not disabled — differently abled, wonderfully unique, and full of possibilities.',
      primaryBtn: 'Contact Me',
      resumeBtn: 'Resume PDF',
      secondaryBtn: 'See Services',
      badgeDoctor: "I'm Dr. Shruti Prajapati",
      badgeSub: 'Pediatric Physiotherapist · MPT, BPT',
    },
    resumeStrip: {
      kicker: 'Official Resume PDF',
      title: 'View My Full Resume',
      sub: 'My education at Charusat University, full-time clinical jobs, NICU postings, and workshops.',
      btnText: 'Open Resume PDF',
    },
    highlights: {
      clinicTitle: 'Full-Time Pediatric PT',
      clinicSub: 'Helping Hands Child Development & Education Center · Anand, Gujarat',
      homeTitle: 'Personal Home Visits',
      homeSub: 'Charges depend honestly on the work needed',
      ageTitle: 'Kids First · All Age Group Welcome',
      ageSub: 'Specialized care for kids (0 – 14 yrs), plus physiotherapy, pain relief & recovery plans for all age groups',
    },
    quickHelp: {
      heading: 'How can I support your child today?',
      sub: 'Tap a card for a warm, quick answer from me.',
      seeAllLink: 'Explore all services',
      items: [
        {
          id: 'baby',
          title: 'Baby’s First Milestones',
          reply:
            'Gentle floor play for neck strength, tummy time, rolling, sitting, and crawling—celebrating every tiny victory together.',
          bg: 'bg-[#FFF5D6]',
          border: 'border-[#F3D57C]',
          accent: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'walk',
          title: 'Walking & Balance',
          reply:
            'Fun stepping-stone and animal-walk games for toe-walking, flat feet, frequent falls, or first confident steps.',
          bg: 'bg-[#E5F4EF]',
          border: 'border-[#A7DCCB]',
          accent: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'special',
          title: 'Specially-Abled & Neuro Care',
          reply:
            'Warm, patient therapy for cerebral palsy, low muscle tone, or developmental delays—focusing on what your child CAN achieve.',
          bg: 'bg-[#EAF2FC]',
          border: 'border-[#B0D2F5]',
          accent: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'Sensory & Play Confidence',
          reply:
            'Creative art-and-play sessions that build coordination, calm focus, and joyful independence.',
          bg: 'bg-[#FDECE6]',
          border: 'border-[#F4BAA8]',
          accent: '#C45137',
          iconType: 'play',
        },
      ],
    },
    servicesPage: {
      kicker: 'Services & Care Options',
      heading: 'Joyful physiotherapy at the clinic or in your living room.',
      headingLead: 'Joyful physiotherapy',
      headingSpot1: 'at the clinic',
      headingJoin: 'or',
      headingSpot2: 'in your living room.',
      sub: 'Children blossom when they feel understood and safe. Choose the space where your child smiles most.',
      clinicCardTitle: 'Clinic Role',
      clinicCardClinicName: 'Helping Hands Child Development & Education Center · Anand, Gujarat',
      clinicCardDesc:
        'Full-time pediatric sessions in a bright, kid-friendly therapy environment built for balance, sensory play, and growth.',
      homeCardTitle: 'Personal Home Visits',
      homeCardDesc:
        'Unhurried, one-on-one therapy right at home—ideal for newborns, specially-abled children, post-cast care, or shy little ones.',
      homeCardNote: 'Home visit charges depend on the exact clinical care & time needed.',
      listHeading: 'How I Help Children Grow',
      allAgesCard: {
        kicker: 'Beyond Pediatrics · BPT & MPT Physiotherapy',
        title: 'Physiotherapy & Recovery Plans for All Age Groups',
        desc: 'While pediatric physiotherapy is my specialization, my BPT & MPT foundation equips me to assess and help adults, seniors, and people of any age group—guiding you with personalized exercise plans and step-by-step recovery.',
        points: [
          'Back, neck, shoulder & knee pain relief',
          'Personalized home exercise & posture plans',
          'Post-fracture, sprain & surgical recovery',
          'Mobility & strength support for seniors',
        ],
      },
      simpleWords: {
        kicker: 'Parent-Friendly Guide',
        heading: 'Heavy Medical Words, Explained Simply',
        sub: 'Doctors’ reports can sound scary—tap any word below to understand what it actually means in everyday life.',
        meaningLabel: 'In Simple Words',
        therapyLabel: 'How I Work With It',
        items: [
          {
            id: 'sensory-int',
            term: 'Sensory Integration',
            shortTag: 'Touch, Sound & Balance',
            simpleMeaning:
              'It simply means how a child’s brain understands everyday feelings—like loud sounds, textures, movement, or crowded rooms.',
            howItHelps:
              'Through calm, playful swings, tactile games, and balance mats, I help your child feel comfortable and focused.',
            accent: '#664CB0',
            bg: 'bg-[#F3EEFB]',
          },
          {
            id: 'dev-delay',
            term: 'Developmental Delay',
            shortTag: 'Taking Extra Time',
            simpleMeaning:
              'It does not mean your child cannot do it—it just means they are taking a little more time to sit, crawl, or walk at their own pace.',
            howItHelps:
              'Step-by-step floor play builds strength gently so each milestone happens happily without pressure.',
            accent: '#A6720A',
            bg: 'bg-[#FFF7DF]',
          },
          {
            id: 'muscle-tone',
            term: 'Muscle Tone (Hypotonia / Spasticity)',
            shortTag: 'Soft or Tight Muscles',
            simpleMeaning:
              'Hypotonia means muscles feel a little too soft or floppy; spasticity means muscles feel tight or stiff when moving.',
            howItHelps:
              'Gentle stretches, supportive positioning, and fun strengthening games help muscles feel balanced and easier to move.',
            accent: '#196B60',
            bg: 'bg-[#E6F5F0]',
          },
          {
            id: 'cp',
            term: 'Cerebral Palsy (CP)',
            shortTag: 'Movement & Posture Support',
            simpleMeaning:
              'A condition affecting movement and balance from early life—every child with CP is different and has real potential to grow more independent.',
            howItHelps:
              'I focus on your child’s strengths with neuro-developmental play so sitting, standing, and daily movement become easier.',
            accent: '#2B67A6',
            bg: 'bg-[#EAF3FC]',
          },
          {
            id: 'early-int',
            term: 'NICU Early Intervention',
            shortTag: 'Gentle Start for Preterm Babies',
            simpleMeaning:
              'Extra-gentle check-ins and play for babies born early or who stayed in the NICU, supporting smooth growth right from month one.',
            howItHelps:
              'Soft tummy time, positioning guidance, and easy parent handling tips give your baby a confident head start.',
            accent: '#C45137',
            bg: 'bg-[#FDEEE8]',
          },
          {
            id: 'gait',
            term: 'Gait & Balance Training',
            shortTag: 'Walking Style & Stability',
            simpleMeaning:
              '“Gait” is just the medical word for how a child walks—such as toe-walking, turning feet inward, or tripping often.',
            howItHelps:
              'Animal-walk games, stepping stones, and balance paths turn walking practice into a game kids look forward to.',
            accent: '#1D7A6E',
            bg: 'bg-[#EBF6F2]',
          },
        ],
      },
      feeRibbonTitle: 'Curious about home visit charges?',
      feeRibbonText:
        'No two children need the same work, so home visit charges are tailored fairly to your child’s specific session needs. Drop a quick WhatsApp message for an honest estimate.',
      feeRibbonBtn: 'Ask on WhatsApp',
      items: [
        {
          id: 'milestones',
          title: 'Newborn & Infant Milestones',
          age: '0 – 18 months',
          shortDesc: 'Head control, tummy time, rolling, sitting, crawling, and gentle NICU follow-up.',
          cardBg: 'bg-[#FFF7DF]',
          borderColor: 'border-[#F5DF9B]',
          iconBg: 'bg-[#FCE7A8]',
          accentColor: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'neuro',
          title: 'Cerebral Palsy & Special-Ability Care',
          age: '6 months – 14 yrs',
          shortDesc: 'Strength-focused neuro-developmental therapy, tone care, and joyful independence goals.',
          cardBg: 'bg-[#EAF3FC]',
          borderColor: 'border-[#C1DCF7]',
          iconBg: 'bg-[#CBE1F8]',
          accentColor: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'Sensory Integration & Play',
          age: '1 – 10 yrs',
          shortDesc: 'Fun tactile, balance, and movement games to build calm focus and body confidence.',
          cardBg: 'bg-[#F1ECFA]',
          borderColor: 'border-[#D7C8F3]',
          iconBg: 'bg-[#DCD0F4]',
          accentColor: '#664CB0',
          iconType: 'play',
        },
        {
          id: 'walking',
          title: 'Walking, Balance & Posture',
          age: '2 – 14 yrs',
          shortDesc: 'Playful drills for toe-walking, flat feet, frequent tripping, and healthy posture.',
          cardBg: 'bg-[#E6F5F0]',
          borderColor: 'border-[#B9E2D4]',
          iconBg: 'bg-[#C1E8DB]',
          accentColor: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'ortho',
          title: 'After Cast, Fracture & Strength',
          age: '2 – 14 yrs',
          shortDesc: 'Zero-fear movement recovery after plaster removal, injuries, or pediatric surgery.',
          cardBg: 'bg-[#FDEEE8]',
          borderColor: 'border-[#F6C8B8]',
          iconBg: 'bg-[#F9D0C2]',
          accentColor: '#C45137',
          iconType: 'strength',
        },
        {
          id: 'counsel',
          title: 'Parent Counselling & Home Play',
          age: 'For Parents',
          shortDesc: 'Warm emotional support and easy daily handling habits parents can enjoy at home.',
          cardBg: 'bg-[#EBF6F2]',
          borderColor: 'border-[#BDE3D6]',
          iconBg: 'bg-[#C8E9DE]',
          accentColor: '#1D7A6E',
          iconType: 'breath',
        },
      ],
    },
    aboutPage: {
      kicker: 'Get to Know Your Physiotherapist',
      heroName: "I'm Dr. Shruti Prajapati",
      heroRole: 'Pediatric Physiotherapist (MPT, BPT) · Helping Hands Clinic & Home Visits',
      heading: 'Where professional pediatric care meets a child’s playful world.',
      story1:
        'I’m still a kid at heart—I love art, crafts, reading, trekking, and sitting right on the mat laughing with children. When therapy feels like friendship instead of a hospital routine, kids surprise everyone with how far they can go.',
      story2:
        'I hold a Master’s in Pediatric Physiotherapy (MPT) and a BPT from Charusat University. After working at Relife Developmental Center (RDCC) in Vadodara, Gujarat, I now work full-time at Helping Hands Child Development & Education Center in Anand, Gujarat—and alongside my main focus on kids, I also help people of all age groups with physiotherapy assessments, exercise plans, and recovery.',
      heartPromise:
        'I never see a child through a label of “disability”—I see their special ability, their courage, and the love of the parents walking beside them.',
      hobbyLine: 'Art & Craft · Reading · Trekking',
      pillars: [
        {
          title: 'Friendship Before Exercises',
          desc: 'Kids trust me as their play buddy first—so every session brings smiles, not tears.',
          bg: 'bg-[#FFF5D6]',
          accent: '#A6720A',
        },
        {
          title: 'Standing With Parents',
          desc: 'I listen to parents without judgement and share simple, practical home steps.',
          bg: 'bg-[#E5F4EF]',
          accent: '#196B60',
        },
        {
          title: 'Real Hospital & Clinic Roots',
          desc: 'Trained across NICUs, children’s hospitals, and child development centers.',
          bg: 'bg-[#FDECE6]',
          accent: '#C45137',
        },
      ],
      eduHeading: 'Education',
      education: [
        {
          year: '2023 – 2025',
          title: 'Masters of Pediatric Physiotherapy (MPT)',
          sub: 'Charusat University · GPA 8.12',
        },
        {
          year: '2018 – 2023',
          title: 'Bachelors of Physiotherapy (BPT)',
          sub: 'Charusat University · GPA 7.60',
        },
      ],
      expHeading: 'Jobs & Ongoing Work',
      experience: [
        {
          role: 'Full-Time Job · Pediatric Physiotherapist',
          place: 'Helping Hands Child Development & Education Center · Anand, Gujarat',
          current: true,
        },
        {
          role: 'Personal Home Visits (Ongoing)',
          place: 'One-on-one physiotherapy sessions at home (work-based charges)',
          current: true,
        },
        {
          role: 'On-Call Hospital Care & NGO Seva (Ongoing)',
          place: 'Shaishav Hospital, Sadguru Children Hospital & Saksham Divyang Center',
          current: true,
        },
        {
          role: 'Previous Job · Pediatric Clinical Therapist',
          place: 'Relife Developmental Center for Children & Adults (RDCC) · Vadodara, Gujarat',
        },
      ],
      certHeading: 'Workshops & Conference Recognition',
      certifications: [
        'Workshop on Sensory Integration',
        'Symposium on Essential Newborn Care',
        'Poster Presentation — 15th International Physiotherapy Summit (Physiofest 2025)',
        'Assistive Technology for Children with Cerebral Palsy',
        'NICU & Pediatric OPD Clinical Training (Charusat & Kashiben Children Hospital)',
      ],
    },
    contactPage: {
      kicker: 'Direct WhatsApp & Contact',
      heading: 'Write your problem directly to me on WhatsApp.',
      sub: 'Fill in these quick details and tap send—your message opens straight inside my WhatsApp chat.',
      formTitle: 'Send Your Details to Me',
      formSub: 'Share what’s going on and ask me about clinic slots or home visit charges.',
      nameLabel: 'Parent / Your Name',
      namePlaceholder: 'e.g. Priya Patel',
      phoneLabel: 'Phone Number',
      phonePlaceholder: 'e.g. 98765 43210',
      ageLabel: 'Child’s / Patient’s Age',
      agePlaceholder: 'e.g. 10 months / 4 years / 38 years',
      visitTypeLabel: 'What are you looking for?',
      visitHome: 'Home Visit',
      visitClinic: 'Clinic Visit',
      problemLabel: 'Tell me about the problem',
      problemPlaceholder: 'e.g. Late walking, baby milestones, stiffness, or adult back/knee pain & exercise plan...',
      sendBtn: 'Send on WhatsApp',
      sentSuccessTitle: 'Ready to send to me on WhatsApp!',
      sentSuccessDesc:
        'Your details are formatted and ready for me. If WhatsApp didn’t open automatically, tap the green button below.',
      openAgainBtn: 'Open WhatsApp Now',
      sendAnotherBtn: 'Edit Details',
      callTitle: 'Call Me Directly',
      callSub: 'Speak directly with me',
      emailTitle: 'Email Me',
      emailSub: 'Share medical reports or prescriptions with me',
      clinicBoxTitle: 'My Current Job (Clinic)',
      clinicBoxName: 'Helping Hands Child Development & Education Center · Anand, Gujarat',
      clinicBoxDesc: 'Full-time pediatric physiotherapy sessions by appointment.',
      homeBoxTitle: 'My Home Visits',
      homeBoxDesc:
        'Individual home visits where charges depend transparently on the clinical care & work needed.',
      feeReminder:
        'Message or talk to me in English, ગુજરાતી, or हिन्दी — whatever feels closest to home.',
      copyText: 'Copy',
      copiedText: 'Copied!',
    },
    resumeModal: {
      backBtn: 'Back to Home',
      printBtn: 'Print / Save PDF',
      noteBanner: 'My clinical resume — ready for PDF upload anytime.',
    },
    footerNote: 'Dr. Shruti Prajapati · Clinic & Home Visits · Anand, Gujarat',
  },

  /* ===================== GUJARATI (Warm, Native, Heartfelt — Written Fresh for Gujarati Parents) ===================== */
  gu: {
    brandName: 'ડૉ. શ્રુતિ પ્રજાપતિ',
    doctorTitle: 'મારા કેર સ્પેસમાં આપનું સ્વાગત છે',
    nav: {
      home: 'હોમ',
      services: 'સેવાઓ',
      about: 'મારા વિશે',
      contact: 'સંપર્ક',
    },
    contactCta: 'સંપર્ક કરો',
    languageLabel: 'ભાષા',
    hero: {
      introHighlight: 'નમસ્તે, હું છું ડૉ. શ્રુતિ પ્રજાપતિ',
      kicker: '',
      headingLine1: 'દરેક બાળકની પોતાની',
      headingHighlight: 'અનોખી દુનિયા',
      headingLine2: 'છે — ચાલો એને ખીલવીએ.',
      subtitle:
        'તમારું બાળક બીજા જેવું બને એ જરૂરી નથી — એ પોતાની રીતે, હસતા-રમતા આગળ વધે એ જ સાચી જીત છે. હું હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ સેન્ટર (આણંદ, ગુજરાત)માં ફુલ-ટાઈમ કામ કરું છું અને ઘરે આવીને પણ પ્રેમથી થેરાપી આપું છું.',
      heartNote: 'કોઈ બાળક પાછળ નથી — દરેકમાં આગળ વધવાની પોતાની અલગ જ આવડત હોય છે.',
      primaryBtn: 'સંપર્ક કરો',
      resumeBtn: 'રિઝ્યુમ PDF',
      secondaryBtn: 'સેવાઓ જુઓ',
      badgeDoctor: 'હું છું ડૉ. શ્રુતિ પ્રજાપતિ',
      badgeSub: 'બાળકોના ફિઝિયોથેરાપિસ્ટ · MPT, BPT',
    },
    resumeStrip: {
      kicker: 'મારો અભ્યાસ અને અનુભવ',
      title: 'મારો સંપૂર્ણ રિઝ્યુમ (PDF) જુઓ',
      sub: 'ચારુસેટ યુનિવર્સિટીની ડિગ્રી, ક્લિનિક અને હોસ્પિટલનો અનુભવ તેમજ ખાસ તાલીમની સંપૂર્ણ વિગત.',
      btnText: 'રિઝ્યુમ PDF જુઓ',
    },
    highlights: {
      clinicTitle: 'ક્લિનિક પર સંભાળ',
      clinicSub: 'હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ સેન્ટર · આણંદ, ગુજરાત',
      homeTitle: 'ઘરે આવીને હોમ વિઝિટ',
      homeSub: 'જરૂરિયાત અને કામ મુજબ સાચો અને સ્પષ્ટ ચાર્જ',
      ageTitle: 'બાળકો મુખ્ય · દરેક ઉંમર માટે',
      ageSub: 'બાળકો (૦–૧૪ વર્ષ) માટે ખાસ કેર, સાથે જ દરેક ઉંમરના લોકો માટે ફિઝિયોથેરાપી અને કસરત પ્લાન',
    },
    quickHelp: {
      heading: 'તમારા મનમાં કઈ વાતની ચિંતા છે?',
      sub: 'જે વાત તમને લાગુ પડે એના પર ક્લિક કરો — હું સાદી ભાષામાં સમજાવીશ.',
      seeAllLink: 'બધી સેવાઓ જુઓ',
      items: [
        {
          id: 'baby',
          title: 'નાના ભૂલકાંની શરૂઆત',
          reply:
            'ડોક સંભાળવી, પડખું ફરવું, બેસવું કે ભાખોડિયા ભરવા — નાની-નાની રમતો અને હળવા સ્પર્શથી બાળક આનંદથી શીખવા લાગે છે.',
          bg: 'bg-[#FFF5D6]',
          border: 'border-[#F3D57C]',
          accent: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'walk',
          title: 'ચાલવું અને સંતુલન',
          reply:
            'પંજા પર ચાલવું, સપાટ પગ કે વારંવાર પડી જવું — ઠપકો આપ્યા વગર મજેદાર રમતો દ્વારા પગમાં મજબૂતી અને ભરોસો લાવીએ છીએ.',
          bg: 'bg-[#E5F4EF]',
          border: 'border-[#A7DCCB]',
          accent: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'special',
          title: 'અનોખી આવડતવાળા બાળકો',
          reply:
            'સેરેબ્રલ પાલ્સી હોય કે સ્નાયુની નરમાશ — આપણે બાળકની મર્યાદા નહીં, એની અંદર રહેલી ક્ષમતા જોઈને રોજ એક નવું પગલું ભરીએ છીએ.',
          bg: 'bg-[#EAF2FC]',
          border: 'border-[#B0D2F5]',
          accent: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'રમત અને આત્મવિશ્વાસ',
          reply:
            'બાળક અચકાતું હોય કે જલ્દી થાકી જતું હોય, તો ચિત્રકામ, રમકડાં અને સેન્સરી રમતથી એનામાં ખુલ્લાપણા અને ખુશીનો રંગ ભરીએ છીએ.',
          bg: 'bg-[#FDECE6]',
          border: 'border-[#F4BAA8]',
          accent: '#C45137',
          iconType: 'play',
        },
      ],
    },
    servicesPage: {
      kicker: 'બાળકો માટે પ્રેમાળ થેરાપી',
      heading: 'દવાખાનાનો ડર નહીં — ક્લિનિક પર કે તમારા ઘરના આંગણામાં.',
      headingLead: 'પ્રેમાળ ફિઝિયોથેરાપી',
      headingSpot1: 'ક્લિનિક પર',
      headingJoin: 'કે',
      headingSpot2: 'તમારા ઘરના આંગણામાં.',
      sub: 'બાળક જ્યારે પોતાની જાતને સુરક્ષિત અને ખુશ અનુભવે, ત્યારે જ એ દિલથી નવું શીખે છે. તમને અનુકૂળ હોય તે વિકલ્પ પસંદ કરો.',
      clinicCardTitle: 'સેન્ટર પર થેરાપી',
      clinicCardClinicName: 'હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ એન્ડ એજ્યુકેશન સેન્ટર · આણંદ, ગુજરાત',
      clinicCardDesc:
        'અહીં હું ફુલ-ટાઈમ પેડિયાટ્રિક ફિઝિયોથેરાપિસ્ટ તરીકે કામ કરું છું — જ્યાં બાળકો માટે રંગીન સાધનો, રમતો અને સુરક્ષિત વાતાવરણ છે.',
      homeCardTitle: 'તમારા ઘરે હોમ વિઝિટ',
      homeCardDesc:
        'ઘણાં બાળકો પોતાના ઘરના આંગણામાં અને પરિવાર વચ્ચે વધુ જલ્દી હળીમળી જાય છે. હું ઘરે આવીને શાંતિથી પૂરો સમય આપીને થેરાપી કરાવું છું.',
      homeCardNote: 'હોમ વિઝિટનો ચાર્જ જરૂરી કામ અને સમય મુજબ પહેલેથી સ્પષ્ટ જણાવાય છે.',
      listHeading: 'હું બાળકોને આગળ વધવામાં કઈ રીતે મદદ કરું છું',
      allAgesCard: {
        kicker: 'બાળકો ઉપરાંત · દરેક ઉંમર માટે ફિઝિયોથેરાપી',
        title: 'દરેક ઉંમરના લોકો માટે ફિઝિયોથેરાપી અને કસરત પ્લાન',
        desc: 'બાળકોની ફિઝિયોથેરાપી મારી ખાસ નિપુણતા છે, અને મારા BPT તથા MPTના અભ્યાસ અને અનુભવ સાથે હું યુવાનો, વડીલો કે કોઈ પણ ઉંમરના વ્યક્તિની તકલીફ તપાસીને યોગ્ય કસરતનો પ્લાન આપું છું અને જલ્દી સાજા થવામાં મદદ કરું છું.',
        points: [
          'કમર, ગરદન, ખભા અને ઘૂંટણના દુખાવામાં રાહત',
          'તમારી જરૂરિયાત મુજબ ઘરે કરવાનો સરળ કસરત પ્લાન',
          'ફ્રેક્ચર, મચકોડ કે ઓપરેશન પછીની સંપૂર્ણ રિકવરી',
          'વડીલો માટે ચાલવાની મજબૂતી અને સાંધાની સંભાળ',
        ],
      },
      simpleWords: {
        kicker: 'માતા-પિતા માટે સરળ સમજૂતી',
        heading: 'અઘરા મેડિકલ શબ્દો, સાદી ગુજરાતી ભાષામાં',
        sub: 'રિપોર્ટના ભારે શબ્દો વાંચીને ગભરાવાની જરૂર નથી — કોઈ પણ શબ્દ પર ક્લિક કરો અને સાદી ભાષામાં સમજો.',
        meaningLabel: 'સરળ શબ્દોમાં અર્થ',
        therapyLabel: 'હું આમાં કેવી રીતે મદદ કરું છું?',
        items: [
          {
            id: 'sensory-int',
            term: 'સેન્સરી ઇન્ટિગ્રેશન (Sensory Integration)',
            shortTag: 'સ્પર્શ, અવાજ અને સંતુલનની સમજ',
            simpleMeaning:
              'બાળકનું મગજ આસપાસના અવાજ, સ્પર્શ, હલનચલન કે ભીડને કેવી રીતે અનુભવે છે એને સેન્સરી સમજ કહેવાય છે.',
            howItHelps:
              'મજેદાર ઝૂલા, સ્પર્શવાળી રમતો અને બેલેન્સ એક્ટિવિટીથી બાળક શાંત અને આરામદાયક અનુભવતું થાય છે.',
            accent: '#664CB0',
            bg: 'bg-[#F3EEFB]',
          },
          {
            id: 'dev-delay',
            term: 'ડેવલપમેન્ટલ ડિલે (Developmental Delay)',
            shortTag: 'થોડું મોડું શીખવું',
            simpleMeaning:
              'આનો અર્થ એ નથી કે બાળક નહીં કરી શકે — બસ બેસવું, ભાખોડિયા ભરવું કે ચાલવું થોડી ધીમી ગતિએ આવે છે.',
            howItHelps:
              'દબાણ વગરની નાની-નાની ફ્લોર ગેમ્સથી બાળકમાં તાકાત આવે છે અને એ ખુશીથી આગળ વધે છે.',
            accent: '#A6720A',
            bg: 'bg-[#FFF7DF]',
          },
          {
            id: 'muscle-tone',
            term: 'મસલ ટોન (Hypotonia / Spasticity)',
            shortTag: 'સ્નાયુની નરમાશ કે કડકાઈ',
            simpleMeaning:
              'હાઇપોટોનિયા એટલે સ્નાયુ થોડા વધારે ઢીલા હોવા, અને સ્પાસ્ટિસિટી એટલે હાથ-પગ હલાવતી વખતે જકડાઈ જવા.',
            howItHelps:
              'હળવા સ્ટ્રેચિંગ અને રમતભરી કસરતોથી સ્નાયુમાં સંતુલન આવે છે અને હલનચલન સરળ બને છે.',
            accent: '#196B60',
            bg: 'bg-[#E6F5F0]',
          },
          {
            id: 'cp',
            term: 'સેરેબ્રલ પાલ્સી (Cerebral Palsy - CP)',
            shortTag: 'હલનચલન અને બેલેન્સનો સાથ',
            simpleMeaning:
              'નાનપણથી હલનચલન અને સંતુલન પર અસર કરતી સ્થિતિ — દરેક બાળક અલગ હોય છે અને યોગ્ય સાથથી ઘણું બધું જાતે કરી શકે છે.',
            howItHelps:
              'બાળકની ક્ષમતા મુજબ ધીરજભરી થેરાપીથી બેસવું, ઊભા રહેવું અને રોજિંદા કામ સરળ બનાવવા મહેનત કરું છું.',
            accent: '#2B67A6',
            bg: 'bg-[#EAF3FC]',
          },
          {
            id: 'early-int',
            term: 'NICU અર્લી ઇન્ટરવેન્શન (Early Intervention)',
            shortTag: 'વહેલા જન્મેલા બાળકની સંભાળ',
            simpleMeaning:
              'સમય પહેલાં જન્મેલા કે NICUમાં રહેલા બાળકનો વિકાસ શરૂઆતથી જ સરસ ચાલે તે માટેની હળવી અને પ્રેમાળ દેખરેખ.',
            howItHelps:
              'ટમી ટાઈમ, તેડવાની સાચી રીત અને માતા-પિતાને સરળ ટિપ્સ આપીને બાળકની મજબૂત શરૂઆત કરાવું છું.',
            accent: '#C45137',
            bg: 'bg-[#FDEEE8]',
          },
          {
            id: 'gait',
            term: 'ગેટ અને બેલેન્સ થેરાપી (Gait Training)',
            shortTag: 'ચાલવાની રીત અને સ્થિરતા',
            simpleMeaning:
              '“ગેટ” એટલે ફક્ત બાળકના ચાલવાની રીત — જેમ કે પંજા પર ચાલવું, પગ અંદર વળવા કે વારંવાર પડી જવું.',
            howItHelps:
              'સ્ટેપિંગ સ્ટોન અને પ્રાણીઓની જેમ ચાલવાની રમતોથી બાળક હસતાં-હસતાં સરસ ચાલતા શીખી જાય છે.',
            accent: '#1D7A6E',
            bg: 'bg-[#EBF6F2]',
          },
        ],
      },
      feeRibbonTitle: 'હોમ વિઝિટ કે સમય વિશે પૂછવું છે?',
      feeRibbonText:
        'કોઈ પણ સંકોચ વગર વોટ્સએપ પર લખો. બાળકની ઉંમર અને પરિસ્થિતિ જાણીને હું તમને સાચી સલાહ અને ચાર્જની વિગત આપી દઈશ.',
      feeRibbonBtn: 'વોટ્સએપ પર પૂછો',
      items: [
        {
          id: 'milestones',
          title: 'નવજાત શિશુની સંભાળ',
          age: '૦ – ૧૮ મહિના',
          shortDesc: 'NICUમાંથી ઘરે આવેલા કે નાના ભૂલકાં માટે ડોક, બેસવું અને ભાખોડિયા ભરવાની હળવી શરૂઆત.',
          cardBg: 'bg-[#FFF7DF]',
          borderColor: 'border-[#F5DF9B]',
          iconBg: 'bg-[#FCE7A8]',
          accentColor: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'neuro',
          title: 'અનોખી આવડત અને ન્યુરો કેર',
          age: '૬ મહિના – ૧૪ વર્ષ',
          shortDesc: 'સેરેબ્રલ પાલ્સી કે વિકાસમાં થોડા વિલંબ માટે ધીરજભરી થેરાપી — જેથી બાળક પોતાની રીતે આગળ વધી શકે.',
          cardBg: 'bg-[#EAF3FC]',
          borderColor: 'border-[#C1DCF7]',
          iconBg: 'bg-[#CBE1F8]',
          accentColor: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'સેન્સરી અને રમત થેરાપી',
          age: '૧ – ૧૦ વર્ષ',
          shortDesc: 'સ્પર્શ, સંતુલન અને શાંત મન માટે એવી રમતો જેમાં બાળકને મજા પણ આવે અને શીખવા પણ મળે.',
          cardBg: 'bg-[#F1ECFA]',
          borderColor: 'border-[#D7C8F3]',
          iconBg: 'bg-[#DCD0F4]',
          accentColor: '#664CB0',
          iconType: 'play',
        },
        {
          id: 'walking',
          title: 'ચાલવું, પગ અને સંતુલન',
          age: '૨ – ૧૪ વર્ષ',
          shortDesc: 'પંજા પર ચાલવું, ફ્લેટ ફૂટ કે ચાલવામાં ડગમગાવું — મજેદાર રમતોથી મજબૂત અને સ્થિર પગલાં.',
          cardBg: 'bg-[#E6F5F0]',
          borderColor: 'border-[#B9E2D4]',
          iconBg: 'bg-[#C1E8DB]',
          accentColor: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'ortho',
          title: 'પ્લાસ્ટર કે ઈજા પછીની સંભાળ',
          age: '૨ – ૧૪ વર્ષ',
          shortDesc: 'ફ્રેક્ચર કે પ્લાસ્ટર ખૂલ્યા પછીનો ડર દૂર કરીને હાથ-પગ ફરી પહેલા જેવા હળવા અને ચપળ બનાવવા.',
          cardBg: 'bg-[#FDEEE8]',
          borderColor: 'border-[#F6C8B8]',
          iconBg: 'bg-[#F9D0C2]',
          accentColor: '#C45137',
          iconType: 'strength',
        },
        {
          id: 'counsel',
          title: 'માતા-પિતા માટે માર્ગદર્શન',
          age: 'દરેક પરિવાર માટે',
          shortDesc: 'ફક્ત બાળક જ નહીં, મમ્મી-પપ્પાના મનની ચિંતા હળવી કરવી અને ઘરે કરવા જેવી સાદી રીતો સમજાવવી.',
          cardBg: 'bg-[#EBF6F2]',
          borderColor: 'border-[#BDE3D6]',
          iconBg: 'bg-[#C8E9DE]',
          accentColor: '#1D7A6E',
          iconType: 'breath',
        },
      ],
    },
    aboutPage: {
      kicker: 'મારા વિશે થોડું જાણો',
      heroName: 'હું છું ડૉ. શ્રુતિ પ્રજાપતિ',
      heroRole: 'બાળકોના ફિઝિયોથેરાપિસ્ટ (MPT, BPT) · હેલ્પિંગ હેન્ડ્સ ક્લિનિક અને હોમ વિઝિટ',
      heading: 'જ્યાં બાળકોની મસ્તી અને સાચી તબીબી સમજ એકસાથે મળે છે.',
      story1:
        'જ્યારે આસપાસના લોકો બાળકની બીજા સાથે સરખામણી કરે, ત્યારે મમ્મી-પપ્પાના મન પર શું વીતે છે એ હું સારી રીતે સમજું છું. હું આજે પણ દિલથી બાળક જ છું — મને ચિત્રો દોરવા, વાંચન, ટ્રેકિંગ અને જમીન પર બેસીને બાળકો સાથે હસતા-હસતા રમવું ખૂબ ગમે છે.',
      story2:
        'ચારુસેટ યુનિવર્સિટીમાંથી BPT અને પેડિયાટ્રિક ફિઝિયોથેરાપી (MPT) પૂર્ણ કરી, અગાઉ રિલાઇફ ડેવલપમેન્ટલ સેન્ટર (RDCC), વડોદરા, ગુજરાતમાં નોકરી કર્યા બાદ, અત્યારે હું હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ એન્ડ એજ્યુકેશન સેન્ટર, આણંદ, ગુજરાતમાં ફુલ-ટાઈમ નોકરી કરું છું. મારું મુખ્ય કામ બાળકો સાથે છે, સાથે જ હું દરેક ઉંમરના લોકોના દુખાવા કે રિકવરી માટે પણ કસરત પ્લાન અને માર્ગદર્શન આપું છું.',
      heartPromise:
        'મારી નજરે દરેક બાળકમાં કંઈક ખાસ હોય છે — આપણે એની ખામીઓ ગણવા નહીં, પણ એની ખૂબીઓને ઉજાગર કરવા સાથે મળીને મહેનત કરીએ છીએ.',
      hobbyLine: 'આર્ટ અને ક્રાફ્ટ · વાંચન · ટ્રેકિંગ',
      pillars: [
        {
          title: 'પહેલા દોસ્તી, પછી થેરાપી',
          desc: 'બાળક ડૉક્ટરથી ડરે નહીં, પણ રમવા આવવાની રાહ જુએ એવું વાતાવરણ બનાવું છું.',
          bg: 'bg-[#FFF5D6]',
          accent: '#A6720A',
        },
        {
          title: 'પરિવાર જેવો સાથ',
          desc: 'અઘરા મેડિકલ શબ્દો નહીં — મમ્મી-પપ્પાને સાદી ભાષામાં પ્રેમથી દરેક વાત સમજાવું છું.',
          bg: 'bg-[#E5F4EF]',
          accent: '#196B60',
        },
        {
          title: 'નક્કર હોસ્પિટલ અનુભવ',
          desc: 'NICU, બાળ હોસ્પિટલ અને ચાઇલ્ડ ડેવલપમેન્ટ સેન્ટરમાં કામ કરવાનો સીધો અનુભવ.',
          bg: 'bg-[#FDECE6]',
          accent: '#C45137',
        },
      ],
      eduHeading: 'અભ્યાસ',
      education: [
        {
          year: '૨૦૨૩ – ૨૦૨૫',
          title: 'માસ્ટર્સ ઓફ પેડિયાટ્રિક ફિઝિયોથેરાપી (MPT)',
          sub: 'ચારુસેટ યુનિવર્સિટી · GPA 8.12',
        },
        {
          year: '૨૦૧૮ – ૨૦૨૩',
          title: 'બેચલર્સ ઓફ ફિઝિયોથેરાપી (BPT)',
          sub: 'ચારુસેટ યુનિવર્સિટી · GPA 7.60',
        },
      ],
      expHeading: 'નોકરી અને હાલની સેવાઓ',
      experience: [
        {
          role: 'ફુલ-ટાઈમ નોકરી · પેડિયાટ્રિક ફિઝિયોથેરાપિસ્ટ',
          place: 'હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ એન્ડ એજ્યુકેશન સેન્ટર · આણંદ, ગુજરાત',
          current: true,
        },
        {
          role: 'વ્યક્તિગત હોમ વિઝિટ (હાલમાં ચાલુ)',
          place: 'ઘરે આવીને જરૂરિયાત મુજબ પ્રેમાળ થેરાપી',
          current: true,
        },
        {
          role: 'ઓન-કોલ હોસ્પિટલ કેર અને NGO સેવા (હાલમાં ચાલુ)',
          place: 'શૈશવ હોસ્પિટલ, સદગુરુ ચિલ્ડ્રન હોસ્પિટલ અને સક્ષમ દિવ્યાંગ સેન્ટર',
          current: true,
        },
        {
          role: 'અગાઉની નોકરી · પેડિયાટ્રિક ક્લિનિકલ થેરાપિસ્ટ',
          place: 'રિલાઇફ ડેવલપમેન્ટલ સેન્ટર (RDCC) · વડોદરા, ગુજરાત',
        },
      ],
      certHeading: 'તાલીમ અને સન્માન',
      certifications: [
        'સેન્સરી ઇન્ટિગ્રેશન વર્કશોપ',
        'નવજાત શિશુ સંભાળ (Essential Newborn Care) સિમ્પોઝિયમ',
        'પોસ્ટર પ્રેઝન્ટેશન — ૧૫મી ઇન્ટરનેશનલ ફિઝિયોથેરાપી સમિટ (Physiofest 2025)',
        'સેરેબ્રલ પાલ્સી ધરાવતા બાળકો માટે આસિસ્ટિવ ટેકનોલોજી તાલીમ',
        'NICU અને બાળ OPD ક્લિનિકલ ટ્રેનિંગ (ચારુસેટ અને કાશીબેન ચિલ્ડ્રન હોસ્પિટલ)',
      ],
    },
    contactPage: {
      kicker: 'સીધો વોટ્સએપ અને સંપર્ક',
      heading: 'તમારા બાળક વિશે સીધું મને વોટ્સએપ પર લખો.',
      sub: 'નીચે થોડી વિગતો ભરીને બટન દબાવો — તમારો મેસેજ સીધો મારા વોટ્સએપ પર આવી જશે.',
      formTitle: 'બાળકની વિગત મને વોટ્સએપ પર મોકલો',
      formSub: 'મનમાં જે પણ સવાલ હોય, નિશ્ચિંત થઈને લખો — હું પોતે જવાબ આપીશ.',
      nameLabel: 'માતા-પિતા / તમારું નામ',
      namePlaceholder: 'દા.ત. પ્રિયાબેન પટેલ',
      phoneLabel: 'તમારો મોબાઇલ નંબર',
      phonePlaceholder: 'દા.ત. 98765 43210',
      ageLabel: 'બાળક / દર્દીની ઉંમર',
      agePlaceholder: 'દા.ત. ૧૦ મહિના / ૪ વર્ષ / ૩૮ વર્ષ',
      visitTypeLabel: 'તમને શું અનુકૂળ પડશે?',
      visitHome: 'હોમ વિઝિટ (ઘરે)',
      visitClinic: 'ક્લિનિક વિઝિટ',
      problemLabel: 'તકલીફ વિશે થોડું જણાવો',
      problemPlaceholder: 'જેમ કે બાળકને ચાલવામાં મોડું થવું, કે મોટાઓને કમર/ઘૂંટણનો દુખાવો કે કસરત પ્લાન...',
      sendBtn: 'વોટ્સએપ પર મોકલો',
      sentSuccessTitle: 'મારા માટે તમારો મેસેજ તૈયાર છે!',
      sentSuccessDesc:
        'જો વોટ્સએપ આપમેળે ન ખુલે, તો નીચેના લીલા બટન પર ક્લિક કરો.',
      openAgainBtn: 'વોટ્સએપ ખોલો',
      sendAnotherBtn: 'વિગત બદલો',
      callTitle: 'સીધો ફોન કરો',
      callSub: 'મારી સાથે સીધી વાત કરો',
      emailTitle: 'ઈમેલ મોકલો',
      emailSub: 'રિપોર્ટ કે ડૉક્ટરની ચિઠ્ઠી માટે',
      clinicBoxTitle: 'મારી હાલની નોકરી (સેન્ટર)',
      clinicBoxName: 'હેલ્પિંગ હેન્ડ્સ ચાઇલ્ડ ડેવલપમેન્ટ એન્ડ એજ્યુકેશન સેન્ટર · આણંદ, ગુજરાત',
      clinicBoxDesc: 'એપોઇન્ટમેન્ટ દ્વારા બાળકો માટે પ્રેમાળ ક્લિનિક થેરાપી.',
      homeBoxTitle: 'મારી હોમ વિઝિટ સેવા',
      homeBoxDesc:
        'તમારા ઘરે આવીને વ્યક્તિગત થેરાપી — ચાર્જ જરૂરી કામ મુજબ પહેલેથી સ્પષ્ટ જણાવાય છે.',
      feeReminder:
        'તમે ગુજરાતી, હિન્દી કે English — તમને જે ભાષા ફાવે એમાં મારી સાથે આરામથી વાત કરી શકો છો.',
      copyText: 'કોપી',
      copiedText: 'કોપી થયું!',
    },
    resumeModal: {
      backBtn: 'હોમ પર પાછા જાઓ',
      printBtn: 'પ્રિન્ટ / PDF સેવ કરો',
      noteBanner: 'મારો રિઝ્યુમ — PDF ફાઇલ માટે તૈયાર.',
    },
    footerNote: 'ડૉ. શ્રુતિ પ્રજાપતિ · ક્લિનિક અને હોમ વિઝિટ · આણંદ, ગુજરાત',
  },

  /* ===================== HINDI (Deeply Empathetic, Family-Like, Special-Ability Focused) ===================== */
  hi: {
    brandName: 'डॉ. श्रुति प्रजापति',
    doctorTitle: 'मेरे केयर स्पेस में आपका स्वागत है',
    nav: {
      home: 'होम',
      services: 'सेवाएं',
      about: 'मेरे बारे में',
      contact: 'संपर्क',
    },
    contactCta: 'संपर्क करें',
    languageLabel: 'भाषा',
    hero: {
      introHighlight: 'मैं हूँ डॉ. श्रुति प्रजापति',
      kicker: '',
      headingLine1: 'हर बच्चा अनोखा है — उसकी अपनी',
      headingHighlight: 'खास ताक़त',
      headingLine2: 'को पंख दें।',
      subtitle:
        'माता-पिता के मन की हर चिंता को मैं महसूस करती हूँ। मैं हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट एंड एजुकेशन सेंटर (आनंद, गुजरात) में फुल-टाइम काम करती हूँ और होम विज़िट भी करती हूँ — जहाँ इलाज नहीं, प्यार और खेल होता है।',
      heartNote: 'कोई बच्चा कमज़ोर या अक्षम नहीं होता — बस उसका सीखने का तरीका थोड़ा खास होता है।',
      primaryBtn: 'संपर्क करें',
      resumeBtn: 'रिज़्यूमे PDF',
      secondaryBtn: 'सेवाएं देखें',
      badgeDoctor: 'मैं हूँ डॉ. श्रुति प्रजापति',
      badgeSub: 'बच्चों की फिजियोथेरेपिस्ट · MPT, BPT',
    },
    resumeStrip: {
      kicker: 'ऑफिशियल रिज़्यूमे PDF',
      title: 'मेरा पूरा रिज़्यूमे PDF देखें',
      sub: 'चारुसट यूनिवर्सिटी की शिक्षा, फुल-टाइम क्लिनिक अनुभव, NICU ट्रेनिंग और वर्कशॉप।',
      btnText: 'रिज़्यूमे PDF खोलें',
    },
    highlights: {
      clinicTitle: 'फुल-टाइम बाल फिजियो',
      clinicSub: 'हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट सेंटर · आनंद, गुजरात',
      homeTitle: 'घर पर होम विज़िट',
      homeSub: 'चार्ज ज़रूरी काम और समय के अनुसार',
      ageTitle: 'बच्चे मुख्य · हर उम्र के लिए',
      ageSub: 'बच्चों (0–14 वर्ष) की विशेष देखभाल के साथ हर उम्र के लोगों के लिए फिजियोथेरेपी और रिकवरी प्लान',
    },
    quickHelp: {
      heading: 'मन में कोई सवाल है? मैं सरल भाषा में समझाती हूँ',
      sub: 'जो विषय आपसे जुड़ा हो उसे चुनें और जानें मैं कैसे मदद करती हूँ।',
      seeAllLink: 'सभी सेवाएं देखें',
      items: [
        {
          id: 'baby',
          title: 'नन्हे शिशु के पहले कदम',
          reply:
            'घबराएं नहीं — गर्दन संभालने, पलटने या बैठने में थोड़ा समय लग रहा हो, तो प्यार भरे खेलों से बच्चे बहुत जल्दी सीखते हैं।',
          bg: 'bg-[#FFF5D6]',
          border: 'border-[#F3D57C]',
          accent: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'walk',
          title: 'चलना और संतुलन',
          reply:
            'पंजों पर चलना, फ्लैट फुट या बार-बार गिरना — बच्चे को डांटने के बजाय मज़ेदार खेलों से मैं उसके कदम मज़बूत बनाती हूँ।',
          bg: 'bg-[#E5F4EF]',
          border: 'border-[#A7DCCB]',
          accent: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'special',
          title: 'अनोखी क्षमता और न्यूरो केयर',
          reply:
            'सेरेब्रल पाल्सी हो या मसल टोन की चुनौती — मैं कमियों पर नहीं, आपके बच्चे के भीतर छिपी खूबियों और आत्मविश्वास पर काम करती हूँ।',
          bg: 'bg-[#EAF2FC]',
          border: 'border-[#B0D2F5]',
          accent: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'खेल और आत्मविश्वास',
          reply:
            'अगर बच्चा झिझकता है या नए माहौल से घबराता है, तो आर्ट, खेल और सेंसरी एक्टिविटी से मैं उसका भरोसा बढ़ाती हूँ।',
          bg: 'bg-[#FDECE6]',
          border: 'border-[#F4BAA8]',
          accent: '#C45137',
          iconType: 'play',
        },
      ],
    },
    servicesPage: {
      kicker: 'अपनापन और देखभाल',
      heading: 'खुशनुमा फिजियोथेरेपी क्लिनिक में या आपके घर पर।',
      headingLead: 'खुशनुमा फिजियोथेरेपी',
      headingSpot1: 'क्लिनिक में',
      headingJoin: 'या',
      headingSpot2: 'आपके घर पर।',
      sub: 'डरावने अस्पताल जैसा माहौल नहीं, बल्कि ऐसी जगह जहाँ बच्चा हँसते हुए अपने मन से खेले।',
      clinicCardTitle: 'क्लिनिक सेवा',
      clinicCardClinicName: 'हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट एंड एजुकेशन सेंटर · आनंद, गुजरात',
      clinicCardDesc:
        'जहाँ मैं फुल-टाइम पीडियाट्रिक फिजियोथेरेपिस्ट हूँ — बच्चों के लिए सुरक्षित, रंगीन और आनंदमय माहौल में थेरेपी।',
      homeCardTitle: 'घर पर होम विज़िट',
      homeCardDesc:
        'कई बच्चे अपने घर और अपनों के बीच सबसे खुलकर आगे बढ़ते हैं। मैं आपके घर आकर धैर्य और प्यार से सेशन देती हूँ।',
      homeCardNote: 'होम विज़िट का शुल्क ज़रूरी काम और समय के अनुसार साफ-सुथरे ढंग से तय होता है।',
      listHeading: 'मैं बच्चों के विकास में कैसे मदद करती हूँ',
      allAgesCard: {
        kicker: 'बच्चों के साथ-साथ · हर उम्र के लिए फिजियोथेरेपी',
        title: 'हर उम्र के लोगों के लिए फिजियोथेरेपी व एक्सरसाइज़ प्लान',
        desc: 'बच्चों की फिजियोथेरेपी मेरी खास विशेषज्ञता है, और मेरे BPT व MPT के ज्ञान और अनुभव के साथ मैं बड़ों, बुजुर्गों या किसी भी उम्र के व्यक्ति की समस्या देखकर सही एक्सरसाइज़ प्लान और रिकवरी में मदद करती हूँ।',
        points: [
          'कमर, गर्दन, कंधे और घुटनों के दर्द में राहत',
          'आपकी ज़रूरत के अनुसार आसान होम एक्सरसाइज़ प्लान',
          'फ्रैक्चर, मोच या सर्जरी के बाद सुरक्षित रिकवरी',
          'बुजुर्गों के लिए चलने-फिरने व जोड़ों की देखभाल',
        ],
      },
      simpleWords: {
        kicker: 'माता-पिता के लिए सरल गाइड',
        heading: 'भारी मेडिकल शब्द, बिल्कुल आसान भाषा में',
        sub: 'रिपोर्ट के कठिन नाम पढ़कर घबराएं नहीं — किसी भी शब्द पर टैप करें और जानें इसका असली मतलब क्या है।',
        meaningLabel: 'आसान शब्दों में मतलब',
        therapyLabel: 'मैं इसमें कैसे मदद करती हूँ?',
        items: [
          {
            id: 'sensory-int',
            term: 'सेंसरी इंटीग्रेशन (Sensory Integration)',
            shortTag: 'स्पर्श, आवाज़ और संतुलन की समझ',
            simpleMeaning:
              'बच्चे का दिमाग आसपास की आवाज़, स्पर्श, रोशनी या हलचल को कैसे समझता है — यही सेंसरी प्रोसेसिंग है।',
            howItHelps:
              'झूले, स्पर्श वाले खेल और बैलेंस एक्टिविटी से मैं बच्चे को शांत और सहज महसूस कराती हूँ।',
            accent: '#664CB0',
            bg: 'bg-[#F3EEFB]',
          },
          {
            id: 'dev-delay',
            term: 'डेवलपमेंटल डिले (Developmental Delay)',
            shortTag: 'थोड़ा समय लेकर सीखना',
            simpleMeaning:
              'इसका मतलब यह नहीं कि बच्चा नहीं कर पाएगा — बस बैठने, रेंगने या चलने में उसे थोड़ा अतिरिक्त समय और साथ चाहिए।',
            howItHelps:
              'बिना किसी दबाव के मज़ेदार फ्लोर प्ले से बच्चे में ताक़त आती है और वह खुशी-खुशी आगे बढ़ता है।',
            accent: '#A6720A',
            bg: 'bg-[#FFF7DF]',
          },
          {
            id: 'muscle-tone',
            term: 'मसल टोन (Hypotonia / Spasticity)',
            shortTag: 'मांसपेशियों का ढीलापन या अकड़न',
            simpleMeaning:
              'हाइपोटोनिया का मतलब मांसपेशियों का थोड़ा ढीला होना और स्पास्टिसिटी का मतलब हिलने में जकड़न महसूस होना है।',
            howItHelps:
              'कोमल स्ट्रेचिंग और खेल-खेल में मज़बूती की कसरत से हाथ-पैर चलाना आसान बनता है।',
            accent: '#196B60',
            bg: 'bg-[#E6F5F0]',
          },
          {
            id: 'cp',
            term: 'सेरेब्रल पाल्सी (Cerebral Palsy - CP)',
            shortTag: 'चलने-फिरने व संतुलन का साथ',
            simpleMeaning:
              'बचपन से मूवमेंट और बैलेंस को प्रभावित करने वाली स्थिति — हर बच्चा अनोखा है और सही थेरेपी से काफी आत्मनिर्भर बन सकता है।',
            howItHelps:
              'बच्चे की खूबियों पर काम करके मैं बैठने, खड़े होने और रोज़ के कामों को आसान बनाने में मदद करती हूँ।',
            accent: '#2B67A6',
            bg: 'bg-[#EAF3FC]',
          },
          {
            id: 'early-int',
            term: 'NICU अर्ली इंटरवेंशन (Early Intervention)',
            shortTag: 'समय से पहले जन्मे शिशु की देखभाल',
            simpleMeaning:
              'प्री-टर्म या NICU से घर आए नन्हे शिशुओं के शुरुआती विकास के लिए बहुत कोमल और प्यार भरी देखरेख।',
            howItHelps:
              'हल्के टमी टाइम और माता-पिता को आसान हैंडलिंग टिप्स देकर मैं शिशु की मज़बूत शुरुआत कराती हूँ।',
            accent: '#C45137',
            bg: 'bg-[#FDEEE8]',
          },
          {
            id: 'gait',
            term: 'गेट और बैलेंस ट्रेनिंग (Gait Training)',
            shortTag: 'चलने का तरीका और स्थिरता',
            simpleMeaning:
              '“गेट” का मतलब बस चलने का तरीका होता है — जैसे पंजों पर चलना, पैर अंदर मुड़ना या बार-बार गिरना।',
            howItHelps:
              'स्टेपिंग स्टोन और एनिमल-वॉक जैसे मज़ेदार खेलों से बच्चे का चलना अपने-आप सुधरता है।',
            accent: '#1D7A6E',
            bg: 'bg-[#EBF6F2]',
          },
        ],
      },
      feeRibbonTitle: 'होम विज़िट चार्ज या समय के बारे में पूछना है?',
      feeRibbonText:
        'बेझिझक व्हाट्सएप पर लिखें। आपके बच्चे की ज़रूरत समझकर मैं शुरू करने से पहले ही साफ जानकारी दूँगी।',
      feeRibbonBtn: 'व्हाट्सएप पर पूछें',
      items: [
        {
          id: 'milestones',
          title: 'नवजात शिशु देखभाल',
          age: '0 – 18 महीने',
          shortDesc: 'प्री-टर्म (NICU) बेबी, टमी टाइम, पलटने और बैठने के लिए कोमल शुरुआत।',
          cardBg: 'bg-[#FFF7DF]',
          borderColor: 'border-[#F5DF9B]',
          iconBg: 'bg-[#FCE7A8]',
          accentColor: '#A6720A',
          iconType: 'baby',
        },
        {
          id: 'neuro',
          title: 'स्पेशल एबिलिटी व न्यूरो केयर',
          age: '6 महीने – 14 वर्ष',
          shortDesc: 'सेरेब्रल पाल्सी या मसल टोन में बच्चे की अपनी ताक़त और आत्मनिर्भरता पर काम।',
          cardBg: 'bg-[#EAF3FC]',
          borderColor: 'border-[#C1DCF7]',
          iconBg: 'bg-[#CBE1F8]',
          accentColor: '#2B67A6',
          iconType: 'balance',
        },
        {
          id: 'sensory',
          title: 'सेंसरी और प्ले थेरेपी',
          age: '1 – 10 वर्ष',
          shortDesc: 'बैलेंस, स्पर्श-समझ और शांत ध्यान बढ़ाने वाले मज़ेदार खेल।',
          cardBg: 'bg-[#F1ECFA]',
          borderColor: 'border-[#D7C8F3]',
          iconBg: 'bg-[#DCD0F4]',
          accentColor: '#664CB0',
          iconType: 'play',
        },
        {
          id: 'walking',
          title: 'चाल, संतुलन और पोश्चर',
          age: '2 – 14 वर्ष',
          shortDesc: 'पंजों पर चलना, फ्लैट फुट या बार-बार गिरने की समस्या में खेल-खेल में सुधार।',
          cardBg: 'bg-[#E6F5F0]',
          borderColor: 'border-[#B9E2D4]',
          iconBg: 'bg-[#C1E8DB]',
          accentColor: '#196B60',
          iconType: 'steps',
        },
        {
          id: 'ortho',
          title: 'प्लास्टर या चोट के बाद रिकवरी',
          age: '2 – 14 वर्ष',
          shortDesc: 'फ्रैक्चर या प्लास्टर हटने के बाद बिना दर्द और डर के फिर से खेलना-कूदना।',
          cardBg: 'bg-[#FDEEE8]',
          borderColor: 'border-[#F6C8B8]',
          iconBg: 'bg-[#F9D0C2]',
          accentColor: '#C45137',
          iconType: 'strength',
        },
        {
          id: 'counsel',
          title: 'माता-पिता के साथ अपनापन',
          age: 'हर परिवार के लिए',
          shortDesc: 'दिल की बात सुनना और घर पर करने लायक आसान 5-मिनट की गतिविधियाँ सिखाना।',
          cardBg: 'bg-[#EBF6F2]',
          borderColor: 'border-[#BDE3D6]',
          iconBg: 'bg-[#C8E9DE]',
          accentColor: '#1D7A6E',
          iconType: 'breath',
        },
      ],
    },
    aboutPage: {
      kicker: 'अपनेपन और विश्वास की कहानी',
      heroName: 'मैं हूँ डॉ. श्रुति प्रजापति',
      heroRole: 'पीडियाट्रिक फिजियोथेरेपिस्ट (MPT, BPT) · हेल्पिंग हैंड्स क्लिनिक और होम विज़िट',
      heading: 'जो बच्चों के साथ बच्चा बनकर उनकी दुनिया को खूबसूरत बनाती है।',
      story1:
        'मैं जानती हूँ कि माता-पिता के लिए अपने बच्चे की छोटी-सी परेशानी भी कितना बड़ा बोझ लगती है। इसलिए मैं बच्चों को “मरीज़” नहीं, अपना छोटा दोस्त मानती हूँ — हम साथ में रंग भरते हैं, खेलते हैं और हँसते-हँसते नए मुकाम हासिल करते हैं।',
      story2:
        'चारुसट यूनिवर्सिटी से BPT और MPT (पीडियाट्रिक्स) के बाद, पहले रिलाइफ डेवलपमेंटल सेंटर (RDCC), वडोदरा, गुजरात में जॉब करने के पश्चात, अब मैं हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट एंड एजुकेशन सेंटर, आनंद, गुजरात में फुल-टाइम कार्यरत हूँ। मेरा मुख्य फोकस बच्चों पर है, साथ ही मैं हर उम्र के लोगों के दर्द और रिकवरी के लिए भी जाँच कर सही एक्सरसाइज़ प्लान देती हूँ।',
      heartPromise:
        'मेरा विश्वास साफ है: हर बच्चे के भीतर अपनी एक खास रोशनी होती है — उसे बस तुलना नहीं, प्यार और सही साथ चाहिए।',
      hobbyLine: 'आर्ट और क्राफ्ट · रीडिंग · ट्रेकिंग',
      pillars: [
        {
          title: 'दोस्ती पहले, थेरेपी बाद में',
          desc: 'जब बच्चा मुस्कुराकर हाथ थामता है, तो हर मुश्किल आसान हो जाती है।',
          bg: 'bg-[#FFF5D6]',
          accent: '#A6720A',
        },
        {
          title: 'परिवार जैसा साथ',
          desc: 'भारी मेडिकल शब्द नहीं — माता-पिता के साथ मिलकर आसान रास्ते निकालना।',
          bg: 'bg-[#E5F4EF]',
          accent: '#196B60',
        },
        {
          title: 'सच्चा हॉस्पिटल अनुभव',
          desc: 'NICU, चिल्ड्रन हॉस्पिटल और चाइल्ड डेवलपमेंट सेंटर का अनुभव।',
          bg: 'bg-[#FDECE6]',
          accent: '#C45137',
        },
      ],
      eduHeading: 'शिक्षा',
      education: [
        {
          year: '2023 – 2025',
          title: 'मास्टर्स ऑफ पीडियाट्रिक फिजियोथेरेपी (MPT)',
          sub: 'चारुसट यूनिवर्सिटी · GPA 8.12',
        },
        {
          year: '2018 – 2023',
          title: 'बैचलर्स ऑफ फिजियोथेरेपी (BPT)',
          sub: 'चारुसट यूनिवर्सिटी · GPA 7.60',
        },
      ],
      expHeading: 'जॉब और वर्तमान सेवाएं',
      experience: [
        {
          role: 'फुल-टाइम जॉब · पीडियाट्रिक फिजियोथेरेपिस्ट',
          place: 'हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट एंड एजुकेशन सेंटर · आनंद, गुजरात',
          current: true,
        },
        {
          role: 'पर्सनल होम विज़िट (वर्तमान में जारी)',
          place: 'घर आकर काम और ज़रूरत के अनुसार विशेष सेशन',
          current: true,
        },
        {
          role: 'ऑन-कॉल हॉस्पिटल केयर व NGO सेवा (वर्तमान में जारी)',
          place: 'शैशव हॉस्पिटल, सद्गुरु चिल्ड्रन हॉस्पिटल व सक्षम दिव्यांग सेंटर',
          current: true,
        },
        {
          role: 'पूर्व जॉब · पीडियाट्रिक क्लिनिकल थेरेपिस्ट',
          place: 'रिलाइफ डेवलपमेंटल सेंटर (RDCC) · वडोदरा, गुजरात',
        },
      ],
      certHeading: 'वर्कशॉप और सम्मान',
      certifications: [
        'सेंसरी इंटीग्रेशन वर्कशॉप',
        'एसेंशियल न्यूबॉर्न केयर (नवजात देखभाल) सिम्पोज़ियम',
        'पोस्टर प्रेजेंटेशन — 15th इंटरनेशनल फिजियोथेरेपी समिट (Physiofest 2025)',
        'सेरेब्रल पाल्सी के बच्चों के लिए असिस्टिव टेक्नोलॉजी प्रशिक्षण',
        'NICU व पीडियाट्रिक OPD क्लिनिकल ट्रेनिंग (चारुसट व काशीबेन चिल्ड्रन हॉस्पिटल)',
      ],
    },
    contactPage: {
      kicker: 'सीधा व्हाट्सएप और संपर्क',
      heading: 'अपनी समस्या सीधे मुझे व्हाट्सएप पर लिखें।',
      sub: 'नीचे 4 आसान जानकारी भरें और सेंड दबाएं — आपका संदेश सीधे मेरे व्हाट्सएप चैट में खुल जाएगा।',
      formTitle: 'मुझे व्हाट्सएप पर जानकारी भेजें',
      formSub: 'समय या होम विज़िट चार्ज पूछने के लिए बेझिझक मुझे लिखें।',
      nameLabel: 'माता-पिता / आपका नाम',
      namePlaceholder: 'जैसे: प्रिया पटेल',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: 'जैसे: 98765 43210',
      ageLabel: 'बच्चे / व्यक्ति की उम्र',
      agePlaceholder: 'जैसे: 10 महीने / 4 साल / 38 साल',
      visitTypeLabel: 'आप क्या चाहते हैं?',
      visitHome: 'होम विज़िट (घर पर)',
      visitClinic: 'क्लिनिक विज़िट',
      problemLabel: 'परेशानी के बारे में बताएं',
      problemPlaceholder: 'जैसे: बच्चे का देर से चलना, या बड़ों के कमर/घुटने का दर्द व एक्सरसाइज़ प्लान...',
      sendBtn: 'व्हाट्सएप पर भेजें',
      sentSuccessTitle: 'मेरे लिए आपका संदेश तैयार है!',
      sentSuccessDesc:
        'अगर व्हाट्सएप अपने आप न खुले, तो नीचे हरे बटन पर क्लिक करें।',
      openAgainBtn: 'व्हाट्सएप खोलें',
      sendAnotherBtn: 'जानकारी बदलें',
      callTitle: 'सीधे कॉल करें',
      callSub: 'मुझसे सीधी बात करें',
      emailTitle: 'ईमेल भेजें',
      emailSub: 'रिपोर्ट या डॉक्टर की पर्ची के लिए',
      clinicBoxTitle: 'मेरी वर्तमान जॉब (क्लिनिक)',
      clinicBoxName: 'हेल्पिंग हैंड्स चाइल्ड डेवलपमेंट एंड एजुकेशन सेंटर · आनंद, गुजरात',
      clinicBoxDesc: 'अपॉइंटमेंट द्वारा बच्चों के लिए दोस्ताना क्लिनिक सेशन।',
      homeBoxTitle: 'मेरी होम विज़िट सेवा',
      homeBoxDesc:
        'आपके घर पर व्यक्तिगत फिजियोथेरेपी — चार्ज ज़रूरत और काम के अनुसार पहले ही बता दिए जाते हैं।',
      feeReminder:
        'आप हिन्दी, गुजराती या English — जिस भाषा में मन चाहे, मुझसे खुलकर बात कर सकते हैं।',
      copyText: 'कॉपी',
      copiedText: 'कॉपी हो गया!',
    },
    resumeModal: {
      backBtn: 'होम पर वापस जाएं',
      printBtn: 'प्रिंट / PDF सेव करें',
      noteBanner: 'मेरा ऑफिशियल रिज़्यूमे — आपकी PDF फाइल के लिए तैयार।',
    },
    footerNote: 'डॉ. श्रुति प्रजापति · क्लिनिक और होम विज़िट · आनंद, गुजरात',
  },
};
