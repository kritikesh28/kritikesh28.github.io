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
    en: 'Fresh on the tree: Chemistry done, Maths growing', hi: 'पेड़ पर ताज़ा: रसायन पूरा, गणित बढ़ रहा',
    lines: [
      { en: 'Seven bridges, four colours: how graph theory maps our connections', hi: 'सात पुल, चार रंग: ग्राफ़ सिद्धांत हमारे जुड़ावों का नक्शा कैसे बनाता है', to: '/library/map/mathematics/fms-04-05-graph-theory-the-mathematics-of-connections/' },
      { en: 'Kidney swaps and delivery routes: choosing the best among billions', hi: 'किडनी की अदला-बदली और डिलीवरी के रास्ते: अरबों में से सबसे अच्छा चुनना', to: '/library/map/mathematics/fms-04-04-discrete-optimisation-the-best-choice-among/' },
      { en: 'IIT Kanpur, 2002: three researchers who cracked a prime puzzle', hi: 'आईआईटी कानपुर, 2002: अभाज्य संख्याओं की पहेली सुलझाने वाले तीन शोधकर्ता', to: '/library/map/mathematics/fms-04-03-cryptography-foundations-the-mathematics-of/' },
      { en: 'Why your Aadhaar number ends in a check digit, and how codes fix errors', hi: 'आपका आधार नंबर एक जाँच-अंक पर क्यों ख़त्म होता है, और कोड ग़लतियाँ कैसे सुधारते हैं', to: '/library/map/mathematics/fms-04-01-coding-theory-sending-messages-that-survive/' },
      { en: 'Why a rounding error of 0.34 seconds let a missile through in 1991', hi: '1991 में 0.34 सेकंड की पूर्णांकन त्रुटि ने एक मिसाइल को कैसे निकल जाने दिया', to: '/library/map/mathematics/fms-03-06-numerical-analysis-getting-reliable-answers-from/' },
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
  {
    en: 'One thread, four crafts', hi: 'एक धागा, चार कलाएँ',
    lines: [
      { en: "Why can't a machine crochet the way it knits?", hi: 'मशीन क्रोशिया वैसे क्यों नहीं कर पाती जैसे बुनाई करती है?', to: ['crochet', 1] },
      { en: 'Is knitting a kind of computer code?', hi: 'क्या बुनाई भी एक तरह का कंप्यूटर कोड है?', to: ['knitting', 4] },
      { en: 'How is chikankari, the shadow-work of Lucknow, made?', hi: 'लखनऊ की चिकनकारी कैसे बनती है?', to: ['embroidery', 2] },
      { en: 'Why was the sewing machine called a freedom machine?', hi: 'सिलाई मशीन को आज़ादी की मशीन क्यों कहा गया?', to: ['sewing', 3] },
      { en: 'Why does every phulkari tell a family story?', hi: 'हर फुलकारी एक परिवार की कहानी क्यों कहती है?', to: ['embroidery', 3] },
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
