// "Just hatched": the sliding panel of new uploads on the home page. 6 slides × 5 lines.
// To announce something new: put a line at the TOP of the first slide and move the last line of each slide down,
// so the newest is always first. For a whole batch (5 lines on one theme), add a new slide at the top and drop the
// last slide instead, so every slide keeps a heading that fits its lines. Keep each line short (one breath), true, and linked to the real page.
// `to` is a web address, or [shelf, n] for question n (counting from 0) of a shelf's first five questions.
// Guide: docs/17-library-map.md, "Announce a new upload".

import { TOPICS } from '../explore';

type Line = { en: string; hi: string; to: string | [string, number] };
export const FRESH: { en: string; hi: string; lines: Line[] }[] = [
  {
    en: 'Fresh on the tree: Sport done, Earth next', hi: 'पेड़ पर ताज़ा: खेल पूरा, अब धरती',
    lines: [
      { en: "Petrology: the fire-or-water quarrel over basalt, a rock named after Kolkata's founder, and the Deccan lava floods", hi: 'शैल विज्ञान: बेसाल्ट पर आग-या-पानी का झगड़ा, कोलकाता के संस्थापक के नाम की चट्टान और दक्कन के लावा प्रवाह', to: '/library/map/earth-sciences/esg-03-05-petrology-and-igneous-processes-rocks-born-from/' },
      { en: "Sedimentology and stratigraphy: the Red Fort's Vindhyan sandstone, Siwalik ape fossils and Rajasthan's stromatolites", hi: 'अवसाद विज्ञान और स्तरविज्ञान: लाल क़िले का विंध्य बलुआ पत्थर, शिवालिक के वानर जीवाश्म और राजस्थान के स्ट्रोमैटोलाइट', to: '/library/map/earth-sciences/esg-03-06-sedimentology-and-stratigraphy-the-earth-s/' },
      { en: "Historical geology: Hutton's deep time, the first map of a nation and the Meghalayan Age named after a cave in Meghalaya", hi: 'ऐतिहासिक भूविज्ञान: हटन का गहन काल, किसी देश का पहला नक्शा और मेघालय की एक गुफा पर रखा गया मेघालयन युग', to: '/library/map/earth-sciences/esg-03-03-historical-geology-reading-the-earth-s-diary-in/' },
      { en: "Mineralogy and crystallography: the Mohs scale, the Braggs' X-rays, forbidden quasicrystals and the diamonds of Golconda", hi: "\u0916\u0928\u093f\u091c \u0935\u093f\u091c\u094d\u091e\u093e\u0928 \u0914\u0930 \u0915\u094d\u0930\u093f\u0938\u094d\u091f\u0932 \u0935\u093f\u091c\u094d\u091e\u093e\u0928: \u092e\u094b\u0939\u094d\u0938 \u092a\u0948\u092e\u093e\u0928\u093e, \u092c\u094d\u0930\u0948\u0917 \u0915\u0940 \u090f\u0915\u094d\u0938-\u0915\u093f\u0930\u0923\u0947\u0902, '\u0935\u0930\u094d\u091c\u093f\u0924' \u0915\u094d\u0935\u093e\u0938\u0940\u0915\u094d\u0930\u093f\u0938\u094d\u091f\u0932 \u0914\u0930 \u0917\u094b\u0932\u0915\u0941\u0902\u0921\u093e \u0915\u0947 \u0939\u0940\u0930\u0947", to: '/library/map/earth-sciences/esg-03-04-mineralogy-and-crystallography-the-building/' },
      { en: 'Economic geology: medieval zinc stills at Zawar, the 3-km-deep Kolar gold mines and a coalfield burning since 1916', hi: 'आर्थिक भूविज्ञान: ज़ावर के मध्यकालीन जस्ता आसवन, 3 किमी गहरी कोलार सोने की खदानें और 1916 से जलता कोयला क्षेत्र', to: '/library/map/earth-sciences/esg-03-01-economic-geology-finding-the-earth-s-treasures/' },
    ],
  },
  {
    en: 'Anatomy, from organs to embryos and molecules', hi: 'शरीर-रचना, अंगों से भ्रूण और अणुओं तक',
    lines: [
      { en: 'The ribosome, the spliceosome and AlphaFold: machines inside the cell', hi: 'राइबोसोम, स्प्लाइसोसोम और अल्फ़ाफ़ोल्ड: कोशिका के भीतर की मशीनें', to: '/library/map/anatomy/ams-05-01-biomolecular-complexes-the-machines-inside-the/' },
      { en: 'Frozen in glassy ice: how cryo-EM pictured the coronavirus spike', hi: 'काँच जैसी बर्फ़ में जमे अणु: क्रायो-ईएम ने कोरोना स्पाइक कैसे देखा', to: '/library/map/anatomy/ams-05-02-cryo-electron-microscopy-photographing-frozen/' },
      { en: 'Why the heart beats at day 22 but lungs finish last: how organs are built', hi: 'दिल 22वें दिन धड़कता है पर फेफड़े सबसे बाद में तैयार: अंग कैसे बनते हैं', to: '/library/map/anatomy/ams-04-03-organogenesis-how-organs-are-built/' },
      { en: 'Frogs, Dolly and four genes: how a cell decides what to become, and turns back', hi: 'मेंढक, डॉली और चार जीन: कोशिका क्या बनेगी, और कैसे लौटती है', to: '/library/map/anatomy/ams-04-04-tissue-differentiation-how-a-cell-decides-what/' },
      { en: 'Flies with legs on their heads and one-eyed lambs: how embryos find head and tail', hi: 'सिर पर टाँगों वाली मक्खियाँ और एक आँख वाले मेमने: भ्रूण सिर और पूँछ कैसे पहचानता है', to: '/library/map/anatomy/ams-04-01-body-axes-and-pattern-formation-head-tail-back/' },
    ],
  },
  {
    en: 'Biology, from plants to animals', hi: 'जीव विज्ञान, पौधों से जंतुओं तक',
    lines: [
      { en: "Gharials, olive ridleys and the purple frog: India's reptiles and amphibians", hi: 'घड़ियाल, ऑलिव रिडले और बैंगनी मेंढक: भारत के सरीसृप और उभयचर', to: '/library/map/biology/bio-14-03-herpetology-reptiles-and-amphibians/' },
      { en: 'Bee dances, dholes and paper wasps: why animals do what they do', hi: 'मधुमक्खी का नृत्य, ढोल और काग़ज़ी ततैये: जंतु जैसा करते हैं वैसा क्यों करते हैं', to: '/library/map/biology/bio-14-01-animal-behaviour-why-animals-do-what-they-do/' },
      { en: "Hortus Malabaricus to 20,000 flowering plants: naming India's green world", hi: 'हॉर्टस मलाबारिकस से 20,000 फूलदार पौधों तक: भारत की हरी दुनिया का नामकरण', to: '/library/map/biology/bio-13-05-plant-taxonomy-naming-and-sorting-the-green/' },
      { en: 'Chhui-mui, pitcher plants and neem-coated urea: how a plant stays alive', hi: 'छुईमुई, घटपर्णी और नीम-लेपित यूरिया: पौधा जीवित कैसे रहता है', to: '/library/map/biology/bio-13-04-plant-physiology-how-a-plant-stays-alive/' },
      { en: "Neelakurinji, mautam and Darwin's seedlings: how plants grow and bloom", hi: 'नीलकुरिंजी, मौतम और डार्विन के अंकुर: पौधे कैसे बढ़ते और खिलते हैं', to: '/library/map/biology/bio-13-03-plant-development-from-seed-to-flower/' },
    ],
  },
  {
    en: 'Maths and statistics, from chance to choices', hi: 'गणित और सांख्यिकी, संयोग से निर्णय तक',
    lines: [
      { en: '23 people, a shared birthday and the Monty Hall puzzle: probability', hi: '23 लोग, एक जैसा जन्मदिन और मॉन्टी हॉल पहेली: प्रायिकता', to: '/library/map/mathematics/fms-08-05-probability-theory-the-mathematics-of-chance/' },
      { en: 'Why India celebrates Mahalanobis: patterns in many measurements', hi: 'भारत महालनोबिस को क्यों याद करता है: बहुत-से मापों में पैटर्न', to: '/library/map/mathematics/fms-08-04-multivariate-analysis-finding-patterns-among/' },
      { en: 'A positive test, but only a 9% chance of disease? Bayes explains', hi: 'टेस्ट पॉज़िटिव, फिर भी बीमारी की संभावना केवल 9%? बेज़ समझाते हैं', to: '/library/map/mathematics/fms-08-01-bayesian-statistics-updating-beliefs-with/' },
      { en: 'Ice cream and drownings: how statistics tells cause from coincidence', hi: 'आइसक्रीम और डूबना: सांख्यिकी कारण और संयोग में फ़र्क़ कैसे करती है', to: '/library/map/mathematics/fms-08-02-causal-inference-telling-cause-from-coincidence/' },
      { en: 'Why a counter busy 90% of the time makes a huge line: queueing theory', hi: '90% व्यस्त काउंटर पर लंबी कतार क्यों: कतार सिद्धांत', to: '/library/map/mathematics/fms-07-04-queueing-theory-the-mathematics-of-waiting/' },
    ],
  },
  {
    en: 'Chemistry, from atoms to plastics', hi: 'रसायन, परमाणुओं से प्लास्टिक तक',
    lines: [
      { en: 'Bags, buckets and bulletproof vests: how polymer chains decide', hi: 'थैली, बाल्टी और बुलेटप्रूफ़ जैकेट: बहुलक शृंखलाएँ कैसे तय करती हैं', to: '/library/map/chemistry/che-08-02-polymer-structure-and-properties-why-plastics/' },
      { en: "How a German lab dye ended India's indigo farms, and Champaran", hi: 'कैसे एक जर्मन प्रयोगशाला के रंग ने भारत की नील खेती ख़त्म की, और चंपारण', to: '/library/map/chemistry/che-06-01-aromaticity-and-aromatic-compounds-the-puzzle-of/' },
      { en: 'Why food cooks slowly in Leh, and how a pressure cooker wins', hi: 'लेह में खाना देर से क्यों पकता है, और प्रेशर कुकर कैसे जीतता है', to: '/library/map/chemistry/che-07-07-thermodynamics-and-chemical-equilibrium-which/' },
      { en: 'How alum clears muddy water: the chemistry of surfaces', hi: 'फिटकरी मटमैला पानी कैसे साफ़ करती है: सतहों का रसायन', to: '/library/map/chemistry/che-07-06-surface-chemistry-where-substances-meet/' },
      { en: 'From a frog\'s twitching leg to your phone battery: electrochemistry', hi: 'मेंढक की फड़कती टाँग से आपके फ़ोन की बैटरी तक: विद्युत-रसायन', to: '/library/map/chemistry/che-07-02-electrochemistry-where-chemistry-meets/' },
    ],
  },
  {
    en: 'The whole tree, planted', hi: 'पूरा पेड़ लग गया',
    lines: [
      { en: 'All of human knowledge on one tree: 46 disciplines, 3,126 topics', hi: 'इंसान का सारा ज्ञान एक पेड़ पर: 46 विषय, 3,126 टॉपिक', to: '/library/map/' },
      { en: 'Twelve encyclopedic shelves just opened in the Library', hi: 'लाइब्रेरी में बारह नई विश्वकोश अलमारियाँ खुलीं', to: '/library/#shelves' },
      { en: 'From Accounting to Veterinary science: find your branch', hi: 'हिसाब-किताब से पशु चिकित्सा तक: अपनी शाखा ढूँढिए', to: '/library/#disciplines' },
      { en: 'Astronomy: follow the Universe from its first second, in 12 steps', hi: 'खगोल: ब्रह्मांड को उसके पहले पल से, 12 कदमों में', to: '/library/the-universe/' },
      { en: 'Where AI, climate and consciousness meet across subjects', hi: 'जहाँ AI, जलवायु और चेतना कई विषयों में मिलते हैं', to: '/library/map/#links' },
    ],
  },
];

/** The slides with every line's real web address */
export const getFresh = () =>
  FRESH.map((s) => ({
    ...s,
    lines: s.lines.map((l) => {
      if (typeof l.to === 'string') return { ...l, href: l.to };
      const [slug, n] = l.to;
      const leaf = TOPICS.find((t) => t.slug === slug)?.leaves[n];
      if (!leaf) throw new Error(`fresh.ts: no question ${n} on the shelf "${slug}"`);
      return { ...l, href: leaf.url };
    }),
  }));
