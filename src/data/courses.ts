// "Newly added courses": the course cards in the Read deeper band at the bottom of the home page, NEWEST FIRST.
// A course is a run of full stories you can read start to finish: a whole discipline of the Library tree, or a short course.
// To add one, put it at the TOP of the list. For a tree discipline give `field` (e.g. 'CHE') and the page counts are
// filled in from src/data/tree/ automatically; `growing: true` shows "more chapters coming" until it is complete.
// Guide: docs/21-full-stories.md (part 6, "Announce on the home page").
import { treeStats } from '../tree-stories';
import { fieldSlug } from '../library-map';

type Course = { field?: string; href?: string; growing?: boolean; k: [string, string]; title: [string, string]; text: [string, string] };

export const NEW_COURSES: Course[] = [
  {
    field: 'PCS',
    growing: true,
    k: ['New course · Psychology', 'नया कोर्स · मनोविज्ञान'],
    title: ['Psychology and the mind, the full story', 'मनोविज्ञान और मन की पूरी कहानी'],
    text: ['From thirty tasks set for Paris schoolchildren in 1905 to a nine-question depression checklist: how psychologists assess people and diagnose mental disorders and how cognitive behavioural therapy changes thoughts and actions so far, more branches coming.', 'पेरिस के स्कूली बच्चों के लिए 1905 में बनाए गए तीस कार्यों से नौ सवालों वाली अवसाद जाँच सूची तक: मनोवैज्ञानिक लोगों का आकलन और मानसिक विकारों का निदान कैसे करते हैं और संज्ञानात्मक व्यवहार थेरेपी सोच और व्यवहार को कैसे बदलती है, और शाखाएँ आ रही हैं।'],
  },
  {
    field: 'ALB',
    k: ['New course · Architecture', 'नया कोर्स · वास्तुकला'],
    title: ['Architecture, landscape and the built environment, the full story', 'वास्तुकला, भूदृश्य और निर्मित पर्यावरण की पूरी कहानी'],
    text: ['From a Roman writer who asked every building for durability, convenience and beauty and an Indian temple grid of 64 squares to a six-foot Modulor man and an Indian architect who said form follows climate: how architects shape and arrange buildings, how they learn to design in studios, how buildings are made usable for everyone, how interiors are shaped and how homes and housing are designed, how critics judge buildings, how the history of architecture is written, how modern and contemporary architecture developed, how communities build in traditional ways, how buildings control sound, how their energy use is measured and cut, how heat, air and moisture cross their walls, how they bring in daylight and light their rooms, how they keep indoor air fresh, dry and healthy, what makes people feel neither too hot nor too cold indoors, how digital models help design, build and run buildings, how clients choose builders and share the risks, how building costs are estimated, controlled and kept good value and how construction projects are scheduled and kept on track and how quality, safety and site management are handled, how landscapes are designed to work with nature how gardens have been designed through history how whole regions of landscape are planned and protected how plants are chosen and arranged how squares, plazas and parks are designed for everyone how housing and neighbourhoods are planned, how land uses are decided, how whole regions are planned, how streets are designed for walking, how the form of cities is read, how building services keep buildings working, how façades are engineered, how structures carry their loads and how buildings can use lower-carbon materials: all 7 branches, 34 full stories.', 'हर इमारत से मज़बूती, सुविधा और सुंदरता माँगने वाले एक रोमन लेखक और 64 वर्गों वाले भारतीय मंदिर ग्रिड से छह फ़ुट के मॉड्यूलर मानव और यह कहने वाले भारतीय वास्तुकार तक कि रूप जलवायु का अनुसरण करता है: वास्तुकार इमारतों को कैसे आकार देते और सजाते हैं, स्टूडियो में डिज़ाइन करना कैसे सीखते हैं, इमारतों को सबके उपयोग लायक़ कैसे बनाया जाता है, भीतरी स्थान कैसे गढ़े जाते हैं और घर और आवास कैसे डिज़ाइन होते हैं, आलोचक इमारतों को कैसे परखते हैं, वास्तुकला का इतिहास कैसे लिखा जाता है, आधुनिक व समकालीन वास्तुकला कैसे विकसित हुई, समुदाय पारंपरिक ढंग से कैसे निर्माण करते हैं, इमारतें ध्वनि को कैसे नियंत्रित करती हैं, उनकी ऊर्जा खपत कैसे नापी और घटाई जाती है, गर्मी, हवा और नमी उनकी दीवारों को कैसे पार करती हैं, वे दिन की रोशनी कैसे लाती और अपने कमरों को कैसे रोशन करती हैं, भीतर की हवा को ताज़ा, सूखा और स्वास्थ्यकर कैसे रखती हैं, लोगों को भीतर न ज़्यादा गर्मी न ज़्यादा ठंड किससे महसूस होती है, डिजिटल मॉडल इमारतों को डिज़ाइन करने, बनाने और चलाने में कैसे मदद करते हैं, ग्राहक बिल्डर कैसे चुनते और जोखिम कैसे बाँटते हैं, इमारतों की लागत का अनुमान, नियंत्रण और उसका अच्छा मूल्य कैसे सुनिश्चित होता है और निर्माण परियोजनाओं की समय-सारणी कैसे बनती और उन्हें पटरी पर कैसे रखा जाता है और निर्माण में गुणवत्ता, सुरक्षा और साइट प्रबंधन कैसे सँभाले जाते हैं, भू-दृश्यों को प्रकृति के साथ काम करने के लिए कैसे डिज़ाइन किया जाता है इतिहास में बगीचे कैसे डिज़ाइन किए गए पूरे क्षेत्रों के भू-दृश्य की योजना और सुरक्षा कैसे होती है पौधे कैसे चुने और सजाए जाते हैं चौक, प्लाज़ा और पार्क सबके लिए कैसे डिज़ाइन किए जाते हैं आवास व मोहल्लों की योजना कैसे बनती है, ज़मीन के उपयोग कैसे तय होते हैं, पूरे क्षेत्रों की योजना कैसे बनती है, गलियाँ पैदल चलने के लिए कैसे डिज़ाइन होती हैं, शहरों का रूप कैसे पढ़ा जाता है, भवन सेवाएँ इमारतों को कैसे चलाती हैं, अग्रभागों की इंजीनियरिंग कैसे होती है, संरचनाएँ अपना भार कैसे उठाती हैं और इमारतें कम कार्बन वाली सामग्रियाँ कैसे अपना सकती हैं: सभी 7 शाखाएँ, 34 पूरी कहानियाँ।'],
  },
  {
    field: 'AFF',
    k: ['New course · Agriculture', 'नया कोर्स · खेती'],
    title: ['Agriculture, forestry and fisheries, the full story', 'खेती, जंगल और मछली पालन की पूरी कहानी'],
    text: ['From a Chicago grain exchange founded in 1848 and world food prices at a record high in March 2022 to an online market linking 1,656 Indian mandis and an average farm that shrank below one hectare: the whole agricultural economics branch, from how farm markets and prices work and how farmers manage their farms to food security, world food trade, who holds the land and the village institutions farmers build together, plus farm machines from the seed drill to the self-driving tractor crops grown under glass, plastic and LEDs, the power that drives farm work from bullocks to solar pumps, the canals, drips and drains that move water, the stores and cold chains that keep harvests safe and the satellites and sensors that guide every input: the whole agricultural engineering branch, plus trees grown among crops and livestock and the wild and cultivated life of farm landscapes, pest control that does the least harm, farming without synthetic chemicals and the living soil beneath it all, completing the agroecology branch, plus how crops live with climate, soil and one another, how they grow, use light and water and cope with stress, how farmers plan which crops follow which, how they farm with rain alone, how they water crops wisely and how they manage weeds, completing the agronomy branch, plus how farm animals are bred and fed, how milk is produced and kept safe, how animal welfare is protected and how poultry and ruminants are raised, completing the animal science branch, plus how fish ponds, tanks and sea cages are engineered how scientists count wild fish stocks, who gets the right to catch them, how carp and tilapia are farmed in fresh water, how salmon, mussels and seaweed are farmed in the sea and how fishing is kept sustainable, completing the fisheries branch, plus how forests live, breathe and renew themselves, how foresters count and measure trees, who owns forests and what they are worth, how degraded land becomes forest again, how foresters plant, thin and regrow forests, what wood is, what forests give us, how flowers are grown and traded, how fruit orchards are bred, grown and protected, how gardens, parks and green cities are designed, how vegetables are grown and improved, how fresh produce is kept from spoiling, how insects harm and help crops, how plant diseases are diagnosed, forecast and controlled, how nematodes attack and protect crops, how pesticides are used safely and kept working, how weeds are understood and controlled, how crop seeds and genes are saved and shared, how DNA tools speed up plant breeding, how seeds are tested and stored and how new varieties are tested and released, plus how crops are fed from the soil, how soil microbes work for them, how soil holds air and water and how salty soils are reclaimed and how land is surveyed and graded for farming: all 11 branches, 58 full stories.', '1848 में बने शिकागो के अनाज बाज़ार और मार्च 2022 में रिकॉर्ड ऊँचाई पर पहुँची विश्व खाद्य क़ीमतों से 1,656 भारतीय मंडियों को जोड़ने वाले ऑनलाइन बाज़ार और एक हेक्टेयर से छोटे हो चुके औसत खेत तक: कृषि बाज़ार और क़ीमतें कैसे काम करती हैं और किसान अपने खेत कैसे चलाते हैं से लेकर खाद्य सुरक्षा, विश्व खाद्य व्यापार, ज़मीन पर किसका हक़ है और किसानों की मिलकर बनाई ग्रामीण संस्थाओं तक पूरी कृषि अर्थशास्त्र शाखा, साथ ही बीज ड्रिल से बिना चालक के ट्रैक्टर तक कृषि मशीनें काँच, प्लास्टिक और LED के नीचे उगाई जाने वाली फ़सलें, बैलों से सौर पंपों तक खेती के काम की शक्ति, पानी पहुँचाने वाली नहरें, ड्रिप और नालियाँ, फ़सल को सुरक्षित रखने वाले भंडार और शीत शृंखलाएँ, और हर आदान को दिशा देने वाले उपग्रह और सेंसर: पूरी कृषि इंजीनियरिंग शाखा, साथ ही फ़सलों और पशुओं के बीच उगाए गए पेड़ और खेती के परिदृश्यों का जंगली और खेतिहर जीवन, कम से कम नुक़सान वाला कीट नियंत्रण, कृत्रिम रसायनों के बिना खेती और इन सबके नीचे की जीवित मिट्टी, यानी पूरी कृषि पारिस्थितिकी शाखा, साथ ही फ़सलें जलवायु, मिट्टी और एक-दूसरे के साथ कैसे रहती हैं, कैसे बढ़ती हैं, प्रकाश और पानी का उपयोग करती हैं और तनाव से निपटती हैं, किसान कैसे तय करते हैं कि कौन-सी फ़सल किसके बाद आए, केवल बारिश के भरोसे खेती कैसे होती है, फ़सलों को समझदारी से कैसे सींचा जाता है और खरपतवारों का प्रबंधन कैसे होता है, यानी पूरी शस्य विज्ञान शाखा, साथ ही खेत के पशुओं का प्रजनन और आहार कैसे होता है, दूध कैसे पैदा और सुरक्षित किया जाता है, पशु कल्याण की रक्षा कैसे होती है और मुर्गियाँ और जुगाली करने वाले पशु कैसे पाले जाते हैं, यानी पूरी पशु विज्ञान शाखा, साथ ही मछली के तालाब, टैंक और समुद्री पिंजरे कैसे बनाए जाते हैं, वैज्ञानिक जंगली मछली भंडारों का आकलन कैसे करते हैं, मछली पकड़ने का अधिकार किसे मिलता है, मीठे पानी में कार्प और तिलापिया कैसे पाली जाती हैं, समुद्र में सैल्मन, सीपी और समुद्री शैवाल की खेती कैसे होती है और मछली पकड़ना टिकाऊ कैसे रखा जाता है, यानी पूरी मत्स्य शाखा, साथ ही वन कैसे जीते, साँस लेते और ख़ुद को नया करते हैं, वनकर्मी पेड़ों को कैसे गिनते और मापते हैं, वनों का मालिक कौन है और उनकी क़ीमत क्या है, क्षरित ज़मीन फिर से वन कैसे बनती है, वनकर्मी वन कैसे लगाते, छाँटते और फिर उगाते हैं, लकड़ी क्या है, वन हमें क्या देते हैं, फूल कैसे उगाए और बेचे जाते हैं, फलों के बाग़ कैसे विकसित, उगाए और बचाए जाते हैं, बगीचे, पार्क और हरे शहर कैसे रचे जाते हैं, सब्ज़ियाँ कैसे उगाई और सुधारी जाती हैं, ताज़ी उपज को ख़राब होने से कैसे बचाया जाता है, कीट फ़सलों को कैसे नुक़सान और मदद पहुँचाते हैं, पौधों के रोग कैसे पहचाने, पूर्वानुमानित और नियंत्रित किए जाते हैं, सूत्रकृमि फ़सलों पर कैसे हमला करते और उनकी रक्षा करते हैं, कीटनाशकों का सुरक्षित और लंबे समय तक असरदार उपयोग कैसे होता है, खरपतवारों को कैसे समझा और नियंत्रित किया जाता है, फ़सलों के बीज और जीन कैसे बचाए और बाँटे जाते हैं, डीएनए उपकरण पादप प्रजनन को कैसे तेज़ करते हैं, बीजों को कैसे परखा और भंडारित किया जाता है और नई किस्मों का परीक्षण और विमोचन कैसे होता है, साथ ही मिट्टी से फ़सलों का पोषण कैसे होता है, मिट्टी के सूक्ष्मजीव उनके लिए कैसे काम करते हैं, मिट्टी हवा और पानी को कैसे थामती है, लवणीय मिट्टी को कैसे सुधारा जाता है और खेती के लिए ज़मीन का सर्वेक्षण और वर्गीकरण कैसे होता है: सभी 11 शाखाएँ, 58 पूरी कहानियाँ।'],
  },
  {
    field: 'ESS',
    k: ['New course · Environment', 'नया कोर्स · पर्यावरण'],
    title: ['Environmental and sustainability sciences, the full story', 'पर्यावरण और सततता विज्ञान की पूरी कहानी'],
    text: ['From wolves back in Yellowstone to a 2004 rezoning of the Great Barrier Reef and 3,682 tigers counted by camera traps: the whole biodiversity and conservation branch, from planning reserves and corridors and restoring damaged ecosystems to running national parks and saving vultures and cheetahs, plus climate science from the greenhouse effect and the monsoon to heat action plans, cyclone shelters, the routes to net zero, the computer models that project our climate and the ice cores that reveal past climates, plus how pollutants travel through air, water and soil, how they harm wildlife, how we keep watch on the environment and how risks are judged, and environmental justice from Warren County to Niyamgiri, the laws and markets that protect nature, the accounts that put it on the national balance sheet and how whole societies change course, plus impact assessment before projects are built, management systems that keep firms improving and life-cycle footprints from cradle to grave, pollution stopped at the source and the pipe, the air we breathe, rivers, lakes and wetlands, the oceans, forests and soils on land, an economy that keeps materials in use, the flows that track them, doing more with less and turning waste back into resources: all seven branches.', 'येलोस्टोन में लौटे भेड़ियों से ग्रेट बैरियर रीफ़ के 2004 के नए क्षेत्रांकन और कैमरा ट्रैप से गिने गए 3,682 बाघों तक: अभयारण्यों और गलियारों की योजना और क्षतिग्रस्त पारितंत्रों की बहाली से राष्ट्रीय उद्यानों के प्रबंधन और गिद्धों व चीतों को बचाने तक पूरी जैव विविधता और संरक्षण शाखा, साथ में ग्रीनहाउस प्रभाव और मानसून से ताप कार्य योजनाओं, चक्रवात आश्रयों, नेट ज़ीरो के रास्तों, जलवायु मॉडलों और अतीत की जलवायु बताने वाले हिम-क्रोड तक पूरा जलवायु विज्ञान, तथा हवा, पानी और मिट्टी में प्रदूषकों की यात्रा, वन्यजीवों पर उनका असर, पर्यावरण की निगरानी और जोखिम का आकलन, और वॉरेन काउंटी से नियमगिरि तक पर्यावरणीय न्याय, प्रकृति की रक्षा करने वाले क़ानून और बाज़ार, उसे राष्ट्रीय बहीखाते में लाने वाले लेखे और पूरे समाज की दिशा बदलने की कहानी, साथ ही परियोजनाओं से पहले पर्यावरण प्रभाव आकलन, कंपनियों को लगातार सुधारने वाली प्रबंधन प्रणालियाँ और पालने से क़ब्र तक जीवन-चक्र पदचिह्न, स्रोत और पाइप पर रोका गया प्रदूषण, हमारी साँस की हवा, नदियाँ, झीलें और आर्द्रभूमियाँ, महासागर, ज़मीन के जंगल और मिट्टी, सामग्री को उपयोग में रखने वाली अर्थव्यवस्था, उन पर नज़र रखने वाले प्रवाह, कम में अधिक करना और कचरे को फिर संसाधन बनाना: सभी सात शाखाएँ।'],
  },
  {
    field: 'GGP',
    k: ['New course · Geography', 'नया कोर्स · भूगोल'],
    title: ['Geography, geospatial science and planning, the full story', 'भूगोल, भू-स्थानिक विज्ञान और नियोजन की पूरी कहानी'],
    text: ['From the London Tube map to cholera in Soho and a virus tracker viewed billions of times: cartography from map design, projections and thematic maps to telling stories with maps, and geodesy from coordinates and datums to satellite navigation and surveying, and GIS from data quality to spatial statistics, plus human geography from culture to cities and villages, and physical geography from biogeography to landforms and soils, and the whole of regional science and planning, from transport and regional development to gravity models and master plans, plus remote sensing from land-cover maps, lidar and radar to photogrammetry, image processing and spectral indices: all seven branches.', 'लंदन के ट्यूब नक्शे से सोहो के हैजे और अरबों बार देखे गए वायरस ट्रैकर तक: नक्शों के डिज़ाइन, प्रक्षेपों और विषयगत नक्शों से नक्शों से कहानी कहने तक मानचित्रकला, और निर्देशांकों और डेटम से उपग्रह नौवहन और सर्वेक्षण तक भूगणित, और आँकड़ों की गुणवत्ता से स्थानिक सांख्यिकी तक GIS, साथ में संस्कृति से शहरों और गाँवों तक मानव भूगोल, और जैव भूगोल से स्थलरूपों और मिट्टी तक भौतिक भूगोल, और परिवहन और प्रादेशिक विकास से गुरुत्व मॉडलों और मास्टर प्लानों तक पूरा प्रादेशिक विज्ञान और नियोजन, साथ में भूमि आवरण नक्शों, लाइडार और रडार से फ़ोटोग्रामेट्री, छवि संसाधन और वर्णक्रमीय सूचकांकों तक सुदूर संवेदन: सभी सात शाखाएँ।'],
  },
  {
    field: 'ESG',
    k: ['New course · Earth', 'नया कोर्स · धरती'],
    title: ['Earth sciences and geology, the full story', 'पृथ्वी विज्ञान और भूविज्ञान की पूरी कहानी'],
    text: ['From rain that dissolves limestone to a red river in Spain and arsenic in the wells of Bengal: the whole geochemistry branch, from the chemistry of natural water and how life moves carbon and nitrogen to isotope clocks and the molecules of life in oil, plus the whole geophysics branch, from gravity, magnetism and plate tectonics to earthquakes and the hot heart of the planet, the whole of geology from ore deposits and deep time to crystals, lava floods and folded mountains, and now landscapes carved by waves, rivers and glaciers, slopes that slide, limestone dissolved into caves and mountains raised by moving plates, plus how rain on a catchment becomes a river, the hidden water of aquifers, how rivers and canals flow, the rocks that guide groundwater and the snow and ice that feed the rivers, the whole of oceanography from ocean life and chemistry to tides and rising seas, the whole of paleontology from trilobites, tiny forams and ancient forests to dinosaur nests and walking whales, and soil science from its chemistry, names and maps to how rock becomes soil and how soil holds water and erodes: all eight branches.', 'चूना पत्थर घोलती बारिश से स्पेन की लाल नदी और बंगाल के कुओं में आर्सेनिक तक: अब तक प्राकृतिक पानी के रसायन और जीवन द्वारा कार्बन-नाइट्रोजन चक्र से समस्थानिक घड़ियों और तेल में जीवन के अणुओं तक पूरा भू-रसायन, साथ में गुरुत्व, चुंबकत्व और प्लेट विवर्तनिकी से भूकंपों और ग्रह के तप्त हृदय तक पूरी भूभौतिकी, अयस्क भंडारों और गहन काल से क्रिस्टलों, लावा प्रवाहों और मुड़े पहाड़ों तक पूरा भूविज्ञान, और अब लहरों, नदियों और हिमनदों से गढ़े भूदृश्य, खिसकती ढलानें, गुफाओं में घुला चूना पत्थर और गतिशील प्लेटों से उठे पहाड़, साथ ही जलग्रहण पर गिरी बारिश कैसे नदी बनती है, जलभृतों का छिपा पानी, नदियाँ व नहरें कैसे बहती हैं, भूजल को राह देती चट्टानें और नदियों को पोषित करते हिम व बर्फ़, महासागरों के जीवन और रसायन से ज्वार और बढ़ते समुद्र तक पूरा समुद्र विज्ञान, ट्राइलोबाइटों, सूक्ष्म फ़ोरामों और प्राचीन वनों से डायनासोर के घोंसलों और चलने वाली व्हेलों तक पूरा जीवाश्म विज्ञान, और मिट्टियों के रसायन, नामों और मानचित्रों से चट्टान के मिट्टी बनने और मिट्टी के पानी थामने और कटने तक पूरा मृदा विज्ञान: सभी आठ शाखाएँ।'],
  },
  {
    field: 'SEM',
    k: ['New course · Sport', 'नया कोर्स · खेल'],
    title: ['Sport, exercise and movement, the full story', 'खेल, व्यायाम और गति की पूरी कहानी'],
    text: ['From a galloping horse caught on camera in 1878 to a footballer landing from a jump and a sprinter tearing a hamstring: biomechanics from gait and injuries to the physics of jumps, javelins, shoes and swing bowling, plus exercise physiology from the heart at work and the energy systems that fuel a sprint to fatigue, recovery and training, and motor control from skill learning and motor development to how eyes guide a catch, physical education from how PE is taught to physical literacy, the whole of sport management and sociology from economics to culture, and sports medicine from injury prevention and rehabilitation to sports nutrition: all six branches.', '1878 में कैमरे में क़ैद दौड़ते घोड़े से छलाँग के बाद उतरते फ़ुटबॉलर और हैमस्ट्रिंग फाड़ते धावक तक: चाल और चोटों से छलाँग, भाले, जूतों और स्विंग गेंदबाज़ी की भौतिकी तक बायोमैकेनिक्स, साथ में काम करते दिल और दौड़ को ईंधन देने वाले ऊर्जा तंत्रों से थकान, बहाली और प्रशिक्षण तक व्यायाम शरीर-क्रिया विज्ञान, और कौशल सीखने और गतिक विकास से कैच को दिशा देती आँखों तक गति नियंत्रण, PE कैसे पढ़ाई जाए से फ़िज़िकल लिटरेसी तक शारीरिक शिक्षा, अर्थशास्त्र से संस्कृति तक पूरा खेल प्रबंधन और समाजशास्त्र, और चोट से बचाव और पुनर्वास से खेल पोषण तक खेल चिकित्सा: सभी छह शाखाएँ।'],
  },
  {
    field: 'FNC',
    k: ['New course · Food', 'नया कोर्स · भोजन'],
    title: ['Food, nutrition and cooking, the full story', 'भोजन, पोषण और रसोई की पूरी कहानी'],
    text: ['From a loaf rising under a cloth to a pressure cooker whistle and a langar that feeds a hundred thousand people a day: culinary arts, food chemistry, food engineering, food safety, human nutrition and sensory science: all six branches.', 'कपड़े के नीचे फूलती ब्रेड से प्रेशर कुकर की सीटी और रोज़ लाखों लोगों को खिलाने वाले लंगर तक: पाक कला, खाद्य रसायन, खाद्य इंजीनियरिंग, खाद्य सुरक्षा, मानव पोषण और संवेदी विज्ञान: सभी छह शाखाएँ।'],
  },
  {
    field: 'VAH',
    k: ['New course · Veterinary', 'नया कोर्स · पशु चिकित्सा'],
    title: ['Veterinary and animal health, the full story', 'पशु चिकित्सा और पशु स्वास्थ्य की पूरी कहानी'],
    text: ['From a camel that walks for days without water to a cow that swallowed a nail and a dog that smells a hidden packet: animal anatomy and physiology, behaviour and welfare, clinical care, diagnostics, herd health and public health: all six branches.', 'दिनों तक बिना पानी चलने वाले ऊँट से कील निगलने वाली गाय और छिपा पैकेट सूँघने वाले कुत्ते तक: पशु शरीर-रचना और शरीर-क्रिया, व्यवहार व कल्याण, क्लिनिकल देखभाल, जाँच व निदान, झुंड स्वास्थ्य और जन स्वास्थ्य: सभी छह शाखाएँ।'],
  },
  {
    field: 'HSM',
    k: ['New course · Health', 'नया कोर्स · स्वास्थ्य'],
    title: ['Health and medicine, the full story', 'स्वास्थ्य और चिकित्सा की पूरी कहानी'],
    text: ['From hearing tests and therapy to the heart, teeth, the lab, whole populations and the systems that run care: allied health, clinical medicine, dentistry, diagnostics, public health, health systems, medical foundations, nursing, reproductive health, child health, mental health, surgery and transplants: all twelve branches.', 'सुनने की जाँच और थेरेपी से दिल, दाँतों, प्रयोगशाला, पूरी आबादी और देखभाल चलाने वाली प्रणालियों तक: सहायक स्वास्थ्य, नैदानिक चिकित्सा, दंत चिकित्सा, निदान, जन स्वास्थ्य, स्वास्थ्य प्रणालियाँ, चिकित्सा की नींव, नर्सिंग, प्रजनन स्वास्थ्य, बाल स्वास्थ्य, मानसिक स्वास्थ्य, सर्जरी और प्रत्यारोपण: सभी बारह शाखाएँ।'],
  },
  {
    field: 'AMS',
    k: ['New course · Anatomy', 'नया कोर्स · शरीर-रचना'],
    title: ['Anatomy and structure, the full story', 'शरीर-रचना और संरचना की पूरी कहानी'],
    text: ['From a bat\'s wing and a whale\'s flipper to tissues, organs and the shapes of proteins: all 5 branches, 25 full stories.', 'चमगादड़ के पंख और व्हेल के फ़्लिपर से ऊतकों, अंगों और प्रोटीन के आकार तक: सभी 5 शाखाएँ, 25 पूरी कहानियाँ।'],
  },
  {
    field: 'BIO',
    k: ['New course · Biology', 'नया कोर्स · जीव विज्ञान'],
    title: ['Biology, the full story', 'जीव विज्ञान की पूरी कहानी'],
    text: ['From the energy in every cell to genes, ecosystems, tigers and birds: biochemistry, bioinformatics, cell biology, development, ecology, evolution, genetics, immunology, microbiology, molecular biology, neuroscience, physiology, plant biology and zoology: all 14 branches, 83 full stories.', 'हर कोशिका की ऊर्जा से जीन, पारितंत्र, बाघों और पक्षियों तक: जैव-रसायन, जैव-सूचना विज्ञान, कोशिका जीव विज्ञान, परिवर्धन, पारिस्थितिकी, विकास, आनुवंशिकी, प्रतिरक्षा विज्ञान, सूक्ष्मजीव विज्ञान, आण्विक जीव विज्ञान, तंत्रिका विज्ञान, शरीरक्रिया विज्ञान, पादप जीव विज्ञान और प्राणि विज्ञान: सभी 14 शाखाएँ, 83 पूरी कहानियाँ।'],
  },
  {
    field: 'FMS',
    k: ['New course · Mathematics', 'नया कोर्स · गणित'],
    title: ['Mathematics and statistics, the full story', 'गणित और सांख्यिकी की पूरी कहानी'],
    text: ['From Babylonian tablets to Ramanujan and the maths inside AI: algebra, analysis, applied and discrete maths, geometry, logic, operations research and statistics.', 'बेबीलोन की पट्टियों से रामानुजन और AI के भीतर के गणित तक: बीजगणित, विश्लेषण, अनुप्रयुक्त और विविक्त गणित, ज्यामिति, तर्कशास्त्र, ऑपरेशंस रिसर्च और सांख्यिकी।'],
  },
  {
    field: 'CHE',
    k: ['New course · Chemistry', 'नया कोर्स · रसायन'],
    title: ['Chemistry, the full story', 'रसायन की पूरी कहानी'],
    text: ['From a drop of ink to splitting the atom: analysis, life, green, inorganic, organic, physical, polymer and nuclear chemistry.', 'स्याही की एक बूँद से परमाणु विखंडन तक: विश्लेषण, जीवन, हरित, अकार्बनिक, कार्बनिक, भौतिक, बहुलक और नाभिकीय रसायन।'],
  },
  {
    field: 'PPS',
    k: ['New course · Physics', 'नया कोर्स · भौतिकी'],
    title: ['Physics, the full story', 'भौतिकी की पूरी कहानी'],
    text: ['Sound, atoms, motion, light, quanta, relativity and heat, from the first ideas to 2025.', 'ध्वनि, परमाणु, गति, प्रकाश, क्वांटा, आपेक्षिकता और ऊष्मा, पहले विचारों से 2025 तक।'],
  },
  {
    field: 'ASC',
    k: ['Course · Astronomy & Cosmos', 'कोर्स · खगोल और ब्रह्मांड'],
    title: ['Astronomy and the cosmos, the full story', 'खगोल और ब्रह्मांड की पूरी कहानी'],
    text: ['Stars, planets, galaxies and the instruments that see them, with India\'s missions along the way.', 'तारे, ग्रह, आकाशगंगाएँ और उन्हें देखने वाले उपकरण, रास्ते में भारत के मिशनों के साथ।'],
  },
  {
    href: '/library/the-universe/',
    k: ['Short course · Astronomy', 'छोटा कोर्स · खगोल विज्ञान'],
    title: ['The Universe: from the first second to you', 'ब्रह्मांड: पहले पल से आप तक'],
    text: ['Twelve short steps, from the Big Bang to the atoms in your body.', 'बिग बैंग से आपके शरीर के परमाणुओं तक, बारह छोटे कदम।'],
  },
];

/** The cards for one language, with links and live counts */
export const getCourses = (lang: string) => {
  const i = lang === 'hi' ? 1 : 0;
  return NEW_COURSES.map((c) => {
    const st = c.field ? treeStats(c.field) : undefined;
    const count = st
      ? i ? `${st.stories} टॉपिक · ${st.pages} पन्ने${c.growing ? ' · और अध्याय आ रहे हैं' : ''}` : `${st.stories} topics · ${st.pages} pages${c.growing ? ' · more chapters coming' : ''}`
      : undefined;
    return { href: c.field ? `/library/map/${fieldSlug(c.field)}/` : c.href!, k: c.k[i], title: c.title[i], text: c.text[i], count };
  });
};
