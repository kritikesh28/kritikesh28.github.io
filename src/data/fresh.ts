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
    en: 'Fresh on the tree: Maths done, Biology next', hi: 'पेड़ पर ताज़ा: गणित पूरा, अब जीवविज्ञान',
    lines: [
      { en: 'About 20 km of thread in a tennis ball: how the nucleus packs your DNA', hi: 'टेनिस गेंद में लगभग 20 किमी धागा: केंद्रक आपका DNA कैसे समेटता है', to: '/library/map/biology/bio-03-08-organelles-the-rooms-inside-the-cell/' },
      { en: 'Why soap kills viruses, and how an Indian-tested salt-sugar drink saved millions', hi: 'साबुन वायरस को क्यों मारता है, और भारत में परखे नमक-चीनी घोल ने लाखों जानें कैसे बचाईं', to: '/library/map/biology/bio-03-07-membrane-biology-the-thin-skin-that-makes-a-cell/' },
      { en: "How cholera jams a cell's switch: the story of cell signalling", hi: 'हैज़ा कोशिका का स्विच कैसे अटका देता है: कोशिका संकेतन की कहानी', to: '/library/map/biology/bio-03-04-cell-signalling-how-cells-talk-and-listen/' },
      { en: "The cell's postal service: address labels, parcels and Nobel-winning zips", hi: 'कोशिका की डाक सेवा: पते के लेबल, पार्सल और नोबेल जीतने वाली ज़िपें', to: '/library/map/biology/bio-03-06-intracellular-transport-the-cell-s-postal/' },
      { en: 'Elephants carry about 20 copies of a cancer-guarding gene: the cell cycle explained', hi: 'हाथियों में कैंसर से बचाने वाले जीन की लगभग 20 प्रतियाँ: कोशिका चक्र की कहानी', to: '/library/map/biology/bio-03-02-the-cell-cycle-and-its-checkpoints-how-a-cell/' },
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
  {
    en: 'Stories and sound', hi: 'कहानियाँ और सुर',
    lines: [
      { en: 'Did audiences really run from a train on screen?', hi: 'क्या लोग सच में पर्दे की ट्रेन से डरकर भागे थे?', to: ['movies', 1] },
      { en: 'Why did India write its books on palm leaves?', hi: 'भारत ने अपनी किताबें ताड़ के पत्तों पर क्यों लिखीं?', to: ['books', 2] },
      { en: 'Why does a raga change with the time of day?', hi: 'राग दिन के समय के साथ क्यों बदलता है?', to: ['music', 2] },
      { en: 'Why does a sitar buzz, and why do we love it?', hi: 'सितार भनभनाता क्यों है, और हमें अच्छा क्यों लगता है?', to: ['musical-instruments', 4] },
      { en: 'Why were silent films never silent?', hi: 'मूक फ़िल्में कभी मूक क्यों नहीं थीं?', to: ['movies', 4] },
    ],
  },
  {
    en: 'Living well', hi: 'अच्छा जीना',
    lines: [
      { en: 'How did the chilli reach India from America?', hi: 'मिर्च अमेरिका से भारत कैसे पहुँची?', to: ['cooking', 2] },
      { en: 'How does a seed know which way is up?', hi: 'बीज को कैसे पता चलता है कि ऊपर किधर है?', to: ['gardening', 1] },
      { en: 'How did chess travel from India to the whole world?', hi: 'शतरंज भारत से पूरी दुनिया में कैसे पहुँचा?', to: ['sports-and-games', 2] },
      { en: "Why does grandma's food taste better? Science has an answer", hi: 'दादी के हाथ का खाना ज़्यादा स्वादिष्ट क्यों लगता है?', to: ['cooking', 5] },
      { en: 'Can you grow real food on a balcony?', hi: 'क्या बालकनी में असली खाना उगाया जा सकता है?', to: ['gardening', 4] },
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
