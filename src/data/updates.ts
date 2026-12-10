// "Update log": everything added to the site since it began, NEWEST FIRST, shown on the home page in a small
// scroller (src/components/UpdateLog.astro, five lines at a time). Kritikesh, 5 Dec 2026: "anyone who comes should
// see how much has been updated". To add one: put a new line at the TOP with the date, English, Hindi and a link.
// Keep each line short (one breath) and true; one line per real change a visitor can see, not per pull request.

export type Update = { d: string; en: string; hi: string; to: string };

export const UPDATES: Update[] = [
  { d: '2026-12-10', en: 'Ask Sparoows now runs on Cloudflare\'s own AI, so it is always ready', hi: 'Ask Sparoows अब Cloudflare के अपने AI पर चलता है, इसलिए हमेशा तैयार रहता है', to: '/ask/' },
  { d: '2026-12-10', en: 'Ask Sparoows now answers only from this site\'s own pages, with links', hi: 'Ask Sparoows अब सिर्फ़ इसी साइट के अपने पन्नों से जवाब देता है, लिंक के साथ', to: '/ask/' },
  { d: '2026-12-10', en: 'Ask Sparoows now answers with AI, from this site and from the web', hi: 'Ask Sparoows अब AI से जवाब देता है, इस साइट से भी और इंटरनेट से भी', to: '/ask/' },
  { d: '2026-12-05', en: 'Every course as a flip flashcard: 17 courses in one sideways row', hi: 'हर कोर्स एक पलटने वाला फ़्लैशकार्ड: एक कतार में 17 कोर्स', to: '/#read' },
  { d: '2026-12-05', en: 'The Library tree is now a living banyan in a forest, sparrows and all', hi: 'लाइब्रेरी का पेड़ अब जंगल में एक जीता-जागता बरगद, गौरैयों के साथ', to: '/#explore' },
  { d: '2026-12-05', en: 'Chemistry course begins: analytical chemistry and the chemistry of life', hi: 'रसायन का कोर्स शुरू: विश्लेषणात्मक रसायन और जीवन का रसायन', to: '/library/map/chemistry/' },
  { d: '2026-12-05', en: 'Physics, the full story: all 50 topics, 150 pages', hi: 'भौतिकी की पूरी कहानी: सभी 50 टॉपिक, 150 पन्ने', to: '/library/map/physics/' },
  { d: '2026-12-05', en: 'Astronomy and the cosmos: 30 full stories, in English and Hindi', hi: 'खगोल और ब्रह्मांड: 30 पूरी कहानियाँ, अंग्रेज़ी और हिंदी में', to: '/library/map/' },
  { d: '2026-12-05', en: 'Mere Man Ki Baat: pick how your mind feels, get the talk for it', hi: 'Mere Man Ki Baat: मन कैसा है, चुनिए, और उसी पर बात पढ़िए', to: '/#mere-man-ki-baat' },
  { d: '2026-12-05', en: 'A new home page: one idea per screen, cards and fine lines', hi: 'नया होम पेज: हर स्क्रीन पर एक बात, कार्ड और पतली रेखाएँ', to: '/' },
  { d: '2026-12-05', en: 'Wider pages everywhere, with about an inch on each side', hi: 'हर पन्ना अब चौड़ा, दोनों ओर बस एक इंच जगह', to: '/about/' },
  { d: '2026-12-05', en: 'Ask Sparoows, the AI helper: type, speak or send a photo', hi: 'Ask Sparoows, AI सहायक: लिखिए, बोलिए या फ़ोटो भेजिए', to: '/ask/' },
  { d: '2026-12-05', en: 'Full stories of Indian cinema, twelve chapters, in Hindi too', hi: 'भारतीय सिनेमा की पूरी कहानियाँ, बारह अध्याय, हिंदी में भी', to: '/library/movies/' },
  { d: '2026-11-27', en: 'My website as a software project: a case study with real bugs', hi: 'मेरी वेबसाइट एक सॉफ़्टवेयर प्रोजेक्ट की तरह: असली बग्स के साथ केस स्टडी', to: '/portfolio/curious-sparoows-website/' },
  { d: '2026-11-23', en: 'My resume, one page, ready to download', hi: 'मेरा एक पन्ने का रिज़्यूमे, डाउनलोड के लिए तैयार', to: '/about/' },
  { d: '2026-11-23', en: 'Background flute music, with a hint so you notice it', hi: 'पीछे बाँसुरी का संगीत, और संकेत ताकि आप उसे सुन सकें', to: '/' },
  { d: '2026-11-20', en: 'Background notes for every UGC-NET Geography past question', hi: 'UGC-NET भूगोल के हर पिछले सवाल के लिए पृष्ठभूमि नोट्स', to: '/exam-prep/' },
  { d: '2026-11-19', en: 'Mere Man Ki Baat: 29 honest talks with aspirants', hi: 'Mere Man Ki Baat: अभ्यर्थियों से 29 सच्ची बातें', to: '/aspirants/' },
  { d: '2026-11-19', en: 'Credits and sources: every book and exam body, thanked by name', hi: 'आभार और स्रोत: हर किताब और परीक्षा संस्था का नाम लेकर धन्यवाद', to: '/credits/' },
  { d: '2026-11-19', en: 'Why this format? Flip cards, quizzes and short pages, explained', hi: 'यह ढंग क्यों? फ़्लिप कार्ड, क्विज़ और छोटे पन्नों की वजह', to: '/aspirants/why-this-format/' },
  { d: '2026-11-18', en: 'Past-question quizzes: 6,854 questions with clean options', hi: 'पिछले सवालों की क्विज़: 6,854 सवाल, साफ़ विकल्पों के साथ', to: '/exam-prep/' },
  { d: '2026-11-17', en: 'First ML project: predictive maintenance, with a live demo', hi: 'पहला ML प्रोजेक्ट: प्रेडिक्टिव मेंटेनेंस, लाइव डेमो के साथ', to: '/portfolio/predictive-maintenance-mlops/' },
  { d: '2026-11-17', en: 'Research paper on water poverty in Banswara, as questions and answers', hi: 'बाँसवाड़ा में पानी की गरीबी पर रिसर्च पेपर, सवाल-जवाब में', to: '/portfolio/' },
  { d: '2026-11-15', en: 'My story: 24 questions, from the naughtiest boy in class to applied AI', hi: 'मेरी कहानी: 24 सवाल, क्लास के सबसे शरारती लड़के से अप्लाइड AI तक', to: '/about/my-story/' },
  { d: '2026-11-14', en: 'One Library: the tree of all knowledge, shelves and a curious-question card', hi: 'एक लाइब्रेरी: सारे ज्ञान का पेड़, अलमारियाँ और जिज्ञासु सवालों का कार्ड', to: '/library/' },
  { d: '2026-11-14', en: 'All the government exams of India, in one list', hi: 'भारत की सारी सरकारी परीक्षाएँ, एक सूची में', to: '/exam-prep/all-exams/' },
  { d: '2026-11-13', en: 'Twelve encyclopedic shelves: movies, books, music, cooking and more', hi: 'बारह विश्वकोश अलमारियाँ: फ़िल्में, किताबें, संगीत, खाना और बहुत कुछ', to: '/library/#shelves' },
  { d: '2026-11-03', en: 'Exam Mentor: what to study first, counted from past papers', hi: 'परीक्षा मार्गदर्शक: पहले क्या पढ़ें, पिछले पेपरों से गिनकर', to: '/exam-prep/exam-guide/' },
  { d: '2026-11-02', en: 'Exam Prep in Hindi: every page and 1,829 topics', hi: 'परीक्षा तैयारी हिंदी में: हर पन्ना और 1,829 टॉपिक', to: '/exam-prep/' },
  { d: '2026-11-02', en: 'The whole site in Hindi too, with a one-tap language switch', hi: 'पूरी साइट हिंदी में भी, एक टैप में भाषा बदलिए', to: '/' },
  { d: '2026-11-02', en: 'The motto on the poster: two sparrows, open sky', hi: 'पोस्टर पर हमारा मंत्र: दो गौरैयाँ, खुला आसमान', to: '/' },
  { d: '2026-11-01', en: 'Exam Prep opens: the Curriculum Index of RPSC and RSSB topics', hi: 'परीक्षा तैयारी खुली: RPSC और RSSB टॉपिक का पाठ्यक्रम सूचकांक', to: '/exam-prep/curriculum-index/' },
  { d: '2026-10-25', en: 'The two-sparrows seal and a night-sky footer', hi: 'दो गौरैयों वाली मुहर और रात के आसमान जैसा फ़ुटर', to: '/' },
  { d: '2026-10-24', en: 'The home poster: two sparrows flying the infinity for ever', hi: 'होम पोस्टर: दो गौरैयाँ हमेशा अनंत (∞) में उड़ती हुई', to: '/' },
  { d: '2026-10-24', en: 'Contact form, so you can write to me from any page', hi: 'संपर्क फ़ॉर्म, ताकि आप किसी भी पन्ने से मुझे लिख सकें', to: '/contact/' },
  { d: '2026-10-23', en: 'Curious Sparoows goes live: the first version of the site', hi: 'Curious Sparoows लाइव: साइट का पहला रूप', to: '/' },
];
