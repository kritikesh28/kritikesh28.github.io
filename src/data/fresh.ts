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
    en: 'Fresh on the tree: Veterinary done, Food next', hi: 'पेड़ पर ताज़ा: पशु चिकित्सा पूरी, अब भोजन',
    lines: [
      { en: "Flavour chemistry: Ikeda's umami, the chilli receptor behind a Nobel Prize and the molecule that makes basmati smell", hi: 'फ़्लेवर रसायन: इकेदा का उमामी, नोबेल दिलाने वाला मिर्च रिसेप्टर और बासमती की ख़ुशबू वाला अणु', to: '/library/map/food-and-cooking/fnc-02-01-flavour-chemistry-the-molecules-behind-taste-and/' },
      { en: "Food additives: what INS numbers mean, India's permitted colours, metanil yellow and the aspartame verdict", hi: 'खाद्य योजक: INS नंबरों का मतलब, भारत के अनुमत रंग, मेटानिल येलो और एस्पार्टेम पर फ़ैसला', to: '/library/map/food-and-cooking/fnc-02-02-food-additives-and-ingredients-what-is-added-to/' },
      { en: 'Food culture: a 14,400-year-old bread, pepper from Muziris, chillies via Goa and the thali', hi: 'खाद्य संस्कृति: 14,400 साल पुरानी रोटी, मुज़िरिस की काली मिर्च, गोवा से आई मिर्च और थाली', to: '/library/map/food-and-cooking/fnc-01-03-food-culture-and-culinary-history-how-humans/' },
      { en: "Menu design: a Kandinsky salad, sweeter mousse on white plates and India's veg and calorie labels", hi: 'मेन्यू डिज़ाइन: कैंडिंस्की सलाद, सफ़ेद प्लेट पर ज़्यादा मीठा मूस और भारत के वेज व कैलोरी लेबल', to: '/library/map/food-and-cooking/fnc-01-04-sensory-presentation-and-menu-design-how-food/' },
      { en: "Baking and pastry: why bread rises, Alfred Bird's baking powder and the 729 layers of puff pastry", hi: 'बेकिंग और पेस्ट्री: ब्रेड क्यों फूलती है, अल्फ़्रेड बर्ड का बेकिंग पाउडर और पफ़ पेस्ट्री की 729 परतें', to: '/library/map/food-and-cooking/fnc-01-01-baking-and-pastry-the-science-of-flour-heat-and/' },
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
