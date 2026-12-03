import { Language } from './translations';

export interface FirstVisitStep {
  step: string;
  title: string;
  desc: string;
  bg: string;
  border: string;
  accent: string;
  icon: 'play' | 'check' | 'plan';
}

export interface MilestoneStage {
  id: string;
  label: string;
  title: string;
  signs: string[];
  reassurance: string;
  bg: string;
  border: string;
  accent: string;
}

export interface ParentKindWord {
  quote: string;
  author: string;
  context: string;
  bg: string;
}

export interface ExtraContent {
  greetings: {
    morning: string;
    afternoon: string;
    evening: string;
  };
  firstVisit: {
    kicker: string;
    heading: string;
    sub: string;
    steps: FirstVisitStep[];
  };
  milestones: {
    kicker: string;
    heading: string;
    sub: string;
    askBtn: string;
    stages: MilestoneStage[];
  };
  parentWords: {
    kicker: string;
    heading: string;
    sub: string;
    verifiedLabel: string;
    items: ParentKindWord[];
  };
  floating: {
    whatsappLabel: string;
    whatsappHello: string;
    mascotTapHint: string;
    mascotNotes: string[];
  };
  share: {
    btnLabel: string;
    messagePrefix: string;
  };
}

export const EXTRAS: Record<Language, ExtraContent> = {
  en: {
    greetings: {
      morning: 'Good morning',
      afternoon: 'Good afternoon',
      evening: 'Good evening',
    },
    firstVisit: {
      kicker: 'Zero Fear, Zero Tears',
      heading: 'What Happens in the First Visit?',
      sub: 'No scary machines or hospital pressure—just a warm, unhurried start designed around your child.',
      steps: [
        {
          step: '01',
          title: 'Play & Comfort',
          desc: 'I spend the first few minutes becoming your child’s friend with toys, smiles, and calm play.',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
          icon: 'play',
        },
        {
          step: '02',
          title: 'Gentle Check',
          desc: 'While your child plays naturally, I observe their balance, posture, muscle tone, and movement.',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
          icon: 'check',
        },
        {
          step: '03',
          title: 'Simple Home Plan',
          desc: 'We talk openly in plain language, and I share easy, joyful activities you can enjoy at home.',
          bg: 'bg-[#FDEEE8]',
          border: 'border-[#F6C8B8]',
          accent: '#C45137',
          icon: 'plan',
        },
      ],
    },
    milestones: {
      kicker: 'Gentle Age Guide',
      heading: 'Every Child Blooms at Their Own Pace',
      sub: 'Here are a few everyday signs to smile about—and if anything ever feels delayed, I’m just one message away.',
      askBtn: 'Ask Me About This Stage',
      stages: [
        {
          id: '0-6m',
          label: '0 – 6 mo',
          title: 'Early Head & Tummy Strength',
          signs: [
            'Lifting & steadying the head during tummy time',
            'Turning smoothly toward familiar voices & toys',
            'Starting to roll side-to-side with curiosity',
          ],
          reassurance: 'Tiny gentle stretches and playful tummy time make a huge difference in these early months.',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
        },
        {
          id: '6-12m',
          label: '6 – 12 mo',
          title: 'Sitting, Crawling & Exploring',
          signs: [
            'Sitting up steadily without tipping over',
            'Crawling, scooting, or pulling up to stand',
            'Reaching out eagerly with both hands to play',
          ],
          reassurance: 'Some babies skip crawling or sit a little later—gentle floor play builds confidence naturally.',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
        },
        {
          id: '1-2y',
          label: '1 – 2 yrs',
          title: 'First Steps & Little Adventures',
          signs: [
            'Taking steady independent steps across the room',
            'Bending down to pick up a favorite toy and standing back up',
            'Climbing onto a low cushion or kicking a soft ball',
          ],
          reassurance: 'Wobbly steps or occasional toe-walking are very common—fun stepping games help balance click.',
          bg: 'bg-[#EAF3FC]',
          border: 'border-[#C1DCF7]',
          accent: '#2B67A6',
        },
        {
          id: '2y+',
          label: '2+ yrs',
          title: 'Running, Jumping & Coordination',
          signs: [
            'Walking & running smoothly without frequent falls',
            'Jumping with both feet and climbing stairs with support',
            'Feeling calm, steady, and confident during group play',
          ],
          reassurance: 'Whether it is flat feet, clumsiness, or sensory comfort, playful drills make kids feel proud.',
          bg: 'bg-[#F3EEFB]',
          border: 'border-[#D9CCF2]',
          accent: '#664CB0',
        },
      ],
    },
    parentWords: {
      kicker: 'Trusted by Families',
      heading: 'Success Stories',
      sub: 'Short notes from real parents celebrating their little ones’ progress.',
      verifiedLabel: 'Verified',
      items: [
        {
          quote:
            'Our daughter used to cry at every clinic, but with Dr. Shruti she gets excited for playtime. Within weeks she started walking with real confidence.',
          author: 'Parent of a 2-year-old',
          context: 'Walking & Balance Care',
          bg: 'bg-[#FFF7DF]',
        },
        {
          quote:
            'She sat right on our living-room mat, explained everything calmly in Gujarati, and gave us easy daily play tips. Our baby’s sitting balance improved so quickly.',
          author: 'Parent of a 10-month-old',
          context: 'Home Visit · Infant Milestones',
          bg: 'bg-[#E6F5F0]',
        },
        {
          quote:
            'So patient and warm—she never compares our son to anyone else and celebrates every small win. We finally feel supported and hopeful.',
          author: 'Parent of a 5-year-old',
          context: 'Sensory & Special-Ability Care',
          bg: 'bg-[#FDEEE8]',
        },
      ],
    },
    floating: {
      whatsappLabel: 'Chat on WhatsApp',
      whatsappHello: 'Hello Dr. Shruti Prajapati, I visited your portfolio and would like to ask a question.',
      mascotTapHint: 'Tap me for a smile!',
      mascotNotes: [
        'Hi! Every small step your child takes is a big victory.',
        'Therapy here means laughter, toys, and zero scary machines!',
        'Parents, you are doing an amazing job. I’m here to walk beside you.',
        'Have a quick question for your child or yourself? Message me anytime!',
      ],
    },
    share: {
      btnLabel: 'Share on WhatsApp',
      messagePrefix:
        'Sharing Dr. Shruti Prajapati’s Pediatric & General Physiotherapy portfolio (Clinic & Home Visits, +91 63559 67016): ',
    },
  },

  gu: {
    greetings: {
      morning: 'સુપ્રભાત',
      afternoon: 'નમસ્તે',
      evening: 'શુભ સાંજ',
    },
    firstVisit: {
      kicker: 'ડર વગરની શરૂઆત',
      heading: 'પહેલી મુલાકાતમાં શું થાય છે?',
      sub: 'કોઈ ભારે મશીન કે દવાખાનાનો ડર નહીં — ફક્ત બાળકને ગમે તેવી હળવી, પ્રેમાળ શરૂઆત.',
      steps: [
        {
          step: '૦૧',
          title: 'પહેલા દોસ્તી અને રમત',
          desc: 'શરૂઆતની થોડી મિનિટો હું ફક્ત રમકડાં અને હસી-મજાકથી બાળક સાથે દોસ્તી કરું છું.',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
          icon: 'play',
        },
        {
          step: '૦૨',
          title: 'હળવી અને શાંત તપાસ',
          desc: 'બાળક રમતું હોય એ જ દરમિયાન હું એનું સંતુલન, બેસવાની રીત અને સ્નાયુની તાકાત જોઉં છું.',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
          icon: 'check',
        },
        {
          step: '૦૩',
          title: 'ઘરે કરવાનો સાદો પ્લાન',
          desc: 'મમ્મી-પપ્પા સાથે સાદી ભાષામાં વાત કરીને ઘરે રમાડી શકાય તેવી સરળ પ્રવૃત્તિઓ સમજાવું છું.',
          bg: 'bg-[#FDEEE8]',
          border: 'border-[#F6C8B8]',
          accent: '#C45137',
          icon: 'plan',
        },
      ],
    },
    milestones: {
      kicker: 'ઉંમર મુજબ સાદી સમજ',
      heading: 'દરેક બાળક પોતાની ગતિએ ખીલે છે',
      sub: 'અહીં ઉંમર મુજબ થોડા રોજિંદા સંકેતો આપ્યા છે — મનમાં કોઈ પણ શંકા હોય તો એક મેસેજ કરી શકો છો.',
      askBtn: 'આ ઉંમર વિશે મને પૂછો',
      stages: [
        {
          id: '0-6m',
          label: '૦ – ૬ મહિના',
          title: 'ડોક અને ટમી ટાઈમની મજબૂતી',
          signs: [
            'ઊંધા સુવડાવતા ધીમે-ધીમે ડોક ઊંચી કરવી',
            'ઓળખીતા અવાજ કે રમકડાં તરફ નજર ફેરવવી',
            'હસતા-રમતા પડખું ફરવાની શરૂઆત કરવી',
          ],
          reassurance: 'નાની ઉંમરમાં હળવું ટમી ટાઈમ અને પ્રેમાળ રમત બાળકને ખૂબ સરસ મજબૂતી આપે છે.',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
        },
        {
          id: '6-12m',
          label: '૬ – ૧૨ મહિના',
          title: 'બેસવું, ભાખોડિયા અને શોધખોળ',
          signs: [
            'ટેકા વગર શાંતિથી બેસીને રમવું',
            'ભાખોડિયા ભરવા કે કોઈ વસ્તુ પકડીને ઊભા થવું',
            'બંને હાથથી ઉત્સાહથી રમકડાં પકડવા',
          ],
          reassurance: 'ઘણાં બાળકો થોડું મોડું બેસે કે સીધા ઊભા થાય — રમત-રમતમાં બધું સહજ રીતે આવી જાય છે.',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
        },
        {
          id: '1-2y',
          label: '૧ – ૨ વર્ષ',
          title: 'પહેલા પગલાં અને નાની મસ્તી',
          signs: [
            'ઘરમાં ધીમે-ધીમે પોતાના પગે ચાલવું',
            'નીચેથી રમકડું ઉપાડીને ફરી ઊભા થઈ જવું',
            'નાના દડાને લાત મારવી કે ગાદી પર ચડવું',
          ],
          reassurance: 'શરૂઆતમાં થોડું ડગમગાવું કે પંજા પર ચાલવું સામાન્ય છે — મજેદાર રમતોથી બેલેન્સ જલ્દી સેટ થાય છે.',
          bg: 'bg-[#EAF3FC]',
          border: 'border-[#C1DCF7]',
          accent: '#2B67A6',
        },
        {
          id: '2y+',
          label: '૨+ વર્ષ',
          title: 'દોડવું, કૂદવું અને આત્મવિશ્વાસ',
          signs: [
            'વારંવાર પડ્યા વગર આરામથી ચાલવું અને દોડવું',
            'બંને પગે નાના કૂદકા મારવા અને પગથિયાં ચડવા',
            'બીજા બાળકો સાથે ખુલીને અને ખુશીથી રમવું',
          ],
          reassurance: 'ફ્લેટ ફૂટ હોય કે રમતમાં થોડો સંકોચ, રમતભરી કસરતોથી બાળકમાં ગજબનો આત્મવિશ્વાસ આવે છે.',
          bg: 'bg-[#F3EEFB]',
          border: 'border-[#D9CCF2]',
          accent: '#664CB0',
        },
      ],
    },
    parentWords: {
      kicker: 'પરિવારોનો વિશ્વાસ',
      heading: 'સફળતાની વાતો (Success Stories)',
      sub: 'બાળકોની નાની-મોટી જીત વિશે માતા-પિતાના સાચા અનુભવો.',
      verifiedLabel: 'વેરિફાઇડ',
      items: [
        {
          quote:
            'અમારી દીકરી દરેક ક્લિનિકમાં રડી પડતી, પણ ડૉ. શ્રુતિ પાસે જાતે રમવા આવવાની રાહ જુએ છે. થોડા જ અઠવાડિયામાં એ આત્મવિશ્વાસથી ચાલતી થઈ ગઈ.',
          author: '૨ વર્ષની દીકરીના માતા-પિતા',
          context: 'ચાલવું અને બેલેન્સ થેરાપી',
          bg: 'bg-[#FFF7DF]',
        },
        {
          quote:
            'ઘરે આવીને સાદી ગુજરાતીમાં બધું સમજાવ્યું અને રોજની સરળ રમતો શીખવી. અમારા બાળકનું બેસવાનું સંતુલન ખૂબ જલ્દી સુધરી ગયું.',
          author: '૧૦ મહિનાના બાળકના માતા-પિતા',
          context: 'હોમ વિઝિટ · શિશુ સંભાળ',
          bg: 'bg-[#E6F5F0]',
        },
        {
          quote:
            'ખૂબ ધીરજ અને પ્રેમથી કામ કરે છે, અને ક્યારેય બીજા બાળકો સાથે સરખામણી નથી કરતાં. દરેક નાની પ્રગતિ અમને નવી હિંમત આપે છે.',
          author: '૫ વર્ષના દીકરાના માતા-પિતા',
          context: 'સેન્સરી અને સ્પેશિયલ કેર',
          bg: 'bg-[#FDEEE8]',
        },
      ],
    },
    floating: {
      whatsappLabel: 'વોટ્સએપ પર વાત કરો',
      whatsappHello: 'નમસ્તે ડૉ. શ્રુતિ પ્રજાપતિ, મેં તમારી વેબસાઇટ જોઈ અને મારે થોડી માહિતી પૂછવી છે.',
      mascotTapHint: 'મને ટચ કરો!',
      mascotNotes: [
        'નમસ્તે! તમારા બાળકનું દરેક નાનકડું પગલું એક મોટી જીત છે.',
        'અહીં કોઈ ડર કે ભારે મશીન નહીં — ફક્ત રમત અને મુસ્કાન!',
        'મમ્મી-પપ્પા, તમે ખૂબ સરસ સંભાળ રાખો છો — હું તમારી સાથે છું.',
        'બાળક માટે કે તમારા પોતાના માટે કોઈ સવાલ હોય તો બેઝિઝક લખો!',
      ],
    },
    share: {
      btnLabel: 'વોટ્સએપ પર શેર કરો',
      messagePrefix:
        'ડૉ. શ્રુતિ પ્રજાપતિ (બાળકો અને દરેક ઉંમરના ફિઝિયોથેરાપિસ્ટ · ક્લિનિક અને હોમ વિઝિટ, +91 63559 67016) ની વેબસાઇટ: ',
    },
  },

  hi: {
    greetings: {
      morning: 'सुप्रभात',
      afternoon: 'नमस्ते',
      evening: 'शुभ संध्या',
    },
    firstVisit: {
      kicker: 'बिना डर, बिना आँसू',
      heading: 'पहली मुलाक़ात में क्या होता है?',
      sub: 'कोई डरावनी मशीन या अस्पताल जैसा दबाव नहीं — सिर्फ़ बच्चे के साथ प्यार भरी शुरुआत।',
      steps: [
        {
          step: '01',
          title: 'पहले दोस्ती और खेल',
          desc: 'शुरुआत के कुछ मिनट मैं खिलौनों और मुस्कान के साथ बच्चे की दोस्त बनने में लगाती हूँ।',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
          icon: 'play',
        },
        {
          step: '02',
          title: 'कोमल और आसान जाँच',
          desc: 'जब बच्चा आराम से खेल रहा होता है, तभी मैं उसका संतुलन, पोश्चर और मांसपेशियों की ताक़त देखती हूँ।',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
          icon: 'check',
        },
        {
          step: '03',
          title: 'सरल होम प्लान',
          desc: 'माता-पिता से आसान भाषा में बात कर मैं घर पर करने लायक मज़ेदार गतिविधियाँ सिखाती हूँ।',
          bg: 'bg-[#FDEEE8]',
          border: 'border-[#F6C8B8]',
          accent: '#C45137',
          icon: 'plan',
        },
      ],
    },
    milestones: {
      kicker: 'उम्र के अनुसार आसान गाइड',
      heading: 'हर बच्चा अपनी रफ़्तार से खिलता है',
      sub: 'यहाँ हर उम्र के कुछ प्यारे संकेत हैं — मन में कोई भी सवाल हो तो बेझिझक पूछें।',
      askBtn: 'इस उम्र के बारे में मुझसे पूछें',
      stages: [
        {
          id: '0-6m',
          label: '0 – 6 महीने',
          title: 'गर्दन और टमी टाइम की मज़बूती',
          signs: [
            'टमी टाइम में धीरे-धीरे गर्दन उठाकर संभालना',
            'अपनों की आवाज़ और खिलौनों की तरफ़ मुड़ना',
            'खेल-खेल में करवट बदलना शुरू करना',
          ],
          reassurance: 'शुरुआती महीनों में हल्का टमी टाइम और प्यार भरा स्पर्श बहुत सुंदर असर दिखाता है।',
          bg: 'bg-[#FFF7DF]',
          border: 'border-[#F4DC96]',
          accent: '#A6720A',
        },
        {
          id: '6-12m',
          label: '6 – 12 महीने',
          title: 'बैठना, रेंगना और नई खोज',
          signs: [
            'बिना सहारे आराम से बैठकर खेलना',
            'रेंगना या किसी चीज़ को पकड़कर खड़े होने की कोशिश',
            'दोनों हाथों से उत्सुकता से खिलौने थामना',
          ],
          reassurance: 'कुछ बच्चे थोड़ा देर से बैठते या सीधे खड़े होते हैं — फ्लोर प्ले से आत्मविश्वास अपने-आप बढ़ता है।',
          bg: 'bg-[#E6F5F0]',
          border: 'border-[#B9E2D4]',
          accent: '#196B60',
        },
        {
          id: '1-2y',
          label: '1 – 2 वर्ष',
          title: 'नन्हे कदम और पहली उड़ान',
          signs: [
            'कमरे में अपने पैरों पर धीरे-धीरे चलना',
            'नीचे से खिलौना उठाकर फिर से खड़े हो जाना',
            'मुलायम गेंद को किक मारना या गद्दे पर चढ़ना',
          ],
          reassurance: 'शुरुआत में थोड़ा लड़खड़ाना या पंजों पर चलना आम बात है — मज़ेदार खेलों से संतुलन जल्दी बनता है।',
          bg: 'bg-[#EAF3FC]',
          border: 'border-[#C1DCF7]',
          accent: '#2B67A6',
        },
        {
          id: '2y+',
          label: '2+ वर्ष',
          title: 'दौड़ना, कूदना और आत्मविश्वास',
          signs: [
            'बार-बार गिरे बिना आराम से चलना और दौड़ना',
            'दोनों पैरों से कूदना और सहारे से सीढ़ियाँ चढ़ना',
            'दूसरे बच्चों के साथ खुलकर और खुशी से खेलना',
          ],
          reassurance: 'फ्लैट फुट हो या संतुलन की झिझक, खेल-भरी कसरतों से बच्चे का भरोसा बहुत तेज़ी से बढ़ता है।',
          bg: 'bg-[#F3EEFB]',
          border: 'border-[#D9CCF2]',
          accent: '#664CB0',
        },
      ],
    },
    parentWords: {
      kicker: 'परिवारों का भरोसा',
      heading: 'सफलता की कहानियाँ (Success Stories)',
      sub: 'नन्हे कदमों की बड़ी जीत पर माता-पिता के सच्चे अनुभव।',
      verifiedLabel: 'वेरिफाइड',
      items: [
        {
          quote:
            'हमारी बेटी हर क्लिनिक में रोती थी, लेकिन डॉ. श्रुति के पास खुद खेलने जाने का इंतज़ार करती है। कुछ ही हफ़्तों में वह आत्मविश्वास से चलने लगी।',
          author: '2 साल की बेटी के माता-पिता',
          context: 'चाल और संतुलन थेरेपी',
          bg: 'bg-[#FFF7DF]',
        },
        {
          quote:
            'उन्होंने घर आकर सरल भाषा में सब समझाया और रोज़ के आसान खेल सिखाए। हमारे शिशु का बैठने का संतुलन बहुत जल्दी बेहतर हो गया।',
          author: '10 महीने के शिशु के माता-पिता',
          context: 'होम विज़िट · शिशु देखभाल',
          bg: 'bg-[#E6F5F0]',
        },
        {
          quote:
            'इतना धैर्य और अपनापन कम ही मिलता है—वह कभी तुलना नहीं करतीं और हर छोटी जीत का जश्न मनाती हैं। हमें सच में बहुत हौसला मिला।',
          author: '5 साल के बेटे के माता-पिता',
          context: 'सेंसरी और स्पेशल केयर',
          bg: 'bg-[#FDEEE8]',
        },
      ],
    },
    floating: {
      whatsappLabel: 'व्हाट्सएप पर बात करें',
      whatsappHello: 'नमस्ते डॉ. श्रुति प्रजापति, मैंने आपकी वेबसाइट देखी और मुझे एक सवाल पूछना है।',
      mascotTapHint: 'मुझ पर टैप करें!',
      mascotNotes: [
        'नमस्ते! आपके बच्चे का हर छोटा कदम एक बड़ी जीत है।',
        'यहाँ डर नहीं, सिर्फ़ खेल, मुस्कान और अपनापन है!',
        'माता-पिता, आप बहुत अच्छा कर रहे हैं — मैं हर कदम पर साथ हूँ।',
        'बच्चे या अपने लिए कोई भी सवाल हो, मुझे कभी भी मैसेज करें!',
      ],
    },
    share: {
      btnLabel: 'व्हाट्सएप पर शेयर करें',
      messagePrefix:
        'डॉ. श्रुति प्रजापति (पीडियाट्रिक और जनरल फिजियोथेरेपिस्ट · क्लिनिक व होम विज़िट, +91 63559 67016) की वेबसाइट: ',
    },
  },
};

export function getTimeOfDayKey(): 'morning' | 'afternoon' | 'evening' {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}
