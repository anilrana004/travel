import { r as reactExports, j as jsxRuntimeExports, m as motion, L as Link } from "./index-CVpO5Vbp.js";
const DESTINATIONS = [
  // Uttarakhand
  {
    id: 1,
    name: "Rishikesh",
    slug: "rishikesh",
    state: "uttarakhand",
    trekCount: 8,
    tagline: "Yoga Capital & Gateway to the Himalayas",
    image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?w=800&q=80",
    isActive: true,
    description: "Rishikesh is the adventure sports and spiritual capital of India, nestled in the foothills of the Himalayas. Known for white-water rafting, bungee jumping, and as the starting point for iconic Himalayan treks."
  },
  {
    id: 2,
    name: "Haridwar",
    slug: "haridwar",
    state: "uttarakhand",
    trekCount: 5,
    tagline: "Gateway to God — Where the Ganga Meets the Plains",
    image: "https://images.unsplash.com/photo-1577968177053-74c0b8b26568?w=800&q=80",
    isActive: true,
    description: "Haridwar is one of the seven holiest Hindu cities in India, where the sacred Ganga River descends from the mountains. The evening Ganga Aarti at Har Ki Pauri is one of the most mesmerizing spiritual experiences."
  },
  {
    id: 3,
    name: "Dehradun",
    slug: "dehradun",
    state: "uttarakhand",
    trekCount: 6,
    tagline: "Capital City at the Doon Valley Foothills",
    image: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=800&q=80",
    isActive: true,
    description: "Dehradun is the capital of Uttarakhand, nestled between the Ganges and Yamuna rivers. A vibrant city serving as the main base for Himalayan expeditions and home to the Wildlife Institute of India."
  },
  {
    id: 4,
    name: "Mussoorie",
    slug: "mussoorie",
    state: "uttarakhand",
    trekCount: 4,
    tagline: "Queen of the Hills — 2,005m in the Garhwal Himalayas",
    image: "https://images.unsplash.com/photo-1524413840807-0c3cb6fa808d?w=800&q=80",
    isActive: true,
    description: "Mussoorie is a popular hill station at 2,005m in the Garhwal Himalayas. Known as the Queen of Hills, it offers panoramic Himalayan views, pleasant weather, and serves as a gateway to Yamunotri and Gangotri."
  },
  {
    id: 5,
    name: "Nainital",
    slug: "nainital",
    state: "uttarakhand",
    trekCount: 5,
    tagline: "Lake District of India — Surrounded by Seven Hills",
    image: "https://images.unsplash.com/photo-1512100704866-a7de41d6c7a0?w=800&q=80",
    isActive: true,
    description: "Nainital is a beautiful hill station centered around the gorgeous Naini Lake. Surrounded by seven hills and boasting a pleasant climate, it is a popular family destination with access to Kumaon trek routes."
  },
  {
    id: 6,
    name: "Jim Corbett",
    slug: "jim-corbett",
    state: "uttarakhand",
    trekCount: 3,
    tagline: "India's First National Park — Home of the Bengal Tiger",
    image: "https://images.unsplash.com/photo-1564521143568-0e3c83f3d929?w=800&q=80",
    isActive: true,
    description: "Jim Corbett National Park is India's oldest national park and a UNESCO World Heritage Site. Home to Bengal tigers, elephants, and diverse wildlife, it offers jungle safaris and nature treks in the Himalayan foothills."
  },
  {
    id: 7,
    name: "Auli",
    slug: "auli",
    state: "uttarakhand",
    trekCount: 7,
    tagline: "Himalayan Ski Resort with Views of Nanda Devi",
    image: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80",
    isActive: true,
    description: "Auli is Uttarakhand's premier ski resort at 2,519m, offering some of the best skiing in India with spectacular views of Nanda Devi. It is also a summer trekking hub connecting to Kuari Pass and Gorson Bugyal."
  },
  {
    id: 8,
    name: "Chopta",
    slug: "chopta",
    state: "uttarakhand",
    trekCount: 6,
    tagline: "Mini Switzerland of India — Meadows at 2,680m",
    image: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800&q=80",
    isActive: true,
    description: "Chopta is a serene high-altitude meadow at 2,680m, renowned as the Mini Switzerland of India. It is the base for the Tungnath and Chandrashila treks and offers some of the most spectacular winter landscapes in Uttarakhand."
  },
  {
    id: 9,
    name: "Kedarnath",
    slug: "kedarnath",
    state: "uttarakhand",
    trekCount: 4,
    tagline: "Sacred Dham of Lord Shiva at 3,583m",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
    isActive: true,
    description: "Kedarnath at 3,583m is home to one of the 12 Jyotirlingas and one of India's most iconic pilgrimage sites. The ancient temple, set against glaciated peaks, is accessible by a 16km trek from Gaurikund."
  },
  {
    id: 10,
    name: "Badrinath",
    slug: "badrinath",
    state: "uttarakhand",
    trekCount: 5,
    tagline: "One of the Char Dhams — Lord Vishnu's Abode",
    image: "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=800&q=80",
    isActive: true,
    description: "Badrinath at 3,133m is one of the most important Vishnu temples in India and the final dham of the Char Dham Yatra. Surrounded by Neelkanth peak, it offers access to the Valley of Flowers and Hemkund Sahib."
  },
  {
    id: 11,
    name: "Gangotri",
    slug: "gangotri",
    state: "uttarakhand",
    trekCount: 4,
    tagline: "Source of the Sacred Ganga — First Dham of Char Dham",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    isActive: true,
    description: "Gangotri at 3,048m is the origin of the Ganga River and one of the Char Dhams. The Gangotri temple, dedicated to Goddess Ganga, is near the actual Gaumukh glacier snout, the source of the Bhagirathi River."
  },
  {
    id: 12,
    name: "Yamunotri",
    slug: "yamunotri",
    state: "uttarakhand",
    trekCount: 3,
    tagline: "Origin of the Yamuna River — First Stop of Char Dham",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    isActive: true,
    description: "Yamunotri at 3,293m is the origin of the Yamuna River. The Yamunotri temple is the first stop in the Char Dham Yatra, accessible by an 8km trek from Janki Chatti. Hot springs near the temple add to its unique character."
  },
  {
    id: 13,
    name: "Joshimath",
    slug: "joshimath",
    state: "uttarakhand",
    trekCount: 9,
    tagline: "Gateway to Badrinath, Auli & High Himalayan Treks",
    image: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&q=80",
    isActive: true,
    description: "Joshimath at 1,890m is the gateway town for Badrinath, Auli ski resort, and the Valley of Flowers. It is a major trekking hub offering access to trails like Kuari Pass, Pangarchulla, and the Bhyundar Valley."
  },
  // Himachal Pradesh
  {
    id: 14,
    name: "Manali",
    slug: "manali",
    state: "himachal",
    trekCount: 12,
    tagline: "Adventure Capital of the Himalayas",
    image: "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=800&q=80",
    isActive: true,
    description: "Manali at 2,050m is Himachal Pradesh's premier adventure destination. Surrounded by towering mountains, it is the base for treks to Hampta Pass, Bhrigu Lake, Beas Kund, and mountaineering peaks like Friendship Peak."
  },
  {
    id: 15,
    name: "Shimla",
    slug: "shimla",
    state: "himachal",
    trekCount: 5,
    tagline: "Former Summer Capital of British India",
    image: "https://images.unsplash.com/photo-1519677584237-752f8853252e?w=800&q=80",
    isActive: true,
    description: "Shimla at 2,205m is the capital of Himachal Pradesh and the former summer capital of British India. The historic Mall Road, Viceregal Lodge, and nearby Kufri are major attractions, with the Spiti Valley road starting here."
  },
  {
    id: 16,
    name: "Dharamsala / McLeod Ganj",
    slug: "dharamsala",
    state: "himachal",
    trekCount: 6,
    tagline: "Little Lhasa — Home of the Dalai Lama",
    image: "https://images.unsplash.com/photo-1556296240-b6b6e89c0f9f?w=800&q=80",
    isActive: true,
    description: "Dharamsala and McLeod Ganj form the home of the Tibetan government-in-exile and the Dalai Lama. The Triund trek, Bhagsu waterfall, and Tibetan culture make this one of India's most unique and spiritually charged destinations."
  },
  {
    id: 17,
    name: "Kasol",
    slug: "kasol",
    state: "himachal",
    trekCount: 7,
    tagline: "Mini Israel of India — Parvati Valley Base",
    image: "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=800&q=80",
    isActive: true,
    description: "Kasol is a small hamlet in the Parvati Valley, famous for its Israeli backpacker culture and as the base for treks to Kheerganga, Sar Pass, and Pin Parvati Pass. The Parvati River flowing alongside makes it especially scenic."
  },
  {
    id: 18,
    name: "Spiti Valley",
    slug: "spiti-valley",
    state: "himachal",
    trekCount: 8,
    tagline: "Cold Desert — The Middle Land Between India and Tibet",
    image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    isActive: true,
    description: "Spiti Valley at 4,270m is a cold mountain desert in Himachal Pradesh, offering some of the most dramatic landscapes in the world. Ancient monasteries, high-altitude villages, and extreme wilderness make it a bucket-list destination."
  },
  {
    id: 19,
    name: "Kullu",
    slug: "kullu",
    state: "himachal",
    trekCount: 9,
    tagline: "Valley of Gods — Heart of Himachal Pradesh",
    image: "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=800&q=80",
    isActive: true,
    description: "Kullu Valley, also called the Valley of Gods, is famous for its apple orchards, rafting on the Beas River, and as the gateway to treks like Hampta Pass, Sar Pass, and Bhrigu Lake."
  },
  {
    id: 20,
    name: "Dalhousie",
    slug: "dalhousie",
    state: "himachal",
    trekCount: 4,
    tagline: "Colonial Hill Station in the Dhauladhar Foothills",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
    isActive: true,
    description: "Dalhousie is a charming colonial hill station at 2,036m in the Chamba district. Its Victorian-era architecture, scenic meadows of Dainkund, and proximity to the sacred Khajjiar lake make it a peaceful retreat."
  },
  {
    id: 21,
    name: "Chail",
    slug: "chail",
    state: "himachal",
    trekCount: 3,
    tagline: "World's Highest Cricket Ground in Royal Surroundings",
    image: "https://images.unsplash.com/photo-1445307806294-bff7f67ff225?w=800&q=80",
    isActive: true,
    description: "Chail at 2,250m is known for its palace converted into a heritage hotel and the world's highest cricket ground at 2,444m. Surrounded by dense forests of cedar and pine, it is a peaceful hill destination near Shimla."
  },
  {
    id: 22,
    name: "Kufri",
    slug: "kufri",
    state: "himachal",
    trekCount: 3,
    tagline: "Popular Winter Sports Destination Near Shimla",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    isActive: true,
    description: "Kufri at 2,622m is a popular tourist destination near Shimla offering snow activities in winter and hiking trails in summer. It is known for its views, the Himalayan Nature Park with local wildlife, and yak rides in snow."
  },
  {
    id: 23,
    name: "Sangla",
    slug: "sangla",
    state: "himachal",
    trekCount: 5,
    tagline: "Pearl of Kinnaur — Baspa Valley's Jewel",
    image: "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=800&q=80",
    isActive: true,
    description: "Sangla in the Baspa Valley of Kinnaur district is often called the Pearl of Kinnaur. Surrounded by apple orchards, ancient temples, and dramatic mountain scenery, Sangla is the base for Chitkul visits and Kinnaur treks."
  },
  {
    id: 24,
    name: "Chitkul",
    slug: "chitkul",
    state: "himachal",
    trekCount: 4,
    tagline: "Last Inhabited Village Near Indo-China Border",
    image: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    isActive: true,
    description: "Chitkul at 3,450m is the last inhabited village on the old Hindustan-Tibet road near the Indo-China border. This remote, pristine village in the Baspa Valley offers stunning scenery and serves as the trailhead for high-altitude Kinnaur treks."
  },
  {
    id: 25,
    name: "Kalpa",
    slug: "kalpa",
    state: "himachal",
    trekCount: 4,
    tagline: "Kinnaur Kailash Views — Apple Country of Himachal",
    image: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    isActive: true,
    description: "Kalpa at 2,960m in Kinnaur district offers some of the best views of the Kinnaur Kailash peak (6,050m). The surrounding area is famous for its apple, cherry, and peach orchards, and the unique Kinnauri culture."
  }
];
DESTINATIONS.filter(
  (d) => d.state === "uttarakhand"
);
DESTINATIONS.filter(
  (d) => d.state === "himachal"
);
const FILTERS = [
  { key: "all", label: "All Destinations" },
  { key: "uttarakhand", label: "Uttarakhand" },
  { key: "himachal", label: "Himachal Pradesh" }
];
function DestinationsPage() {
  const [filter, setFilter] = reactExports.useState("all");
  const [formState, setFormState] = reactExports.useState({
    name: "",
    email: "",
    destination: "",
    dates: ""
  });
  const [submitted, setSubmitted] = reactExports.useState(false);
  const list = filter === "all" ? DESTINATIONS : DESTINATIONS.filter((d) => d.state === filter);
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "pt-16 min-h-screen",
      style: { background: "var(--ew-gray-lt)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: { background: "var(--ew-red)" },
            className: "py-16 text-white text-center",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-widest opacity-80", children: "Explore India" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-4xl md:text-5xl font-bold mt-2 mb-3", children: "Explore Himalayan Destinations" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "max-w-xl mx-auto text-sm opacity-80", children: "From spiritual towns to high-altitude valleys — discover the best of Uttarakhand and Himachal Pradesh." })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white py-4 shadow-sm sticky top-16 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 flex gap-3 justify-center flex-wrap", children: FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setFilter(f.key),
            className: "px-5 py-2 rounded-full text-sm font-semibold transition-all",
            style: filter === f.key ? { background: "var(--ew-red)", color: "#fff" } : {
              background: "var(--ew-gray-lt)",
              color: "var(--ew-text-lt)"
            },
            "data-ocid": `destinations.filter.${f.key}`,
            children: f.label
          },
          f.key
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", children: list.map((dest, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: i * 0.05 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Link,
              {
                to: "/destinations",
                className: "group block bg-white rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all hover:-translate-y-1",
                "data-ocid": `destination.card.${i + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-48 overflow-hidden", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: dest.image,
                        alt: dest.name,
                        loading: "lazy",
                        className: "w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "absolute top-3 left-3 text-xs font-bold px-2.5 py-0.5 rounded-full capitalize",
                        style: {
                          background: "var(--ew-red-lt)",
                          color: "var(--ew-red)"
                        },
                        children: dest.state === "uttarakhand" ? "Uttarakhand" : "Himachal Pradesh"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "absolute top-3 right-3 text-xs font-bold px-2.5 py-0.5 rounded-full",
                        style: { background: "var(--ew-orange)", color: "#fff" },
                        children: [
                          dest.trekCount,
                          " Treks"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-3 left-3 right-3 text-white", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-lg leading-tight", children: dest.name }) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "font-semibold text-sm mb-1",
                        style: { color: "var(--ew-orange)" },
                        children: dest.tagline
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs line-clamp-2 mb-3",
                        style: { color: "var(--ew-text-lt)" },
                        children: dest.description
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "btn-secondary text-xs py-1.5 px-4", children: "Explore →" })
                  ] })
                ]
              }
            )
          },
          dest.id
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-white py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-2xl", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "text-center mb-8",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs font-bold uppercase tracking-widest",
                    style: { color: "var(--ew-red)" },
                    children: "Start Planning"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mt-2 block mx-auto", children: "Plan Your Destination Trip" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm", style: { color: "var(--ew-text-lt)" }, children: "Tell us where you want to go — EternaWings will create the perfect itinerary." })
              ]
            }
          ),
          submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "rounded-2xl p-8 text-center",
              style: {
                background: "var(--ew-red-lt)",
                border: "1px solid var(--ew-red)"
              },
              "data-ocid": "destinations.form.success_state",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-3xl mb-3", children: "🏔️" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h3",
                  {
                    className: "font-bold text-xl mb-2",
                    style: { color: "var(--ew-text)" },
                    children: "Request Received!"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-sm mb-5",
                    style: { color: "var(--ew-text-lt)" },
                    children: "Our travel experts at EternaWings will reach out with a personalized plan within 24 hours."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "a",
                  {
                    href: "https://wa.me/919999999999?text=Hi%20EternaWings%2C%20I%20want%20to%20plan%20a%20Himalayan%20destination%20trip",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "inline-flex items-center gap-2 font-bold px-6 py-3 rounded-full text-white transition-opacity hover:opacity-90",
                    style: { background: "#25D366" },
                    "data-ocid": "destinations.whatsapp_button",
                    children: "💬 Continue on WhatsApp"
                  }
                )
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: handleSubmit,
              className: "rounded-2xl p-6 shadow-card space-y-4",
              style: { background: "var(--ew-gray-lt)" },
              "data-ocid": "destinations.plan_form",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "dest-name",
                        className: "block text-sm font-semibold mb-1",
                        style: { color: "var(--ew-text)" },
                        children: "Your Name *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "dest-name",
                        type: "text",
                        required: true,
                        value: formState.name,
                        onChange: (e) => setFormState((s) => ({ ...s, name: e.target.value })),
                        placeholder: "Full name",
                        className: "w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": "destinations.name.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "dest-email",
                        className: "block text-sm font-semibold mb-1",
                        style: { color: "var(--ew-text)" },
                        children: "Email Address *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "dest-email",
                        type: "email",
                        required: true,
                        value: formState.email,
                        onChange: (e) => setFormState((s) => ({ ...s, email: e.target.value })),
                        placeholder: "your@email.com",
                        className: "w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": "destinations.email.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "dest-destination",
                        className: "block text-sm font-semibold mb-1",
                        style: { color: "var(--ew-text)" },
                        children: "Preferred Destination"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "select",
                      {
                        id: "dest-destination",
                        value: formState.destination,
                        onChange: (e) => setFormState((s) => ({
                          ...s,
                          destination: e.target.value
                        })),
                        className: "w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": "destinations.destination.select",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select destination" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("optgroup", { label: "Uttarakhand", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Rishikesh" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Auli" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Chopta" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Kedarnath" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Badrinath" })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("optgroup", { label: "Himachal Pradesh", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Manali" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Dharamsala / McLeod Ganj" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Kasol" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Spiti Valley" })
                          ] })
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "dest-dates",
                        className: "block text-sm font-semibold mb-1",
                        style: { color: "var(--ew-text)" },
                        children: "Travel Dates"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "dest-dates",
                        type: "date",
                        value: formState.dates,
                        onChange: (e) => setFormState((s) => ({ ...s, dates: e.target.value })),
                        className: "w-full rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": "destinations.dates.input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      className: "btn-primary flex-1 justify-center",
                      "data-ocid": "destinations.plan.submit_button",
                      children: "Plan My Trip"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "a",
                    {
                      href: "https://wa.me/919999999999?text=Hi%20EternaWings%2C%20I%20want%20to%20plan%20a%20Himalayan%20destination%20trip",
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "flex-1 font-bold py-2.5 rounded-full text-center flex items-center justify-center gap-2 text-white transition-opacity hover:opacity-90",
                      style: { background: "#25D366" },
                      "data-ocid": "destinations.whatsapp_button",
                      children: "💬 WhatsApp Us"
                    }
                  )
                ] })
              ]
            }
          )
        ] }) })
      ]
    }
  );
}
export {
  DestinationsPage as default
};
