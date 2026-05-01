import { Link, useParams } from "@tanstack/react-router";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Clock,
  FileText,
  HeartHandshake,
  MapPin,
  Mountain,
  Phone,
  Star,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { YATRAS } from "../data/yatras";

const YATRA_HIGHLIGHTS: Record<string, string[]> = {
  "char-dham-yatra": [
    "Visit all four dhams — Yamunotri, Gangotri, Kedarnath & Badrinath",
    "Believed to cleanse all sins and grant moksha to devout pilgrims",
    "Traverse three major Himalayan river valleys: Yamuna, Bhagirathi & Alaknanda",
    "Helicopter options available for Kedarnath to avoid steep climb",
    "Expert guides accompany throughout for a seamless pilgrimage",
  ],
  "panch-kedar-yatra": [
    "Visit all 5 Shiva temples: Kedarnath, Tungnath, Rudranath, Madhyamaheshwar & Kalpeshwar",
    "Tungnath at 3,680m is the world's highest Shiva temple",
    "Each temple holds unique mythological significance from the Mahabharata",
    "Trail passes through Bugyals with breathtaking Himalayan panoramas",
    "Full circuit is one of India's most auspicious Shiva pilgrimages",
  ],
  "mani-mahesh-yatra": [
    "Sacred lake at 4,080m — considered the throne of Lord Shiva",
    "Pilgrimage timed with Janmashtami and Radha Ashtami festivals",
    "Holy dip in Mani Mahesh Lake believed to wash away sins",
    "Stunning views of Mt. Mani Mahesh (5,554m) reflected in the lake",
    "Route through Bharmour, the ancient capital of the Chamba kingdom",
  ],
};

const DEFAULT_HIGHLIGHTS = [
  "Sacred pilgrimage revered for thousands of years",
  "Expert guides and support staff throughout the journey",
  "Comfortable accommodation at key halting points",
  "Flexible helicopter options available for senior pilgrims",
  "All rituals and pooja guidance provided",
];

const YATRA_SIGNIFICANCE: Record<string, string> = {
  "char-dham-yatra":
    "The Char Dham Yatra encompasses four of the holiest shrines in the Garhwal Himalayas. Ancient scriptures state that every devout Hindu should undertake this journey at least once to attain spiritual liberation. The four dhams — Yamunotri, Gangotri, Kedarnath, and Badrinath — are dedicated to different manifestations of the divine. Yamunotri is the source of the sacred Yamuna river; Gangotri, the origin of the Ganga; Kedarnath, one of the twelve Jyotirlingas of Shiva; and Badrinath, one of the 108 Divya Desams of Vishnu. The circuit is traditionally completed west to east, and millions of pilgrims undertake this journey every year during the May to October season.",
  "panch-kedar-yatra":
    "According to the Mahabharata, after the Kurukshetra war, the Pandavas sought Lord Shiva's blessings to atone for their deeds. Shiva transformed into a bull and disappeared underground — different parts resurfacing at five locations, each forming a temple. The hump emerged at Kedarnath, the arms at Tungnath, the face at Rudranath, the navel at Madhyamaheshwar, and the hair at Kalpeshwar. Visiting all five Panch Kedar shrines completes the most auspicious Shiva pilgrimage circuit in the Himalayas.",
};

const DEFAULT_SIGNIFICANCE =
  "This sacred yatra has been a site of pilgrimage for thousands of years, drawing devotees seeking divine blessings, spiritual renewal, and liberation. The journey through pristine Himalayan landscapes is itself considered a form of tapasya that purifies the mind, body, and soul. Ancient texts describe these shrines as abodes where the divine is most accessible, making the pilgrimage one of the most transformative experiences in the Indian religious tradition.";

interface ShrineInfo {
  name: string;
  altitude: string;
  significance: string;
  darshan?: string;
  image: string;
}

