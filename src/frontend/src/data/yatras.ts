export interface Yatra {
  id: number;
  name: string;
  slug: string;
  state: "uttarakhand" | "himachal";
  description: string;
  significance: string;
  bestTime: string;
  howToReach: string;
  accommodation: string;
  price: number;
  image: string;
  images: string[];
  isActive: boolean;
  duration: number;
  distance: number;
  startPoint: string;
}

export const YATRAS: Yatra[] = [
  {
    id: 1,
    name: "Char Dham Yatra",
    slug: "char-dham-yatra",
    state: "uttarakhand",
    duration: 12,
    distance: 900,
    price: 25000,
    startPoint: "Haridwar",
    image:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=1200&q=80",
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    ],
    bestTime: "May-Jun, Sep-Oct",
    isActive: true,
    accommodation:
      "Dharamshalas, GMVN guest houses, private hotels at each dham",
    howToReach:
      "Fly to Dehradun (Jolly Grant Airport) or take train to Haridwar/Rishikesh, then road transport",
    significance:
      "The four holiest shrines of Hinduism — Yamunotri, Gangotri, Kedarnath, and Badrinath — form the Char Dham. Completing this circuit is believed to cleanse all sins and grant moksha. This sacred pilgrimage is undertaken by millions of devotees annually.",
    description:
      "Char Dham Yatra encompasses the four most sacred pilgrimage sites in Uttarakhand: Yamunotri (source of the Yamuna River), Gangotri (source of the Ganga River), Kedarnath (one of the 12 Jyotirlingas), and Badrinath (one of the 108 Divya Desams). The pilgrimage season opens in April/May after Akshaya Tritiya and closes on Diwali. Each shrine is set in breathtaking Himalayan surroundings, making this both a spiritual and natural wonder.",
  },
  {
    id: 2,
    name: "Panch Kedar Yatra",
    slug: "panch-kedar-yatra",
    state: "uttarakhand",
    duration: 15,
    distance: 450,
    price: 32000,
    startPoint: "Rishikesh",
    image:
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=1200&q=80",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
    ],
    bestTime: "May-Jun, Sep-Nov",
    isActive: true,
    accommodation:
      "Forest rest houses, local dharamshalas, camping near shrines",
    howToReach:
      "Base is Rishikesh/Haridwar. Individual shrines accessed from Ukhimath, Gopeshwar, Joshimath, and Helang by road and trek",
    significance:
      "According to legend, when the Pandavas sought Lord Shiva's blessings after the Kurukshetra war, Shiva eluded them in the form of a bull. Different parts of the bull appeared at five locations — Kedarnath (hump), Tungnath (arms), Rudranath (face), Madhyamaheshwar (navel), and Kalpeshwar (hair).",
    description:
      "Panch Kedar refers to five sacred Shiva temples in the Garhwal Himalayas of Uttarakhand. The five temples are Kedarnath (3,583m), Tungnath (3,680m — world's highest Shiva temple), Rudranath (2,286m — face of Shiva), Madhyamaheshwar (3,497m — navel of Shiva), and Kalpeshwar (2,200m — hair of Shiva). Each temple has unique trekking trails and stunning natural surroundings.",
  },
  {
    id: 3,
    name: "Panch Badri Yatra",
    slug: "panch-badri-yatra",
    state: "uttarakhand",
    duration: 8,
    distance: 300,
    price: 18000,
    startPoint: "Haridwar",
    image:
      "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    ],
    bestTime: "May-Jun, Sep-Oct",
    isActive: true,
    accommodation:
      "GMVN guest houses, hotels in Joshimath, dharamshalas at shrines",
    howToReach:
      "Base is Haridwar/Rishikesh, then by road to Joshimath. Individual shrines accessible by road and short treks",
    significance:
      "The five forms of Lord Vishnu in Badrikashram: Badrinath (main shrine), Yogdhyan Badri (meditating form), Bhavishya Badri (future manifestation), Vridha Badri (ancient form), and Adi Badri (original form). Together they represent the complete manifestation of Lord Vishnu.",
    description:
      "Panch Badri comprises five sacred Vishnu temples in the Chamoli district of Uttarakhand. Badrinath (3,133m) is the most prominent, while Yogdhyan Badri in Pandukeshwar, Bhavishya Badri in Subain, Vridha Badri in Animath, and Adi Badri in Karnaprayag complete the circuit. The yatra offers beautiful Himalayan landscapes along with deep spiritual experiences.",
  },
  {
    id: 4,
    name: "Hemkund Sahib Yatra",
    slug: "hemkund-sahib-yatra",
    state: "uttarakhand",
    duration: 5,
    distance: 19,
    price: 8500,
    startPoint: "Govindghat",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
    ],
    bestTime: "Jul-Sep",
    isActive: true,
    accommodation:
      "Gurudwara langar (free), guesthouses at Govindghat and Ghangaria",
    howToReach:
      "Govindghat is 22km from Joshimath on the Rishikesh-Badrinath highway. Trek from Govindghat to Ghangaria, then to Hemkund",
    significance:
      "Hemkund Sahib is one of the holiest Sikh shrines in India. According to the Dasam Granth, Guru Gobind Singh meditated beside this high-altitude lake in a previous life. The pristine lake at 4,329m surrounded by seven snow-capped peaks creates an otherworldly spiritual ambiance.",
    description:
      "Hemkund Sahib Gurudwara stands at 4,329m beside a beautiful glacial lake in the Chamoli district of Uttarakhand. This is one of the highest Gurudwaras in the world. The 19km trek from Govindghat passes through the enchanting Bhyundar Valley (Valley of Flowers region). The climb from Ghangaria to Hemkund is steep but deeply rewarding for pilgrims of the Sikh faith and nature lovers alike.",
  },
  {
    id: 5,
    name: "Adi Kailash & Om Parvat Yatra",
    slug: "adi-kailash-om-parvat",
    state: "uttarakhand",
    duration: 10,
    distance: 75,
    price: 22000,
    startPoint: "Dharchula",
    image:
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1200&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1200&q=80",
      "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=1200&q=80",
    ],
    bestTime: "May-Jun, Sep-Oct",
    isActive: true,
    accommodation: "KMVN guest houses along the route, camping",
    howToReach:
      "Fly to Pithoragarh or Pantnagar, then road to Dharchula. Inner Line Permit required",
    significance:
      "Adi Kailash (6,191m) is considered the Indian Kailash — a replica of Mount Kailash in Tibet. Om Parvat nearby displays a natural formation of snow in the shape of 'Om'. The region is of immense religious significance for Hindus who cannot complete the Tibet Kailash Mansarovar Yatra.",
    description:
      "Adi Kailash and Om Parvat Yatra takes pilgrims deep into the Kumaon Himalayas near the Nepal border. Starting from Dharchula, the route passes through stunning valleys to reach Jolingkong lake (4,572m) at the base of Adi Kailash. Om Parvat (5,325m) shows the sacred Om symbol formed naturally in snow on its face — one of the most mystical sights in the Himalayas.",
  },
  {
    id: 6,
    name: "Kartik Swami Temple Trek",
    slug: "kartik-swami-temple",
    state: "uttarakhand",
    duration: 2,
    distance: 3,
    price: 4500,
    startPoint: "Kanakchauri",
    image:
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=1200&q=80",
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
    ],
    bestTime: "Mar-Jun, Sep-Dec",
    isActive: true,
    accommodation: "Dharamshalas near temple, homestays in Kanakchauri",
    howToReach:
      "Drive to Kanakchauri via Rudraprayag. The trailhead is near Kanakchauri village",
    significance:
      "Kartik Swami temple is dedicated to Kartikeya (Murugan), the elder son of Lord Shiva. This temple atop a rocky pinnacle at 3,048m offers one of the most spectacular 360° views of the Himalayas including Kedarnath, Chaukhamba, Trishul, Nanda Devi, and Panchachuli.",
    description:
      "The Kartik Swami Temple trek is a short but exhilarating climb to one of Uttarakhand's most uniquely located temples. Perched atop a rocky summit at 3,048m near Rudraprayag, the temple offers extraordinary panoramic views of over 12 Himalayan peaks. The 3km trail from Kanakchauri is steep but well-maintained. The temple is especially beautiful during sunrise when the Himalayan peaks glow golden.",
  },
  {
    id: 7,
    name: "Triyuginarayan Temple Yatra",
    slug: "triyuginarayan-temple",
    state: "uttarakhand",
    duration: 3,
    distance: 5,
    price: 5500,
    startPoint: "Sonprayag",
    image:
      "https://images.unsplash.com/photo-1556296240-b6b6e89c0f9f?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1556296240-b6b6e89c0f9f?w=1200&q=80",
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&q=80",
      "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=1200&q=80",
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&q=80",
    ],
    bestTime: "May-Nov",
    isActive: true,
    accommodation:
      "Dharamshalas, homestays in village, GMVN guesthouse in Sonprayag",
    howToReach:
      "Sonprayag is 5km from Gaurikund on the Kedarnath route. Triyuginarayan is 12km from Sonprayag",
    significance:
      "Triyuginarayan is believed to be the wedding venue of Lord Shiva and Goddess Parvati. Lord Vishnu is said to have given away Parvati in marriage here. An eternal fire (akhand dhuni) has been burning in the temple since the divine wedding, symbolizing the eternal bond of marriage.",
    description:
      "Triyuginarayan village near Kedarnath is believed to be the divine wedding venue of Lord Shiva and Goddess Parvati. The main Triyuginarayan Temple houses an eternal fire that has been burning since the cosmic wedding ceremony. The temple is dedicated to Lord Vishnu who performed the sacred rituals. Couples visit this temple for wedding blessings.",
  },
  // Himachal Yatras
  {
    id: 8,
    name: "Mani Mahesh Yatra",
    slug: "mani-mahesh-yatra",
    state: "himachal",
    duration: 7,
    distance: 35,
    price: 12000,
    startPoint: "Bharmour",
    image:
      "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=1200&q=80",
      "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=1200&q=80",
      "https://images.unsplash.com/photo-1524673450801-b5aa9b621b76?w=1200&q=80",
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200&q=80",
    ],
    bestTime: "Aug-Sep (Janmashtami period)",
    isActive: true,
    accommodation: "Tents, dharamshalas at Hadsar, basic camps along the route",
    howToReach:
      "Fly to Pathankot or Gaggal (Kangra) airport, then road to Bharmour (65km from Chamba)",
    significance:
      "Mani Mahesh Lake (4,080m) lies at the foot of Mt. Mani Mahesh (5,554m), considered the throne of Lord Shiva. The lake is believed to have been created by Shiva, and bathing in it during the yatra period cleanses sins. Hundreds of thousands of pilgrims visit annually during the Mani Mahesh Yatra festival.",
    description:
      "Mani Mahesh Yatra is one of Himachal Pradesh's most important pilgrimages, leading to the sacred Mani Mahesh Lake at 4,080m. The 13km trek from Hadsar (near Bharmour) climbs through beautiful forests and meadows. The lake sits at the foot of Mt. Mani Mahesh (5,554m) — locally called 'Kailash of Chamba'. The pilgrimage is especially vibrant during Janmashtami and Radha Ashtami festivals.",
  },
  {
    id: 9,
    name: "Kinnaur Kailash Parikrama Yatra",
    slug: "kinnaur-kailash-yatra",
    state: "himachal",
    duration: 5,
    distance: 80,
    price: 18000,
    startPoint: "Karcham",
    image:
      "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=1200&q=80",
      "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
      "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=1200&q=80",
      "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=1200&q=80",
    ],
    bestTime: "Aug-Sep",
    isActive: true,
    accommodation: "Camping, PWD rest houses, dharamshalas in villages",
    howToReach:
      "Fly to Chandigarh, take bus/drive to Rampur Bushahr, then to Karcham (250km from Shimla)",
    significance:
      "Kinnaur Kailash (6,050m) is one of the most sacred peaks in Himachal Pradesh, revered by both Hindus and Buddhists. The circumambulation (parikrama) is believed to grant immense spiritual merit. A rock pillar on the peak's southern face is believed to change colors with the time of day, signifying the presence of divine energy.",
    description:
      "The Kinnaur Kailash Parikrama combines a high-altitude pilgrimage with serious mountain trekking. The 5-day circuit around the sacred Kinnaur Kailash peak crosses the Charang La Pass (5,015m) and traverses some of the most remote and beautiful landscapes in Himachal Pradesh. The route passes through ancient villages with unique Kinnauri culture, Buddhist monasteries, and pristine alpine environments.",
  },
  {
    id: 10,
    name: "Shrikhand Mahadev Yatra",
    slug: "shrikhand-mahadev-yatra",
    state: "himachal",
    duration: 5,
    distance: 32,
    price: 9500,
    startPoint: "Jaon",
    image:
      "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=1200&q=80",
      "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=1200&q=80",
      "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=1200&q=80",
      "https://images.unsplash.com/photo-1524673450801-b5aa9b621b76?w=1200&q=80",
    ],
    bestTime: "Jul-Aug",
    isActive: true,
    accommodation: "Tents, basic camps at Thachru and Bheem Dwar",
    howToReach:
      "Drive to Rampur Bushahr, then to Jaon village (18km from Rampur). Jaon is the trailhead",
    significance:
      "Shrikhand Mahadev is a 75-foot natural rock formation resembling a Shiva lingam at 5,155m — one of the highest Shiva shrines in the world. Reaching this sacred rock is considered equivalent to the Kailash Mansarovar Yatra by many Hindus. The yatra is incredibly challenging but spiritually transformative.",
    description:
      "Shrikhand Mahadev Yatra is one of Himachal Pradesh's most challenging pilgrimages, reaching a 75-foot natural Shiva Lingam rock formation at 5,155m in the Kullu district. The 16km trail from Jaon village is a relentless climb through forests, snow fields, and rocky terrain. Pilgrims cross the challenging Bheem Dwar (4,270m) before the final ascent to the rock lingam. The yatra sees large crowds during the annual festival in July-August.",
  },
  {
    id: 11,
    name: "Churdhar Yatra",
    slug: "churdhar-yatra",
    state: "himachal",
    duration: 3,
    distance: 28,
    price: 6500,
    startPoint: "Nohradhar",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
    images: [
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1200&q=80",
      "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=1200&q=80",
      "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=1200&q=80",
      "https://images.unsplash.com/photo-1524673450801-b5aa9b621b76?w=1200&q=80",
    ],
    bestTime: "Apr-Jun, Sep-Nov",
    isActive: true,
    accommodation: "Forest rest houses, dharamshalas near temple",
    howToReach:
      "Drive to Nohradhar via Shimla-Nahan highway (150km from Shimla)",
    significance:
      "Churdhar Peak (3,647m) is the highest peak in Sirmaur district and houses the Shirgul Maharaj temple, dedicated to a local deity who is considered a form of Lord Shiva. The deity is highly revered in the Sirmour and Shimla regions, and the annual yatra draws large numbers of devotees.",
    description:
      "Churdhar Yatra leads to the Shirgul Maharaj temple atop Churdhar Peak (3,647m) — the highest peak in the outer Himalayas. The 14km trail from Nohradhar winds through dense forests of deodar and rhododendron. The summit offers panoramic views of the Shivalik range, the plains of Haryana and Punjab, and on clear days, the peaks of Kinnaur.",
  },
];

export const UTTARAKHAND_YATRAS = YATRAS.filter(
  (y) => y.state === "uttarakhand",
);
export const HIMACHAL_YATRAS = YATRAS.filter((y) => y.state === "himachal");