const SHRINE_CARDS: Record<string, ShrineInfo[]> = {
  "char-dham-yatra": [
    {
      name: "Yamunotri Temple",
      altitude: "3,293m",
      significance:
        "Source of the Yamuna river, dedicated to Goddess Yamuna. First dham of the Char Dham circuit.",
      darshan: "6:00 AM - 2:00 PM, 3:00 PM - 8:00 PM",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
    },
    {
      name: "Gangotri Temple",
      altitude: "3,048m",
      significance:
        "Source of the holy Ganga river, dedicated to Goddess Ganga. Second dham.",
      darshan: "6:15 AM - 2:00 PM, 3:00 PM - 9:30 PM",
      image:
        "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=600&q=80",
    },
    {
      name: "Kedarnath Jyotirlinga",
      altitude: "3,583m",
      significance:
        "One of 12 Jyotirlingas, Shiva's sacred abode at the base of Kedarnath peak. Third dham.",
      darshan: "4:00 AM - 3:00 PM, 5:00 PM - 9:00 PM",
      image:
        "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=600&q=80",
    },
    {
      name: "Badrinath Divya Desam",
      altitude: "3,133m",
      significance:
        "One of 108 Divya Desams of Vishnu. Situated between Nar and Narayan mountain ranges. Fourth dham.",
      darshan: "4:30 AM - 1:00 PM, 3:00 PM - 9:00 PM",
      image:
        "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    },
  ],
  "panch-kedar-yatra": [
    {
      name: "Kedarnath",
      altitude: "3,583m",
      significance:
        "The hump of the divine bull; most prominent of the Panch Kedar shrines.",
      darshan: "4:00 AM - 9:00 PM (in season)",
      image:
        "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=600&q=80",
    },
    {
      name: "Tungnath",
      altitude: "3,680m",
      significance: "Arms of Lord Shiva; the world's highest Shiva temple.",
      darshan: "Sunrise to sunset",
      image:
        "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
    },
    {
      name: "Rudranath",
      altitude: "2,286m",
      significance:
        "The face of Lord Shiva; located amidst rhododendron forests.",
      darshan: "Sunrise to sunset",
      image:
        "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=600&q=80",
    },
    {
      name: "Madhyamaheshwar",
      altitude: "3,497m",
      significance: "The navel of Lord Shiva; a peaceful high-altitude shrine.",
      darshan: "Sunrise to sunset",
      image:
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
    },
  ],
};

const DEFAULT_SHRINES: ShrineInfo[] = [
  {
    name: "Main Temple",
    altitude: "High altitude",
    significance:
      "Principal place of worship; the spiritual heart of the pilgrimage.",
    darshan: "Sunrise to sunset",
    image:
      "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=600&q=80",
  },
  {
    name: "Sacred Water Source",
    altitude: "Nearby",
    significance:
      "Holy lake or river where ritual ablutions are performed before darshan.",
    image:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=600&q=80",
  },
];

interface DayPlan {
  day: number;
  title: string;
  altitude?: string;
  distance?: string;
  description: string;
  stay: string;
  meals: string;
}

const YATRA_ITINERARY: Record<string, DayPlan[]> = {
  "char-dham-yatra": [
    {
      day: 1,
      title: "Arrive Haridwar — Barkot",
      altitude: "1,220m",
      distance: "250 km",
      description:
        "Arrive at Haridwar/Rishikesh. Transfer to Barkot via the scenic Yamuna valley. Evening aarti at local temple.",
      stay: "Hotel in Barkot",
      meals: "Dinner",
    },
    {
      day: 2,
      title: "Barkot — Yamunotri — Barkot",
      altitude: "3,293m",
      distance: "36 km trek",
      description:
        "Drive to Janki Chatti, then trek 6km to Yamunotri. Bathe in Surya Kund hot spring. Darshan at Yamunotri temple. Trek back and return to Barkot.",
      stay: "Hotel in Barkot",
      meals: "Breakfast, Dinner",
    },
    {
      day: 3,
      title: "Barkot — Uttarkashi",
      altitude: "1,158m",
      distance: "100 km",
      description:
        "Scenic drive to Uttarkashi. Visit Vishwanath temple in the evening.",
      stay: "Hotel in Uttarkashi",
      meals: "Breakfast, Dinner",
    },
    {
      day: 4,
      title: "Uttarkashi — Gangotri — Uttarkashi",
      altitude: "3,048m",
      distance: "100 km",
      description:
        "Drive to Gangotri via Harsil valley. Darshan at Gangotri temple, dip in holy Bhagirathi river. Return to Uttarkashi.",
      stay: "Hotel in Uttarkashi",
      meals: "Breakfast, Dinner",
    },
    {
      day: 5,
      title: "Uttarkashi — Guptkashi",
      altitude: "1,319m",
      distance: "240 km",
      description:
        "Long scenic drive through Dhanolti and Devprayag. Evening rest at Guptkashi.",
      stay: "Hotel in Guptkashi",
      meals: "Breakfast, Dinner",
    },
    {
      day: 6,
      title: "Guptkashi — Kedarnath",
      altitude: "3,583m",
      distance: "20 km trek",
      description:
        "Drive to Gaurikund, then 16km trek or helicopter to Kedarnath. Afternoon darshan at Kedarnath Jyotirlinga. Attend evening aarti.",
      stay: "GMVN at Kedarnath",
      meals: "Breakfast, Dinner",
    },
    {
      day: 7,
      title: "Kedarnath — Guptkashi",
      altitude: "1,319m",
      distance: "16 km descent",
      description:
        "Morning darshan. Trek down to Gaurikund and drive back to Guptkashi.",
      stay: "Hotel in Guptkashi",
      meals: "Breakfast, Dinner",
    },
    {
      day: 8,
      title: "Guptkashi — Badrinath",
      altitude: "3,133m",
      distance: "220 km",
      description:
        "Drive via Chamoli and Joshimath to Badrinath. Afternoon darshan. Evening aarti at Badrinath temple.",
      stay: "Hotel in Badrinath",
      meals: "Breakfast, Dinner",
    },
    {
      day: 9,
      title: "Badrinath — Extended Darshan",
      altitude: "3,133m",
      distance: "—",
      description:
        "Full day for Badrinath darshan. Visit Mana village — last Indian village before Tibet. Visit Vasudhara falls.",
      stay: "Hotel in Badrinath",
      meals: "Breakfast, Dinner",
    },
    {
      day: 10,
      title: "Badrinath — Rishikesh",
      altitude: "356m",
      distance: "300 km",
      description:
        "Drive back to Rishikesh via Devprayag. Evening Ganga aarti at Triveni Ghat.",
      stay: "Hotel in Rishikesh",
      meals: "Breakfast",
    },
    {
      day: 11,
      title: "Rishikesh — Haridwar — Departure",
      altitude: "—",
      distance: "25 km",
      description:
        "Morning visit to Haridwar. Har Ki Pauri Ganga aarti. Transfer to railway station or airport for onward journey.",
      stay: "—",
      meals: "Breakfast",
    },
  ],
};

interface AccomInfo {
  halt: string;
  stay: string;
  facilities: string;
  cost: string;
}

const ACCOMMODATIONS: Record<string, AccomInfo[]> = {
  "char-dham-yatra": [
    {
      halt: "Barkot",
      stay: "GMVN Tourist Guesthouse / Budget Hotels",
      facilities: "Basic rooms, hot water (limited), meals available",
      cost: "Rs 1,000-2,500/night",
    },
    {
      halt: "Uttarkashi",
      stay: "Hotel Ganges / private hotels",
      facilities: "Clean rooms, attached bath, restaurants nearby",
      cost: "Rs 1,200-3,000/night",
    },
    {
      halt: "Guptkashi",
      stay: "GMVN Guesthouse / private lodges",
      facilities: "Basic to moderate, hot water, vegetarian meals",
      cost: "Rs 900-2,000/night",
    },
    {
      halt: "Kedarnath",
      stay: "GMVN bhavan / temple trust dharamshala",
      facilities: "Dormitory or private rooms, meals available (limited)",
      cost: "Rs 500-1,800/night",
    },
    {
      halt: "Badrinath",
      stay: "Hotel Snow Flakes / GMVN / dharamshalas",
      facilities: "Moderate comfort, attached bath, restaurants, ATM nearby",
      cost: "Rs 1,200-3,500/night",
    },
  ],
};

const DEFAULT_ITINERARY: DayPlan[] = [
  {
    day: 1,
    title: "Arrival & Acclimatization",
    altitude: "Base town",
    description:
      "Arrive at the base town. Rest, acclimatization, briefing by guide, and distribution of equipment.",
    stay: "Hotel/guesthouse",
    meals: "Dinner",
  },
  {
    day: 2,
    title: "Commence Trek to Trail Head",
    altitude: "Varies",
    description:
      "Early morning start. Drive or walk to the main trail head. Begin the pilgrimage with prayers at the base temple.",
    stay: "Dharamshala / camp",
    meals: "Breakfast, Dinner",
  },
  {
    day: 3,
    title: "Main Shrine Darshan",
    altitude: "Varies",
    description:
      "Reach the main shrine after gradual ascent. Ritual bath in sacred water. Darshan and aarti at the temple.",
    stay: "Temple trust accommodation",
    meals: "Breakfast, Dinner",
  },
  {
    day: 4,
    title: "Return Journey",
    altitude: "Base town",
    description:
      "Morning prayers and final darshan. Descend to base town. Debrief and departure preparations.",
    stay: "Hotel/guesthouse",
    meals: "Breakfast",
  },
];

const REVIEWS = [
  {
    name: "Suresh Patel",
    city: "Ahmedabad",
    rating: 5,
    yatra: "Char Dham Yatra",
    text: "An absolutely divine experience. EternaWings team was incredibly supportive throughout from Haridwar to Badrinath. Every detail was taken care of. I felt truly blessed.",
  },
  {
    name: "Anita Sharma",
    city: "Pune",
    rating: 5,
    yatra: "Panch Kedar Yatra",
    text: "The guides were knowledgeable about every temple's significance. Tungnath at sunrise was something I will never forget. Well-organized from start to finish.",
  },
  {
    name: "Ramesh Kumar",
    city: "Chennai",
    rating: 4,
    yatra: "Mani Mahesh Yatra",
    text: "The lake at Mani Mahesh is surreal — a truly sacred place. Trek was challenging but the company kept spirits high. Would definitely recommend for devotees.",
  },
];

type TabKey =
  | "overview"
  | "itinerary"
  | "significance"
  | "registration"
  | "photos"
  | "reviews"
  | "faqs";

const TABS: { key: TabKey; label: string }[] = [
  { key: "overview", label: "Overview" },
  { key: "itinerary", label: "Itinerary" },
  { key: "significance", label: "Significance" },
  { key: "registration", label: "Registration" },
  { key: "photos", label: "Photos" },
  { key: "reviews", label: "Reviews" },
  { key: "faqs", label: "FAQs" },
];

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: Record<string, FaqItem[]> = {
  "char-dham-yatra": [
    {
      q: "When is the best time to do Char Dham Yatra?",
      a: "The pilgrimage season runs from late April/May (Akshaya Tritiya) to October/November (Diwali). Peak months are May-June and September-October.",
    },
    {
      q: "Is there an age limit?",
      a: "There is no official age limit, but the journey involves significant physical exertion, especially the Kedarnath trek. Senior pilgrims (60+) are advised to opt for helicopter services.",
    },
    {
      q: "What documents are needed for registration?",
      a: "Aadhaar card, passport-size photograph, and a recent medical fitness certificate. Online registration via the Devasthanam Board portal is mandatory for Kedarnath.",
    },
    {
      q: "Can we use helicopters for any of the dhams?",
      a: "Helicopter services are available for Kedarnath (from Phata/Sitapur/Guptkashi) and Badrinath routes. Bookings open in early March.",
    },
    {
      q: "What is the altitude of Kedarnath?",
      a: "Kedarnath is at 3,583m (11,755 ft). Pilgrims with heart conditions or altitude sickness history should consult a doctor before the yatra.",
    },
  ],
};

const DEFAULT_FAQS: FaqItem[] = [
  {
    q: "Do I need prior trekking experience?",
    a: "No prior trekking experience is required for most yatras. A reasonable level of physical fitness is sufficient. Guides support you throughout the journey.",
  },
  {
    q: "What is included in the package price?",
    a: "The package includes accommodation, all meals as specified, transport from the base town, guide charges, and permits. Air or train tickets are not included.",
  },
  {
    q: "Can senior citizens and children participate?",
    a: "Yes, with certain age restrictions depending on altitude and difficulty. Helicopter options are available for senior pilgrims.",
  },
  {
    q: "What type of clothing should I carry?",
    a: "Warm layered clothing, waterproof jacket, trekking shoes, woollen socks, thermal innerwear, and a good-quality rain poncho are essential.",
  },
  {
    q: "Is accommodation available at the shrine?",
    a: "Basic dharamshalas and GMVN/HPTDC guesthouses are available along the route. EternaWings pre-books accommodation for all participants.",
  },
];

const DOCS = [
  "Aadhaar Card (original + copy)",
  "Passport-size photograph (2 copies)",
  "Medical fitness certificate",
  "Booking confirmation from EternaWings",
  "Emergency contact details",
  "Health insurance certificate (recommended)",
];

const HELI_ROWS: [string, string, string][] = [
  ["Duration", "10-14 days", "1-2 days"],
  ["Difficulty", "High - steep trek", "Low - no walking"],
  ["Cost (approx.)", "Rs 18,999+", "Rs 45,000+"],
  ["Experience", "Full pilgrimage", "Quick darshan"],
  ["Suitability", "Fit adults (18-55)", "Senior / disabled pilgrims"],
  ["Availability", "Throughout season", "Slot booking required"],
  ["Spiritual merit", "Full immersion", "Convenient darshan"],
];

const TRUST_ITEMS = [
  "EMI available via Razorpay",
  "100% Secure Payment",
  "Free Cancellation up to 7 days",
];

export default function YatraDetailPage() {
  const { slug } = useParams({ from: "/layout/yatras/$slug" });
  const yatra = YATRAS.find((y) => y.slug === slug);
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [heroImg, setHeroImg] = useState(0);
  const [openDay, setOpenDay] = useState<number | null>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  if (!yatra) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1
            className="text-2xl font-bold mb-4"
            style={{ color: "var(--ew-text)" }}
          >
            Yatra not found
          </h1>
          <Link to="/yatras" className="btn-primary">
            Browse Yatras
          </Link>
        </div>
      </div>
    );
  }

  const allImages = yatra.images?.length
    ? yatra.images
    : [yatra.image, yatra.image, yatra.image, yatra.image];
  const highlights = YATRA_HIGHLIGHTS[yatra.slug] ?? DEFAULT_HIGHLIGHTS;
  const significance = YATRA_SIGNIFICANCE[yatra.slug] ?? DEFAULT_SIGNIFICANCE;
  const shrines = SHRINE_CARDS[yatra.slug] ?? DEFAULT_SHRINES;
  const itinerary = YATRA_ITINERARY[yatra.slug] ?? DEFAULT_ITINERARY;
  const accommodations = ACCOMMODATIONS[yatra.slug] ?? [];
  const faqs = FAQS[yatra.slug] ?? DEFAULT_FAQS;
  const relatedYatras = YATRAS.filter(
    (y) => y.slug !== yatra.slug && y.state === yatra.state,
  ).slice(0, 3);

  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Breadcrumb */}
      <div
        className="border-b"
        style={{
          backgroundColor: "var(--ew-gray-lt)",
          borderColor: "var(--ew-gray-mid)",
        }}
      >
        <div className="container mx-auto px-4 py-2.5 flex items-center gap-1.5 text-sm flex-wrap">
          <Link
            to="/"
            className="hover:underline"
            style={{ color: "var(--ew-gray-dark)" }}
          >
            Home
          </Link>
          <ChevronRight size={13} style={{ color: "var(--ew-gray-dark)" }} />
          <Link
            to="/yatras"
            className="hover:underline"
            style={{ color: "var(--ew-gray-dark)" }}
          >
            Yatras
          </Link>
          <ChevronRight size={13} style={{ color: "var(--ew-gray-dark)" }} />
          <span className="capitalize" style={{ color: "var(--ew-gray-dark)" }}>
            {yatra.state}
          </span>
          <ChevronRight size={13} style={{ color: "var(--ew-gray-dark)" }} />
          <span className="font-semibold" style={{ color: "var(--ew-red)" }}>
            {yatra.name}
          </span>
        </div>
      </div>

      {/* Hero Slider */}
      <div className="relative h-[52vh] overflow-hidden bg-black">
        <AnimatePresence mode="wait">
          <motion.img
            key={heroImg}
            src={allImages[heroImg]}
            alt={yatra.name}
            className="absolute inset-0 w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0 container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white text-shadow mb-1">
            {yatra.name}
          </h1>
          <div className="flex items-center gap-3 flex-wrap text-sm text-white/80">
            <span className="flex items-center gap-1">
              <Clock size={14} /> {yatra.duration} Days
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={14} /> Starts: {yatra.startPoint}
            </span>
            <span className="flex items-center gap-1">
              <Mountain size={14} /> {yatra.distance} km
            </span>
          </div>
        </div>
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {allImages.map((img, i) => (
            <button
              key={`hero-thumb-${i + 1}`}
              type="button"
              onClick={() => setHeroImg(i)}
              className={`w-12 h-8 rounded overflow-hidden border-2 transition-all ${heroImg === i ? "opacity-100 scale-105" : "opacity-60 hover:opacity-80"}`}
              style={{ borderColor: heroImg === i ? "var(--ew-red)" : "white" }}
              data-ocid={`yatra_detail.hero_thumb.${i + 1}`}
              aria-label={`Go to slide ${i + 1}`}
            >
              <img
                src={img}
                alt={`${yatra.name} — slide ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Main 8:4 Layout */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT: tabs */}
          <div className="lg:col-span-8">
            <div
              className="flex overflow-x-auto mb-7 border-b"
              style={{ borderColor: "var(--ew-gray-mid)" }}
            >
              {TABS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className="shrink-0 px-4 py-3 text-sm font-semibold -mb-px border-b-2 transition-colors"
                  style={
                    activeTab === t.key
                      ? { color: "var(--ew-red)", borderColor: "var(--ew-red)" }
                      : {
                          color: "var(--ew-gray-dark)",
                          borderColor: "transparent",
                        }
                  }
                  data-ocid={`yatra_detail.tab.${t.key}`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {/* OVERVIEW */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { label: "Duration", value: `${yatra.duration} Days` },
                    { label: "Distance", value: `${yatra.distance} km` },
                    { label: "Start Point", value: yatra.startPoint },
                    { label: "Best Time", value: yatra.bestTime },
                    {
                      label: "Mode",
                      value: yatra.distance > 50 ? "Trek / Drive" : "Trek",
                    },
                  ].map((s) => (
                    <div
                      key={s.label}
                      className="rounded-lg p-3 text-center"
                      style={{ backgroundColor: "var(--ew-gray-lt)" }}
                    >
                      <div
                        className="text-xs mb-0.5"
                        style={{ color: "var(--ew-gray-dark)" }}
                      >
                        {s.label}
                      </div>
                      <div
                        className="font-bold text-sm"
                        style={{ color: "var(--ew-text)" }}
                      >
                        {s.value}
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <h2 className="section-title mb-4">About this Yatra</h2>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--ew-text-lt)" }}
                  >
                    {yatra.description}
                  </p>
                </div>
                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: "var(--ew-red-lt)" }}
                >
                  <h3
                    className="font-bold text-base mb-3"
                    style={{ color: "var(--ew-red)" }}
                  >
                    Key Highlights
                  </h3>
                  <ul className="space-y-2">
                    {highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: "var(--ew-text)" }}
                      >
                        <CheckCircle2
                          size={16}
                          className="mt-0.5 shrink-0"
                          style={{ color: "var(--ew-red)" }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}

            {/* ITINERARY */}
            {activeTab === "itinerary" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <h2 className="section-title mb-5">Day-by-Day Itinerary</h2>
                {itinerary.map((day, idx) => (
                  <div
                    key={day.day}
                    className="border rounded-xl overflow-hidden"
                    style={{ borderColor: "var(--ew-gray-mid)" }}
                  >
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenDay(openDay === idx ? null : idx)}
                      data-ocid={`yatra_detail.itinerary.day.${day.day}`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                          style={{ backgroundColor: "var(--ew-red)" }}
                        >
                          {day.day}
                        </span>
                        <div>
                          <span
                            className="font-semibold text-sm"
                            style={{ color: "var(--ew-text)" }}
                          >
                            {day.title}
                          </span>
                          {day.altitude && (
                            <span
                              className="ml-3 text-xs"
                              style={{ color: "var(--ew-gray-dark)" }}
                            >
                              {day.altitude}
                            </span>
                          )}
                        </div>
                      </div>
                      {openDay === idx ? (
                        <ChevronUp
                          size={16}
                          style={{ color: "var(--ew-gray-dark)" }}
                        />
                      ) : (
                        <ChevronDown
                          size={16}
                          style={{ color: "var(--ew-gray-dark)" }}
                        />
                      )}
                    </button>
                    <AnimatePresence>
                      {openDay === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 pt-1">
                            <p
                              className="text-sm leading-relaxed mb-3"
                              style={{ color: "var(--ew-text-lt)" }}
                            >
                              {day.description}
                            </p>
                            <div
                              className="flex gap-4 text-xs flex-wrap"
                              style={{ color: "var(--ew-gray-dark)" }}
                            >
                              {day.distance && (
                                <span>Distance: {day.distance}</span>
                              )}
                              <span>Stay: {day.stay}</span>
                              <span>Meals: {day.meals}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </motion.div>
            )}

            {/* SIGNIFICANCE */}
            {activeTab === "significance" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-7"
              >
                <div>
                  <h2 className="section-title mb-4">Spiritual Significance</h2>
                  <p
                    className="text-base leading-relaxed"
                    style={{ color: "var(--ew-text-lt)" }}
                  >
                    {significance}
                  </p>
                </div>
                <div>
                  <h3
                    className="font-bold text-lg mb-4"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Sacred Shrines and Temples
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {shrines.map((shrine) => (
                      <motion.div
                        key={shrine.name}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="rounded-xl overflow-hidden border"
                        style={{ borderColor: "var(--ew-gray-mid)" }}
                      >
                        <div className="h-36 overflow-hidden">
                          <img
                            src={shrine.image}
                            alt={shrine.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4
                              className="font-bold text-sm"
                              style={{ color: "var(--ew-text)" }}
                            >
                              {shrine.name}
                            </h4>
                            <span
                              className="text-xs font-semibold px-2 py-0.5 rounded shrink-0"
                              style={{
                                backgroundColor: "var(--ew-red-lt)",
                                color: "var(--ew-red)",
                              }}
                            >
                              {shrine.altitude}
                            </span>
                          </div>
                          <p
                            className="text-xs leading-relaxed mb-2"
                            style={{ color: "var(--ew-text-lt)" }}
                          >
                            {shrine.significance}
                          </p>
                          {shrine.darshan && (
                            <p
                              className="text-xs"
                              style={{ color: "var(--ew-gray-dark)" }}
                            >
                              Darshan: {shrine.darshan}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* REGISTRATION */}
            {activeTab === "registration" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-7"
              >
                <div>
                  <h2 className="section-title mb-5">Registration Process</h2>
                  <div className="space-y-4">
                    {[
                      {
                        step: 1,
                        title: "Online Registration",
                        desc: "Register on the official Devasthanam Board portal. Mandatory for Uttarakhand Char Dham yatras.",
                      },
                      {
                        step: 2,
                        title: "Upload Documents",
                        desc: "Submit Aadhaar card copy, recent passport-size photograph, and medical fitness certificate.",
                      },
                      {
                        step: 3,
                        title: "Medical Clearance",
                        desc: "Pilgrims above 60 years must submit a fitness certificate from a MBBS doctor.",
                      },
                      {
                        step: 4,
                        title: "Receive e-Pass",
                        desc: "Download and print your e-pass. Carry it throughout the journey as checkpoints verify registration.",
                      },
                      {
                        step: 5,
                        title: "Book Accommodation",
                        desc: "Pre-book GMVN/HPTDC or private accommodation well in advance, especially for peak season (May-June).",
                      },
                    ].map((s) => (
                      <div key={s.step} className="flex gap-4 items-start">
                        <span
                          className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5"
                          style={{ backgroundColor: "var(--ew-red)" }}
                        >
                          {s.step}
                        </span>
                        <div>
                          <p
                            className="font-semibold text-sm"
                            style={{ color: "var(--ew-text)" }}
                          >
                            {s.title}
                          </p>
                          <p
                            className="text-sm mt-0.5"
                            style={{ color: "var(--ew-text-lt)" }}
                          >
                            {s.desc}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <a
                    href="https://badrinath-kedarnath.gov.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex mt-4"
                    data-ocid="yatra_detail.devasthanam_link"
                  >
                    <FileText size={15} /> Devasthanam Board Portal
                  </a>
                </div>

                <div
                  className="rounded-xl p-5"
                  style={{ backgroundColor: "var(--ew-gray-lt)" }}
                >
                  <h3
                    className="font-bold text-sm mb-3"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Documents Required
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {DOCS.map((doc) => (
                      <div
                        key={doc}
                        className="flex items-center gap-2 text-sm"
                        style={{ color: "var(--ew-text-lt)" }}
                      >
                        <CheckCircle2
                          size={14}
                          style={{ color: "var(--ew-green)" }}
                        />{" "}
                        {doc}
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className="border-l-4 rounded-r-xl p-5"
                  style={{
                    borderColor: "var(--ew-orange)",
                    backgroundColor: "var(--ew-orange-lt)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle
                      size={16}
                      style={{ color: "var(--ew-orange)" }}
                    />
                    <h3
                      className="font-bold text-sm"
                      style={{ color: "var(--ew-text)" }}
                    >
                      Medical Requirements
                    </h3>
                  </div>
                  <ul
                    className="space-y-1.5 text-sm"
                    style={{ color: "var(--ew-text-lt)" }}
                  >
                    <li>
                      Age limit: Pilgrims below 2 years and above 75 years are
                      not permitted for high-altitude shrines above 3,000m
                    </li>
                    <li>
                      Mandatory medical certificate from MBBS doctor for
                      pilgrims aged 60 years and above
                    </li>
                    <li>
                      Persons with history of heart disease, high blood
                      pressure, asthma, or diabetes must carry prescriptions
                    </li>
                    <li>
                      AMS (Altitude Mountain Sickness) risk above 3,000m —
                      acclimatization rest days are mandatory
                    </li>
                    <li>
                      Pregnant women are advised against trekking portions above
                      2,000m
                    </li>
                  </ul>
                </div>

                <div>
                  <h3
                    className="font-bold text-base mb-3"
                    style={{ color: "var(--ew-text)" }}
                  >
                    Helicopter vs On Foot — Comparison
                  </h3>
                  <div
                    className="overflow-x-auto rounded-xl border"
                    style={{ borderColor: "var(--ew-gray-mid)" }}
                  >
                    <table className="w-full text-sm">
                      <thead style={{ backgroundColor: "var(--ew-red)" }}>
                        <tr>
                          {["Feature", "On Foot", "Helicopter"].map((h) => (
                            <th
                              key={h}
                              className="py-3 px-4 text-left text-white font-semibold"
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {HELI_ROWS.map(([feature, foot, heli], idx) => (
                          <tr
                            key={feature}
                            style={{
                              backgroundColor:
                                idx % 2 === 0 ? "var(--ew-gray-lt)" : "white",
                            }}
                          >
                            <td
                              className="py-3 px-4 font-medium"
                              style={{ color: "var(--ew-text)" }}
                            >
                              {feature}
                            </td>
                            <td
                              className="py-3 px-4"
                              style={{ color: "var(--ew-text-lt)" }}
                            >
                              {foot}
                            </td>
                            <td
                              className="py-3 px-4 font-semibold"
                              style={{ color: "var(--ew-orange)" }}
                            >
                              {heli}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {accommodations.length > 0 && (
                  <div>
                    <h3
                      className="font-bold text-base mb-3"
                      style={{ color: "var(--ew-text)" }}
                    >
                      Accommodation Along the Route
                    </h3>
                    <div className="space-y-2">
                      {accommodations.map((a) => (
                        <div
                          key={a.halt}
                          className="flex items-start justify-between gap-4 rounded-lg p-4 border"
                          style={{ borderColor: "var(--ew-gray-mid)" }}
                        >
                          <div className="flex-1">
                            <p
                              className="font-semibold text-sm"
                              style={{ color: "var(--ew-text)" }}
                            >
                              {a.halt}
                            </p>
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: "var(--ew-text-lt)" }}
                            >
                              {a.stay}
                            </p>
                            <p
                              className="text-xs mt-0.5"
                              style={{ color: "var(--ew-gray-dark)" }}
                            >
                              {a.facilities}
                            </p>
                          </div>
                          <span
                            className="text-xs font-semibold shrink-0 mt-1"
                            style={{ color: "var(--ew-orange)" }}
                          >
                            {a.cost}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* PHOTOS */}
            {activeTab === "photos" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="section-title mb-5">Gallery</h2>
                <div className="grid grid-cols-2 gap-3">
                  {allImages
                    .concat(allImages)
                    .slice(0, 8)
                    .map((img, idx) => (
                      <div
                        key={`gallery-${idx + 1}`}
                        className="rounded-xl overflow-hidden aspect-video"
                      >
                        <img
                          src={img}
                          alt={`${yatra.name} — view ${idx + 1}`}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    ))}
                </div>
              </motion.div>
            )}

            {/* REVIEWS */}
            {activeTab === "reviews" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="text-center">
                    <div
                      className="text-4xl font-bold"
                      style={{ color: "var(--ew-red)" }}
                    >
                      4.7
                    </div>
                    <div className="flex" style={{ color: "var(--ew-gold)" }}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <Star
                          key={n}
                          size={14}
                          fill={n <= 4 ? "currentColor" : "none"}
                        />
                      ))}
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "var(--ew-gray-dark)" }}
                    >
                      84 reviews
                    </div>
                  </div>
                  <div className="flex-1 space-y-1">
                    {[
                      ["Excellent", "72%"],
                      ["Good", "18%"],
                      ["Average", "7%"],
                      ["Poor", "3%"],
                    ].map(([label, pct]) => (
                      <div
                        key={label}
                        className="flex items-center gap-2 text-xs"
                      >
                        <span
                          className="w-16"
                          style={{ color: "var(--ew-gray-dark)" }}
                        >
                          {label}
                        </span>
                        <div
                          className="flex-1 rounded-full h-2"
                          style={{ backgroundColor: "var(--ew-gray-mid)" }}
                        >
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: pct,
                              backgroundColor: "var(--ew-orange)",
                            }}
                          />
                        </div>
                        <span
                          className="w-8 text-right"
                          style={{ color: "var(--ew-gray-dark)" }}
                        >
                          {pct}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {REVIEWS.map((r) => (
                  <div
                    key={r.name}
                    className="border rounded-xl p-5"
                    style={{ borderColor: "var(--ew-gray-mid)" }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                        style={{ backgroundColor: "var(--ew-red)" }}
                      >
                        {r.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="font-semibold text-sm"
                            style={{ color: "var(--ew-text)" }}
                          >
                            {r.name}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: "var(--ew-gray-dark)" }}
                          >
                            {r.city}
                          </span>
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: "var(--ew-red-lt)",
                              color: "var(--ew-red)",
                            }}
                          >
                            {r.yatra}
                          </span>
                        </div>
                        <div
                          className="flex mt-0.5"
                          style={{ color: "var(--ew-gold)" }}
                        >
                          {Array.from({ length: r.rating }).map((_, j) => (
                            <Star
                              key={`${r.name}-star-${j}`}
                              size={12}
                              fill="currentColor"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--ew-text-lt)" }}
                    >
                      {r.text}
                    </p>
                  </div>
                ))}
              </motion.div>
            )}

            {/* FAQs */}
            {activeTab === "faqs" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <h2 className="section-title mb-5">
                  Frequently Asked Questions
                </h2>
                {faqs.map((faq, idx) => (
                  <div
                    key={faq.q}
                    className="border rounded-xl overflow-hidden"
                    style={{ borderColor: "var(--ew-gray-mid)" }}
                  >
                    <button
                      type="button"
                      className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-gray-50 transition-colors"
                      onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                      data-ocid={`yatra_detail.faq.${idx + 1}`}
                    >
                      <span
                        className="font-semibold text-sm pr-4"
                        style={{ color: "var(--ew-text)" }}
                      >
                        {faq.q}
                      </span>
                      {openFaq === idx ? (
                        <ChevronUp
                          size={16}
                          className="shrink-0"
                          style={{ color: "var(--ew-red)" }}
                        />
                      ) : (
                        <ChevronDown
                          size={16}
                          className="shrink-0"
                          style={{ color: "var(--ew-gray-dark)" }}
                        />
                      )}
                    </button>
                    <AnimatePresence>
                      {openFaq === idx && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div
                            className="px-5 pb-4 text-sm leading-relaxed"
                            style={{ color: "var(--ew-text-lt)" }}
                          >
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          {/* RIGHT: sticky sidebar */}
          <div className="lg:col-span-4">
            <div
              className="sticky top-24 rounded-2xl shadow-elevated overflow-hidden border"
              style={{ borderColor: "var(--ew-gray-mid)" }}
            >
              <div
                className="px-5 py-4 border-b"
                style={{
                  backgroundColor: "var(--ew-gray-lt)",
                  borderColor: "var(--ew-gray-mid)",
                }}
              >
                <p
                  className="text-xs mb-0.5"
                  style={{ color: "var(--ew-gray-dark)" }}
                >
                  Package starting from
                </p>
                <div
                  className="text-3xl font-bold"
                  style={{ color: "var(--ew-orange)" }}
                >
                  &#8377;{yatra.price.toLocaleString("en-IN")}
                </div>
                <p className="text-xs" style={{ color: "var(--ew-gray-dark)" }}>
                  per person (twin sharing)
                </p>
              </div>
              <div className="p-5 space-y-3">
                <div
                  className="grid grid-cols-3 gap-2 text-xs text-center pb-3 border-b"
                  style={{ borderColor: "var(--ew-gray-mid)" }}
                >
                  {[
                    { label: "Duration", value: `${yatra.duration}D` },
                    { label: "Distance", value: `${yatra.distance}km` },
                    { label: "From", value: yatra.startPoint.split(" ")[0] },
                  ].map((s) => (
                    <div key={s.label}>
                      <div
                        className="font-bold text-sm"
                        style={{ color: "var(--ew-text)" }}
                      >
                        {s.value}
                      </div>
                      <div style={{ color: "var(--ew-gray-dark)" }}>
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/book"
                  className="btn-primary w-full justify-center text-base"
                  data-ocid="yatra_detail.book_button"
                >
                  Book Yatra
                </Link>
                <button
                  type="button"
                  className="btn-secondary w-full justify-center"
                  data-ocid="yatra_detail.inquiry_button"
                >
                  <HeartHandshake size={15} /> Send Inquiry
                </button>
                <a
                  href="tel:18001234567"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-sm font-semibold border-2 transition-colors hover:bg-green-50"
                  style={{ borderColor: "#25D366", color: "#25D366" }}
                  data-ocid="yatra_detail.call_button"
                >
                  <Phone size={15} /> Call Expert: 1800-XXX-XXXX
                </a>
                <a
                  href={`https://wa.me/919999999999?text=Hi%2C%20I%27m%20interested%20in%20${encodeURIComponent(yatra.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-sm font-semibold bg-[#25D366] text-white hover:bg-green-600 transition-colors"
                  data-ocid="yatra_detail.whatsapp_button"
                >
                  Chat on WhatsApp
                </a>
                <div
                  className="pt-3 border-t space-y-2"
                  style={{ borderColor: "var(--ew-gray-mid)" }}
                >
                  {TRUST_ITEMS.map((t) => (
                    <div
                      key={t}
                      className="flex items-center gap-2 text-xs"
                      style={{ color: "var(--ew-text-lt)" }}
                    >
                      <CheckCircle2
                        size={13}
                        style={{ color: "var(--ew-green)" }}
                      />{" "}
                      {t}
                    </div>
                  ))}
                </div>
                <div
                  className="rounded-lg p-3 text-xs"
                  style={{ backgroundColor: "var(--ew-orange-lt)" }}
                >
                  <span
                    className="font-semibold"
                    style={{ color: "var(--ew-orange)" }}
                  >
                    Best Time:{" "}
                  </span>
                  <span style={{ color: "var(--ew-text-lt)" }}>
                    {yatra.bestTime}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Yatras */}
        {relatedYatras.length > 0 && (
          <section className="mt-14">
            <h2 className="section-title mb-6">Related Yatras</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedYatras.map((y, i) => (
                <Link
                  key={y.id}
                  to="/yatras/$slug"
                  params={{ slug: y.slug }}
                  className="card group block"
                  data-ocid={`yatra_detail.related.${i + 1}`}
                >
                  <div className="h-44 overflow-hidden trek-card-img">
                    <img
                      src={y.image}
                      alt={y.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3
                      className="font-bold text-sm mb-1"
                      style={{ color: "var(--ew-text)" }}
                    >
                      {y.name}
                    </h3>
                    <div className="flex items-center justify-between text-xs">
                      <span style={{ color: "var(--ew-gray-dark)" }}>
                        {y.duration} Days
                      </span>
                      <span
                        className="font-bold"
                        style={{ color: "var(--ew-orange)" }}
                      >
                        &#8377;{y.price.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Mobile Sticky Bar */}
      <div
        className="fixed bottom-0 left-0 right-0 z-30 border-t flex items-center justify-between px-4 py-3 lg:hidden"
        style={{ backgroundColor: "white", borderColor: "var(--ew-gray-mid)" }}
      >
        <div>
          <p className="text-xs" style={{ color: "var(--ew-gray-dark)" }}>
            Starting from
          </p>
          <p
            className="text-xl font-bold"
            style={{ color: "var(--ew-orange)" }}
          >
            &#8377;{yatra.price.toLocaleString("en-IN")}
          </p>
        </div>
        <Link
          to="/book"
          className="btn-primary"
          data-ocid="yatra_detail.mobile_book_button"
        >
          Book Yatra
        </Link>
      </div>
    </div>
  );
}
