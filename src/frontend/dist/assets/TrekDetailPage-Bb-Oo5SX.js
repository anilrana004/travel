import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, C as ChevronDown, A as AnimatePresence, u as useParams, T as TREKS, M as Mountain, L as Link, b as MapPin, P as Phone } from "./index-CVpO5Vbp.js";
import { T as TrekCard } from "./TrekCard-B31uRtfX.js";
import { C as ChevronUp, a as CircleCheck } from "./circle-check-Cyq1TJ-Q.js";
import { C as ChevronRight } from "./chevron-right-DCmt2IX1.js";
import { C as ChevronLeft } from "./chevron-left-D51SegBx.js";
import { C as Clock } from "./clock-B_j_5Wek.js";
import { S as Shield } from "./shield-B8i7VAGK.js";
import { S as Star } from "./star-mROHsqVh.js";
import { C as CircleX } from "./circle-x-BPXxdWdo.js";
import { S as Share2 } from "./share-2-pwnbAq2C.js";
import { C as Copy } from "./copy-bJqvi3up.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$6 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$6);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$5 = [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4"
    }
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz"
    }
  ]
];
const Droplets = createLucideIcon("droplets", __iconNode$5);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["path", { d: "M5 12h14", key: "1ays0h" }]];
const Minus = createLucideIcon("minus", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
];
const Plus = createLucideIcon("plus", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z", key: "17jzev" }]
];
const Thermometer = createLucideIcon("thermometer", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12.8 19.6A2 2 0 1 0 14 16H2", key: "148xed" }],
  ["path", { d: "M17.5 8a2.5 2.5 0 1 1 2 4H2", key: "1u4tom" }],
  ["path", { d: "M9.8 4.4A2 2 0 1 1 11 8H2", key: "75valh" }]
];
const Wind = createLucideIcon("wind", __iconNode);
const CACHE_TTL_MS = 60 * 60 * 1e3;
function getCacheKey(location) {
  return `himalayan_weather_${location.toLowerCase().replace(/\s+/g, "_")}`;
}
function loadFromCache(location) {
  try {
    const raw = localStorage.getItem(getCacheKey(location));
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.fetchedAt > CACHE_TTL_MS) {
      localStorage.removeItem(getCacheKey(location));
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
function useWeather(location) {
  const [data, setData] = reactExports.useState(
    () => loadFromCache(location)
  );
  const [isLoading, setIsLoading] = reactExports.useState(!data && false);
  const [error, setError] = reactExports.useState(
    "no_api_key"
  );
  const fetchWeather = reactExports.useCallback(async () => {
    return;
  }, [location]);
  reactExports.useEffect(() => {
    const cached = loadFromCache(location);
    if (cached) {
      setData(cached);
      setIsLoading(false);
      setError(null);
      return;
    }
    {
      setData(null);
      setIsLoading(false);
      setError("no_api_key");
      return;
    }
  }, [location, fetchWeather]);
  return { data, isLoading, error };
}
function WeatherIcon({
  icon,
  alt,
  size = 48
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "img",
    {
      src: `https://openweathermap.org/img/wn/${icon}@2x.png`,
      alt,
      width: size,
      height: size,
      className: "object-contain",
      style: { imageRendering: "auto" }
    }
  );
}
function Skeleton({ className }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: `animate-pulse bg-white/10 rounded-lg ${className ?? ""}`
    }
  );
}
function WeatherWidget({
  location,
  trekName
}) {
  const { data, isLoading, error } = useWeather(location);
  const [expanded, setExpanded] = reactExports.useState(false);
  if (error || !isLoading && !data) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "rounded-2xl overflow-hidden",
        style: { background: "#1A2340" },
        "data-ocid": "weather_widget",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col items-center text-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", role: "img", "aria-label": "Mountain", children: "🏔️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-base", children: "Weather data unavailable for this trek location" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/60 text-sm", children: [
            "Live weather for ",
            location,
            " could not be loaded right now."
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: `https://wa.me/919999999999?text=Hi%2C+I%27d+like+to+book+${encodeURIComponent(trekName)}`,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "mt-1 inline-flex items-center gap-2 bg-[#E87722] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#c96a1a] transition-colors",
              "data-ocid": "weather_widget.book_cta",
              children: "📩 Enquire About This Trek"
            }
          )
        ] })
      }
    );
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-2xl p-6 space-y-4",
        style: { background: "#1A2340" },
        "data-ocid": "weather_widget.loading_state",
        "aria-busy": "true",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-full" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-24" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-28 mb-2" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-3 overflow-hidden", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-16 flex-shrink-0" }, i)) })
        ]
      }
    );
  }
  const { current, forecast } = data;
  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: "easeOut" },
      className: "rounded-2xl overflow-hidden",
      style: { background: "#1A2340" },
      "data-ocid": "weather_widget",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pt-5 pb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/60 text-xs font-medium uppercase tracking-wider", children: "Current Weather" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm mt-0.5", children: location })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(WeatherIcon, { icon: current.icon, alt: current.condition, size: 52 })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-5xl font-bold leading-none",
              style: { color: "#E87722" },
              children: [
                current.temp,
                "°"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80 text-base mb-1 capitalize font-medium", children: capitalize(current.description || current.condition) })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "hidden md:grid grid-cols-3 gap-px bg-white/5 mx-5 rounded-xl overflow-hidden mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-4 py-3 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 16, className: "text-blue-300 mb-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
              current.humidity,
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "Humidity" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-4 py-3 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { size: 16, className: "text-teal-300 mb-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
              current.windSpeed,
              " km/h"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "Wind" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-4 py-3 flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { size: 16, className: "text-orange-300 mb-1" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
              current.feelsLike,
              "°C"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "Feels Like" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setExpanded((v) => !v),
            className: "md:hidden w-full px-5 py-2.5 flex items-center justify-between text-white/60 hover:text-white transition-colors",
            "aria-expanded": expanded,
            "data-ocid": "weather_widget.toggle",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: expanded ? "Hide details" : "Show humidity, wind, feels like" }),
              expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { size: 16 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 16 })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3 },
            className: "overflow-hidden md:hidden",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-px bg-white/5 mx-5 rounded-xl overflow-hidden mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-3 py-3 flex flex-col items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Droplets, { size: 15, className: "text-blue-300 mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
                  current.humidity,
                  "%"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "Humidity" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-3 py-3 flex flex-col items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Wind, { size: 15, className: "text-teal-300 mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold text-sm", children: current.windSpeed }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "km/h" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white/5 px-3 py-3 flex flex-col items-center", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Thermometer, { size: 15, className: "text-orange-300 mb-1" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-semibold text-sm", children: [
                  current.feelsLike,
                  "°"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50 text-xs", children: "Feels Like" })
              ] })
            ] })
          },
          "mobile-stats"
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 pb-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/50 text-xs font-medium uppercase tracking-wider mb-3", children: "5-Day Forecast" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-2 overflow-x-auto pb-1 scrollbar-hide",
              "data-ocid": "weather_widget.forecast",
              children: forecast.map((day, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, x: 24 },
                  animate: { opacity: 1, x: 0 },
                  transition: { delay: i * 0.07, duration: 0.35 },
                  className: "flex-shrink-0 flex flex-col items-center gap-1 bg-white/8 rounded-xl px-3 py-3 min-w-[64px]",
                  style: { background: "rgba(255,255,255,0.07)" },
                  "data-ocid": `weather_widget.forecast.item.${i + 1}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/70 text-xs font-semibold", children: day.dayLabel }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(WeatherIcon, { icon: day.icon, alt: day.condition, size: 36 }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white font-bold text-xs", children: [
                      day.high,
                      "°"
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/40 text-xs", children: [
                      day.low,
                      "°"
                    ] })
                  ]
                },
                day.date
              ))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-5 pb-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/25 text-xs", children: "Powered by OpenWeatherMap · Updates every 60 min" }) })
      ]
    }
  );
}
const TABS = [
  "Overview",
  "Itinerary",
  "Inclusions",
  "Photos",
  "Map",
  "Gear List",
  "Reviews",
  "FAQs"
];
function DifficultyBadge({ level }) {
  const classMap = {
    Easy: "trek-difficulty-easy",
    "Easy-Moderate": "trek-difficulty-easy",
    Moderate: "trek-difficulty-moderate",
    "Moderate-Difficult": "trek-difficulty-moderate",
    Difficult: "trek-difficulty-difficult",
    "Difficult-Extreme": "trek-difficulty-difficult",
    Extreme: "trek-difficulty-extreme"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: classMap[level] ?? "trek-difficulty-moderate", children: level });
}
function StarRow({ rating, size = 14 }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-0.5", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    Star,
    {
      size,
      style: { color: "var(--ew-gold)" },
      className: s <= Math.round(rating) ? "fill-[var(--ew-gold)]" : "fill-none"
    },
    s
  )) });
}
function buildItinerary(duration, startPoint, maxAlt) {
  const base = Math.round(maxAlt * 0.3);
  const templates = [
    {
      title: "Arrival & Acclimatization",
      desc: `Arrive at ${startPoint} and check into your accommodation. The afternoon is free for rest and acclimatization to the mountain air. Your trek leader conducts a comprehensive briefing covering safety protocols, gear check, route overview, and altitude guidelines. The evening includes a hearty dinner and an introduction to your fellow trekkers. Overnight stay at the base camp guesthouse.`,
      altitude: base,
      stay: startPoint,
      meals: [true, false, true]
    },
    {
      title: "Trek Begins — Into the Forest",
      desc: "After an energizing breakfast, the trek begins through lush oak and rhododendron forests. The trail gradually gains altitude, offering your first glimpses of the majestic Himalayan peaks ahead. Trek for 5–6 hours through scenic terrain. Camp is set up at a beautiful meadow with unobstructed mountain views. Hot dinner and a warm campfire under a canopy of stars.",
      altitude: Math.round(maxAlt * 0.45),
      stay: "Forest Campsite",
      meals: [true, true, true]
    },
    {
      title: "High Altitude Meadows",
      desc: "Today's trail takes you above the treeline into vast alpine meadows carpeted with wildflowers. The views of snow-capped peaks become increasingly dramatic. Cross small glacial streams and navigate rocky switchbacks. The campsite at this altitude offers a breathtaking 360° panorama of the surrounding mountains. Walk slowly, breathe deeply — altitude awareness is critical from this point.",
      altitude: Math.round(maxAlt * 0.6),
      stay: "Meadow Campsite",
      meals: [true, true, true]
    },
    {
      title: "Summit Push / Highest Point",
      desc: "The most challenging and most rewarding day. An alpine start at 4 AM gives you time to reach the highest point before afternoon clouds roll in. The trail crosses snow and ancient rock. At the summit or lake, take in the breathtaking panoramic views that stretch across multiple Himalayan ranges. Descend carefully to camp. This is the day you will remember for the rest of your life.",
      altitude: maxAlt,
      stay: "High Camp",
      meals: [true, true, true]
    },
    {
      title: "Descent Begins",
      desc: "After the highs of yesterday, begin a steady descent through varied terrain. The landscape transforms as altitude drops — from barren rock to green meadows to fragrant pine forests. Legs may be tired but spirits are high. Camp at a lower altitude, breathing easier and enjoying lush surroundings. A well-earned rest after the most demanding days of the trek.",
      altitude: Math.round(maxAlt * 0.55),
      stay: "Descent Campsite",
      meals: [true, true, true]
    },
    {
      title: "Return to Base",
      desc: `The final day of trekking brings you back to ${startPoint}. Reminisce the journey as the familiar trail descends through well-trodden territory. On arrival, enjoy a hot meal, a warm shower, and the deep satisfaction of completing a Himalayan trek. Trek completion certificates are awarded to all participants at a small celebration ceremony.`,
      altitude: base,
      stay: startPoint,
      meals: [true, false, true]
    }
  ];
  return Array.from(
    { length: duration },
    (_, i) => templates[Math.min(i, templates.length - 1)]
  );
}
const GEAR_CATEGORIES = [
  {
    label: "Clothing",
    icon: "👕",
    items: [
      "Thermal base layer (top & bottom)",
      "Fleece mid-layer jacket",
      "Waterproof outer shell",
      "Trekking pants ×2",
      "Warm gloves",
      "Woolen balaclava / beanie",
      "Trekking socks ×4–5",
      "Gaiters (snow treks)"
    ]
  },
  {
    label: "Footwear",
    icon: "👟",
    items: [
      "Waterproof trekking boots (ankle support)",
      "Camp sandals / slippers",
      "Crampons (provided if needed)",
      "Gaiters"
    ]
  },
  {
    label: "Equipment",
    icon: "🎒",
    items: [
      "40–50L trekking backpack",
      "Rain cover for backpack",
      "Trekking poles",
      "Headlamp + extra batteries",
      "Water bottles (2L minimum)",
      "Sleeping bag (−10°C rated)",
      "UV400 sunglasses",
      "Sun hat / cap"
    ]
  },
  {
    label: "Personal & Documents",
    icon: "📋",
    items: [
      "Government photo ID (Aadhaar / Passport)",
      "Medical certificate (high altitude)",
      "Personal first-aid kit",
      "Sunscreen SPF 50+",
      "Lip balm",
      "Insect repellent",
      "Personal medications",
      "Energy bars / dry snacks"
    ]
  }
];
const FAQS = [
  {
    q: "What fitness level is required?",
    a: "Basic fitness is enough — you should be able to walk 8–12 km/day. Regular walking or jogging 3–4 weeks prior is strongly recommended."
  },
  {
    q: "Is altitude sickness a concern?",
    a: "Our guides are trained to identify AMS symptoms. Emergency oxygen is always carried. Proper acclimatization days are built into every itinerary."
  },
  {
    q: "What should I bring for gear?",
    a: "Layered warm clothing, waterproof trekking boots, rainwear, sunscreen, sunglasses, and a 40–50 L backpack. We send a complete gear list after booking."
  },
  {
    q: "What is the cancellation policy?",
    a: "Full refund if cancelled 30+ days before. 50% refund 15–29 days before. No refund within 7 days of the trek start date."
  },
  {
    q: "Are solo travellers welcome?",
    a: "Absolutely. Solo bookings are common. You will be placed in a group with other trekkers of similar experience levels."
  },
  {
    q: "Is gear rental available?",
    a: "Yes — trekking poles, sleeping bags, crampons, backpacks, and rain jackets are available for rent from ₹100–₹200/day."
  },
  {
    q: "What food is provided on trek?",
    a: "All meals on the trail are included — breakfast, packed lunch, and a hot dinner at camp. Special dietary requirements can be accommodated with advance notice."
  },
  {
    q: "How do I get to the base camp?",
    a: "Transport from a major city to the base camp is not included but can be arranged at an additional cost. We share detailed travel instructions after booking."
  },
  {
    q: "What happens if weather turns bad?",
    a: "Treks may be re-routed or delayed on safety grounds. Our guides take weather calls from certified met services. No charges apply for force-majeure delays."
  },
  {
    q: "Is there mobile connectivity on trek?",
    a: "Connectivity is limited above a certain altitude. BSNL typically has the best coverage on most Himalayan routes. Inform your family beforehand."
  },
  {
    q: "What is the maximum group size?",
    a: "We keep groups to a maximum of 12 trekkers per guide to ensure a personalised, safe, and eco-responsible experience."
  },
  {
    q: "Can I book for a private/custom group?",
    a: "Yes — private corporate and school group bookings are available year-round. Contact us via the Inquiry form for custom pricing."
  }
];
const ALL_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
const REVIEWS = [
  {
    name: "Priya Sharma",
    city: "New Delhi",
    date: "Jan 2025",
    rating: 5,
    batch: "Winter Batch",
    text: "An absolutely magical experience! The EternaWings guides were knowledgeable and ensured our safety throughout. The views were beyond any photograph. I would recommend this to every adventure-seeker.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&q=80"
  },
  {
    name: "Rahul Verma",
    city: "Mumbai",
    date: "Oct 2024",
    rating: 5,
    batch: "Autumn Batch",
    text: "Life-changing is the only word. The team handled every logistical detail perfectly — from campsite setup to the surprisingly excellent food at altitude. Highly recommend EternaWings!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=80"
  },
  {
    name: "Ananya Krishnan",
    city: "Bengaluru",
    date: "Sep 2024",
    rating: 4,
    batch: "Summer Batch",
    text: "My first Himalayan trek and I could not have chosen a better company. The guides were incredibly supportive. Challenging altitude, but every tough step was worth the breathtaking views.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&q=80"
  }
];
function TrekDetailPage() {
  const { slug } = useParams({ from: "/layout/treks/$slug" });
  const trek = TREKS.find((t) => t.slug === slug);
  const [activeTab, setActiveTab] = reactExports.useState("Overview");
  const [heroIndex, setHeroIndex] = reactExports.useState(0);
  const [lightboxIndex, setLightboxIndex] = reactExports.useState(null);
  const [groupSize, setGroupSize] = reactExports.useState(2);
  const [addOns, setAddOns] = reactExports.useState({
    insurance: false,
    porter: false,
    transport: false
  });
  const [openFaq, setOpenFaq] = reactExports.useState(null);
  const [openDay, setOpenDay] = reactExports.useState(0);
  const [reviewRating, setReviewRating] = reactExports.useState(0);
  const [hoverRating, setHoverRating] = reactExports.useState(0);
  const [copied, setCopied] = reactExports.useState(false);
  const handleCopy = reactExports.useCallback(() => {
    navigator.clipboard.writeText(window.location.href).catch(() => null);
    setCopied(true);
    setTimeout(() => setCopied(false), 2e3);
  }, []);
  if (!trek) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pt-20 min-h-screen flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Mountain,
        {
          size: 64,
          className: "mx-auto mb-4",
          style: { color: "var(--ew-red)" }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h1",
        {
          className: "text-2xl font-bold mb-2",
          style: { color: "var(--ew-text)" },
          children: "Trek Not Found"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-6 text-sm", style: { color: "var(--ew-gray-dark)" }, children: "The trek you're looking for doesn't exist or may have moved." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/treks", className: "btn-primary", children: "Browse All Treks" })
    ] }) });
  }
  const related = TREKS.filter(
    (t) => t.slug !== slug && t.state === trek.state
  ).slice(0, 4);
  const itinerary = buildItinerary(
    trek.duration,
    trek.startPoint,
    trek.altitude
  );
  const addOnTotal = (addOns.insurance ? 500 : 0) + (addOns.porter ? 1500 : 0) + (addOns.transport ? 2e3 : 0);
  const baseTotal = trek.price * groupSize;
  const grandTotal = baseTotal + addOnTotal * groupSize;
  const activeBestMonths = ALL_MONTHS.filter(
    (m) => trek.bestSeason.toLowerCase().includes(m.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "pt-16 min-h-screen",
      style: { backgroundColor: "var(--ew-gray-lt)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            style: {
              backgroundColor: "var(--ew-gray-lt)",
              borderBottom: "1px solid var(--ew-gray-mid)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "container mx-auto px-4 py-2 flex items-center gap-1.5 text-xs flex-wrap",
                style: { color: "var(--ew-gray-dark)" },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/",
                      className: "hover:underline",
                      style: { color: "var(--ew-gray-dark)" },
                      children: "Home"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/treks",
                      className: "hover:underline",
                      style: { color: "var(--ew-gray-dark)" },
                      children: "Treks"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "capitalize hover:underline cursor-default",
                      style: { color: "var(--ew-gray-dark)" },
                      children: trek.state === "uttarakhand" ? "Uttarakhand" : "Himachal Pradesh"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", style: { color: "var(--ew-red)" }, children: trek.name })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "relative bg-black overflow-hidden",
            style: { height: "56vw", maxHeight: 520, minHeight: 280 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "sync", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.img,
                {
                  src: trek.images[heroIndex] ?? trek.image,
                  alt: `${trek.name} — view ${heroIndex + 1}`,
                  className: "absolute inset-0 w-full h-full object-cover",
                  initial: { opacity: 0 },
                  animate: { opacity: 1 },
                  exit: { opacity: 0 },
                  transition: { duration: 0.5 }
                },
                heroIndex
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" }),
              trek.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setHeroIndex(
                      (i) => (i - 1 + trek.images.length) % trek.images.length
                    ),
                    className: "absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur hover:bg-white/40 transition flex items-center justify-center",
                    "aria-label": "Previous image",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 22, className: "text-white" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setHeroIndex((i) => (i + 1) % trek.images.length),
                    className: "absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 backdrop-blur hover:bg-white/40 transition flex items-center justify-center",
                    "aria-label": "Next image",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 22, className: "text-white" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 p-5 md:p-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto flex flex-wrap items-end justify-between gap-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(DifficultyBadge, { level: trek.difficulty }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "badge-orange text-[10px] capitalize", children: trek.state === "uttarakhand" ? "Uttarakhand" : "Himachal Pradesh" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-3xl md:text-5xl font-bold text-white text-shadow", children: trek.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-sm mt-1",
                      style: { color: "rgba(255,255,255,0.8)" },
                      children: trek.shortDesc
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 bg-black/30 backdrop-blur px-3 py-2 rounded-xl", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: trek.rating, size: 16 }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-white text-lg", children: trek.rating }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "span",
                    {
                      className: "text-sm",
                      style: { color: "rgba(255,255,255,0.75)" },
                      children: [
                        "(",
                        trek.reviewCount,
                        " reviews)"
                      ]
                    }
                  )
                ] })
              ] }) })
            ]
          }
        ),
        trek.images.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-black flex gap-1 px-2 py-1 overflow-x-auto", children: trek.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setHeroIndex(i),
            className: "flex-shrink-0 rounded overflow-hidden transition-all",
            style: {
              outline: i === heroIndex ? "2px solid var(--ew-orange)" : "2px solid transparent",
              outlineOffset: 1
            },
            "aria-label": `View image ${i + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: img.replace("w=1200", "w=120"),
                alt: `${trek.name} thumbnail ${i + 1}`,
                className: "w-16 h-10 object-cover"
              }
            )
          },
          img
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { style: { backgroundColor: "var(--ew-footer)", color: "#fff" }, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-x-8 gap-y-2 justify-start text-sm", children: [
          {
            label: "Duration",
            value: `${trek.duration} Days`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 })
          },
          {
            label: "Max Altitude",
            value: `${trek.altitude.toLocaleString()}m`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mountain, { size: 14 })
          },
          {
            label: "Difficulty",
            value: trek.difficulty,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14 })
          },
          {
            label: "Distance",
            value: `${trek.distance} km`,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 })
          },
          {
            label: "Best Season",
            value: trek.bestSeason,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 14 })
          },
          {
            label: "Start Point",
            value: trek.startPoint,
            icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 14 })
          }
        ].map(({ label, value, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-orange)" }, children: icon }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-[11px]",
                style: { color: "rgba(255,255,255,0.55)" },
                children: label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-[13px]", children: value })
          ] })
        ] }, label)) }) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "bg-white sticky z-30 shadow-sm",
            style: { top: 64, borderBottom: "2px solid var(--ew-gray-mid)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex overflow-x-auto gap-0 scrollbar-hide", children: TABS.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setActiveTab(tab),
                className: "whitespace-nowrap px-4 py-3.5 text-sm font-medium border-b-2 transition-colors flex-shrink-0",
                style: activeTab === tab ? {
                  borderBottomColor: "var(--ew-red)",
                  color: "var(--ew-red)"
                } : {
                  borderBottomColor: "transparent",
                  color: "var(--ew-gray-dark)"
                },
                "data-ocid": `trek_detail.tab.${tab.toLowerCase().replace(/[^a-z0-9]/g, "_")}`,
                children: tab
              },
              tab
            )) }) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-12 gap-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-8 space-y-6", children: [
              activeTab === "Itinerary" && /* @__PURE__ */ jsxRuntimeExports.jsx(WeatherWidget, { location: trek.startPoint, trekName: trek.name }),
              activeTab === "Overview" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-5", children: "Overview" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6", children: [
                      {
                        label: "Distance",
                        value: `${trek.distance} km`,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 18 })
                      },
                      {
                        label: "Duration",
                        value: `${trek.duration} Days`,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 18 })
                      },
                      {
                        label: "Max Altitude",
                        value: `${trek.altitude.toLocaleString()}m`,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mountain, { size: 18 })
                      },
                      {
                        label: "Trek Type",
                        value: trek.trekType,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 18 })
                      }
                    ].map(({ label, value, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl p-3 text-center",
                        style: {
                          backgroundColor: "var(--ew-gray-lt)",
                          border: "1px solid var(--ew-gray-mid)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              style: { color: "var(--ew-red)" },
                              className: "flex justify-center mb-1",
                              children: icon
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-[11px] font-medium",
                              style: { color: "var(--ew-gray-dark)" },
                              children: label
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-sm font-bold",
                              style: { color: "var(--ew-text)" },
                              children: value
                            }
                          )
                        ]
                      },
                      label
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-sm leading-relaxed mb-6",
                        style: { color: "var(--ew-text-lt)" },
                        children: trek.description
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-bold text-base mb-3",
                        style: { color: "var(--ew-text)" },
                        children: "Key Highlights"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2 mb-6", children: [
                      "Stunning panoramic views of snow-capped Himalayan peaks",
                      "Expert NCISM-certified guides with deep local knowledge",
                      "Well-planned acclimatization schedule for altitude safety",
                      "Small group sizes (max 12) for a personalized experience",
                      "Eco-friendly camping with Leave No Trace practices"
                    ].map((point) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "li",
                      {
                        className: "flex items-start gap-2 text-sm",
                        style: { color: "var(--ew-text-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            CircleCheck,
                            {
                              size: 16,
                              className: "flex-shrink-0 mt-0.5",
                              style: { color: "var(--ew-red)" }
                            }
                          ),
                          point
                        ]
                      },
                      point
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-bold text-base mb-3",
                        style: { color: "var(--ew-text)" },
                        children: "Best Season to Visit"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-6 sm:grid-cols-12 gap-1 mb-2", children: ALL_MONTHS.map((m) => {
                      const active = activeBestMonths.includes(m);
                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "text-center rounded py-1.5 text-[11px] font-semibold transition-colors",
                          style: active ? {
                            backgroundColor: "var(--ew-green)",
                            color: "#fff"
                          } : {
                            backgroundColor: "var(--ew-gray-lt)",
                            color: "var(--ew-gray-dark)",
                            border: "1px solid var(--ew-gray-mid)"
                          },
                          children: m
                        },
                        m
                      );
                    }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-[11px]",
                        style: { color: "var(--ew-gray-dark)" },
                        children: [
                          "Best season:",
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "font-semibold",
                              style: { color: "var(--ew-text)" },
                              children: trek.bestSeason
                            }
                          )
                        ]
                      }
                    )
                  ]
                },
                "overview"
              ),
              activeTab === "Itinerary" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-6", children: "Day-by-Day Itinerary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: itinerary.map((day, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl overflow-hidden",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              onClick: () => setOpenDay(openDay === i ? null : i),
                              className: "w-full flex items-center gap-4 p-4 text-left transition-colors",
                              style: {
                                backgroundColor: openDay === i ? "var(--ew-red-lt)" : "var(--ew-gray-lt)"
                              },
                              "data-ocid": `trek_detail.itinerary.day.${i + 1}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "div",
                                  {
                                    className: "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0",
                                    style: {
                                      backgroundColor: "var(--ew-red)",
                                      color: "#fff"
                                    },
                                    children: [
                                      "D",
                                      i + 1
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "p",
                                    {
                                      className: "font-bold text-sm truncate",
                                      style: { color: "var(--ew-text)" },
                                      children: [
                                        "Day ",
                                        i + 1,
                                        ": ",
                                        day.title
                                      ]
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "p",
                                    {
                                      className: "text-[12px]",
                                      style: { color: "var(--ew-gray-dark)" },
                                      children: [
                                        day.stay,
                                        " · ~",
                                        day.altitude.toLocaleString(),
                                        "m"
                                      ]
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ChevronRight,
                                  {
                                    size: 18,
                                    style: {
                                      color: "var(--ew-gray-dark)",
                                      transform: openDay === i ? "rotate(90deg)" : "none",
                                      transition: "transform 0.2s"
                                    }
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openDay === i && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              initial: { height: 0, opacity: 0 },
                              animate: { height: "auto", opacity: 1 },
                              exit: { height: 0, opacity: 0 },
                              transition: { duration: 0.25 },
                              className: "overflow-hidden",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                "div",
                                {
                                  className: "p-4 border-t",
                                  style: { borderColor: "var(--ew-gray-mid)" },
                                  children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "p",
                                      {
                                        className: "text-sm leading-relaxed mb-3",
                                        style: { color: "var(--ew-text-lt)" },
                                        children: day.desc
                                      }
                                    ),
                                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-xs", children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "span",
                                        {
                                          className: "font-medium",
                                          style: { color: "var(--ew-text)" },
                                          children: "Meals:"
                                        }
                                      ),
                                      ["Breakfast", "Lunch", "Dinner"].map(
                                        (meal, mi) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                          "span",
                                          {
                                            className: "px-2 py-0.5 rounded-full font-medium",
                                            style: day.meals[mi] ? {
                                              backgroundColor: "var(--ew-orange-lt)",
                                              color: "var(--ew-orange)"
                                            } : {
                                              backgroundColor: "var(--ew-gray-lt)",
                                              color: "var(--ew-gray-dark)"
                                            },
                                            children: meal
                                          },
                                          meal
                                        )
                                      )
                                    ] })
                                  ]
                                }
                              )
                            }
                          ) })
                        ]
                      },
                      `day-${i + 1}`
                    )) })
                  ]
                },
                "itinerary"
              ),
              activeTab === "Inclusions" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-5", children: "Inclusions & Exclusions" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-8", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "h3",
                          {
                            className: "font-bold text-sm mb-3 flex items-center gap-2",
                            style: { color: "var(--ew-green)" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 16 }),
                              " What's Included"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
                          "Accommodation on trek (tent / guesthouse)",
                          "All meals on the trail (breakfast, lunch & dinner)",
                          "NCISM-certified mountain guide",
                          "Forest department permits & entry fees",
                          "First-aid kit & emergency oxygen cylinder",
                          "Safety & rescue equipment",
                          "Trek completion certificate",
                          "Campfire at campsites"
                        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "li",
                          {
                            className: "flex items-start gap-2 text-sm",
                            style: { color: "var(--ew-text-lt)" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                CircleCheck,
                                {
                                  size: 15,
                                  className: "flex-shrink-0 mt-0.5",
                                  style: { color: "var(--ew-green)" }
                                }
                              ),
                              item
                            ]
                          },
                          item
                        )) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "h3",
                          {
                            className: "font-bold text-sm mb-3 flex items-center gap-2",
                            style: { color: "var(--ew-red)" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 16 }),
                              " What's Not Included"
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: [
                          "Transport to / from base camp",
                          "Personal trekking gear & clothing",
                          "Travel insurance (available as add-on)",
                          "Tips & gratuities for staff",
                          "Personal expenses (snacks, bottled water, etc.)",
                          "Meals outside of trek schedule",
                          "Medical evacuation charges"
                        ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "li",
                          {
                            className: "flex items-start gap-2 text-sm",
                            style: { color: "var(--ew-text-lt)" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                CircleX,
                                {
                                  size: 15,
                                  className: "flex-shrink-0 mt-0.5",
                                  style: { color: "var(--ew-red)" }
                                }
                              ),
                              item
                            ]
                          },
                          item
                        )) })
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "mt-6 p-4 rounded-xl text-sm",
                        style: {
                          backgroundColor: "var(--ew-orange-lt)",
                          borderLeft: "4px solid var(--ew-orange)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { style: { color: "var(--ew-text)" }, children: "Cancellation Policy:" }),
                          " ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-text-lt)" }, children: "Full refund 30+ days before trek. 50% refund 15–29 days before. No refund within 7 days of start date." })
                        ]
                      }
                    )
                  ]
                },
                "inclusions"
              ),
              activeTab === "Photos" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-5", children: "Photos & Videos" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8", children: trek.images.map((img, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setLightboxIndex(i),
                        className: "relative overflow-hidden rounded-xl group aspect-video",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: img.replace("w=1200", "w=400"),
                              alt: `${trek.name} view ${i + 1}`,
                              loading: "lazy",
                              className: "w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-200 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            Share2,
                            {
                              size: 22,
                              className: "text-white opacity-0 group-hover:opacity-100 transition-opacity"
                            }
                          ) })
                        ]
                      },
                      img
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-bold text-base mb-3",
                        style: { color: "var(--ew-text)" },
                        children: "Trek Videos"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                      {
                        id: "Rz5g2-_Gu1c",
                        title: `${trek.name} — Full Trek Experience`
                      },
                      {
                        id: "ypnRIHdlGE8",
                        title: `${trek.name} — Highlights & Tips`
                      }
                    ].map((v) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: `https://www.youtube.com/watch?v=${v.id}`,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        className: "group relative block rounded-xl overflow-hidden",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: trek.image,
                              alt: v.title,
                              className: "w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-black/45 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "div",
                            {
                              className: "w-14 h-14 rounded-full flex items-center justify-center shadow-xl",
                              style: { backgroundColor: "var(--ew-red)" },
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0 h-0 border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent border-l-[16px] border-l-white ml-1" })
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "absolute bottom-3 left-3 right-3 text-white text-xs font-medium text-shadow", children: v.title })
                        ]
                      },
                      v.id
                    )) })
                  ]
                },
                "photos"
              ),
              activeTab === "Map" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-5", children: "Trek Map & Altitude Profile" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "rounded-xl overflow-hidden mb-6 flex items-center justify-center",
                        style: {
                          aspectRatio: "16/9",
                          backgroundColor: "var(--ew-gray-lt)",
                          border: "1px solid var(--ew-gray-mid)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center p-8", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            MapPin,
                            {
                              size: 40,
                              className: "mx-auto mb-3",
                              style: { color: "var(--ew-orange)" }
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: "font-bold mb-1",
                              style: { color: "var(--ew-text)" },
                              children: [
                                "Trail Map — ",
                                trek.name
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: "text-sm mb-4",
                              style: { color: "var(--ew-gray-dark)" },
                              children: [
                                "Starting point: ",
                                trek.startPoint
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "a",
                            {
                              href: `https://maps.google.com/maps?q=${encodeURIComponent(`${trek.name} trek route India`)}`,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className: "btn-primary text-sm",
                              children: "Open in Google Maps"
                            }
                          )
                        ] })
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "h3",
                      {
                        className: "font-bold text-base mb-3",
                        style: { color: "var(--ew-text)" },
                        children: "Altitude Profile"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl p-4",
                        style: { backgroundColor: "var(--ew-gray-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative", style: { height: 100 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "svg",
                            {
                              width: "100%",
                              height: "100%",
                              viewBox: `0 0 ${trek.duration * 60} 100`,
                              preserveAspectRatio: "none",
                              role: "img",
                              "aria-label": `Altitude profile for ${trek.name}`,
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("defs", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "linearGradient",
                                  {
                                    id: "altGrad",
                                    x1: "0",
                                    y1: "0",
                                    x2: "0",
                                    y2: "1",
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "stop",
                                        {
                                          offset: "0%",
                                          stopColor: "var(--ew-orange)",
                                          stopOpacity: "0.5"
                                        }
                                      ),
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "stop",
                                        {
                                          offset: "100%",
                                          stopColor: "var(--ew-orange)",
                                          stopOpacity: "0.05"
                                        }
                                      )
                                    ]
                                  }
                                ) }),
                                (() => {
                                  const pts = Array.from(
                                    { length: trek.duration },
                                    (_, i) => {
                                      const base = Math.round(trek.altitude * 0.3);
                                      const peak = trek.altitude;
                                      const half = trek.duration / 2;
                                      const alt = i <= half ? base + (peak - base) / half * i : peak - (peak - base) / half * (i - half);
                                      const x = i * 60 + 30;
                                      const y = 100 - Math.round(alt / peak * 88) - 5;
                                      return `${x},${y}`;
                                    }
                                  );
                                  const first = pts[0].split(",");
                                  const last = pts[pts.length - 1].split(",");
                                  const polyline = pts.join(" ");
                                  const area = `${first[0]},100 ${polyline} ${last[0]},100`;
                                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                                    /* @__PURE__ */ jsxRuntimeExports.jsx("polygon", { points: area, fill: "url(#altGrad)" }),
                                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                                      "polyline",
                                      {
                                        points: polyline,
                                        fill: "none",
                                        stroke: "var(--ew-orange)",
                                        strokeWidth: "2.5",
                                        strokeLinejoin: "round"
                                      }
                                    ),
                                    pts.map((pt) => {
                                      const [x, y] = pt.split(",").map(Number);
                                      return /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "circle",
                                        {
                                          cx: x,
                                          cy: y,
                                          r: "4",
                                          fill: "var(--ew-red)"
                                        },
                                        `pt-${x}-${y}`
                                      );
                                    })
                                  ] });
                                })()
                              ]
                            }
                          ) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex justify-between text-[11px] mt-1",
                              style: { color: "var(--ew-gray-dark)" },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                  "Base: ~",
                                  Math.round(trek.altitude * 0.3).toLocaleString(),
                                  "m"
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                                  "Max: ",
                                  trek.altitude.toLocaleString(),
                                  "m"
                                ] })
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 mt-2 overflow-x-auto", children: Array.from({ length: trek.duration }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "flex-1 text-center text-[10px] font-medium min-w-0",
                              style: { color: "var(--ew-red)" },
                              children: [
                                "D",
                                i + 1
                              ]
                            },
                            `day-label-${i + 1}`
                          )) })
                        ]
                      }
                    )
                  ]
                },
                "map"
              ),
              activeTab === "Gear List" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-6", children: "Complete Gear List" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6", children: GEAR_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "h3",
                        {
                          className: "font-bold text-sm mb-3 flex items-center gap-2",
                          style: { color: "var(--ew-text)" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: cat.icon }),
                            cat.label
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-1.5", children: cat.items.map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "li",
                        {
                          className: "flex items-center gap-2 text-sm",
                          style: { color: "var(--ew-text-lt)" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "w-4 h-4 rounded flex-shrink-0",
                                style: {
                                  border: "1.5px solid var(--ew-gray-mid)"
                                }
                              }
                            ),
                            item
                          ]
                        },
                        item
                      )) })
                    ] }, cat.label)) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl p-4",
                        style: {
                          backgroundColor: "var(--ew-orange-lt)",
                          border: "1px solid var(--ew-orange)"
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "font-bold text-sm mb-3",
                              style: { color: "var(--ew-text)" },
                              children: "🏕️ Rent Equipment from ₹200/day"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-3 gap-2 mb-3", children: [
                            { item: "Trekking Poles", price: "₹150/day" },
                            { item: "Sleeping Bag", price: "₹200/day" },
                            { item: "Crampons", price: "₹100/day" },
                            { item: "Gaiters", price: "₹80/day" },
                            { item: "Backpack 50L", price: "₹200/day" },
                            { item: "Rain Jacket", price: "₹120/day" }
                          ].map((g) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "bg-white rounded-lg p-2 text-center",
                              style: { border: "1px solid var(--ew-gray-mid)" },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "p",
                                  {
                                    className: "text-[11px] font-medium",
                                    style: { color: "var(--ew-text)" },
                                    children: g.item
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "p",
                                  {
                                    className: "text-[12px] font-bold",
                                    style: { color: "var(--ew-orange)" },
                                    children: g.price
                                  }
                                )
                              ]
                            },
                            g.item
                          )) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              className: "btn-primary text-sm",
                              "data-ocid": "trek_detail.rent_equipment_button",
                              children: "Rent Equipment — Book Now"
                            }
                          )
                        ]
                      }
                    )
                  ]
                },
                "gear"
              ),
              activeTab === "Reviews" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card space-y-6",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title", children: "Reviews & Ratings" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "flex flex-col sm:flex-row gap-6 items-start rounded-xl p-5",
                        style: { backgroundColor: "var(--ew-gray-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: "text-5xl font-bold",
                                style: { color: "var(--ew-text)" },
                                children: trek.rating
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center my-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: trek.rating, size: 18 }) }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "p",
                              {
                                className: "text-xs",
                                style: { color: "var(--ew-gray-dark)" },
                                children: [
                                  trek.reviewCount,
                                  " reviews"
                                ]
                              }
                            )
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 w-full space-y-1.5", children: [5, 4, 3, 2, 1].map((star) => {
                            const pct = star === 5 ? 72 : star === 4 ? 20 : star === 3 ? 6 : 1;
                            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "div",
                              {
                                className: "flex items-center gap-3 text-sm",
                                children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-xs w-3",
                                      style: { color: "var(--ew-gray-dark)" },
                                      children: star
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    Star,
                                    {
                                      size: 11,
                                      style: { color: "var(--ew-gold)" },
                                      className: "fill-[var(--ew-gold)]"
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "div",
                                    {
                                      className: "flex-1 rounded-full h-2",
                                      style: { backgroundColor: "var(--ew-gray-mid)" },
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        "div",
                                        {
                                          className: "h-2 rounded-full",
                                          style: {
                                            width: `${pct}%`,
                                            backgroundColor: "var(--ew-orange)"
                                          }
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                    "span",
                                    {
                                      className: "text-[11px] w-8",
                                      style: { color: "var(--ew-gray-dark)" },
                                      children: [
                                        pct,
                                        "%"
                                      ]
                                    }
                                  )
                                ]
                              },
                              star
                            );
                          }) })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: REVIEWS.map((r, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "rounded-xl p-4",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": `trek_detail.review.${i + 1}`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "img",
                            {
                              src: r.avatar,
                              alt: r.name,
                              className: "w-10 h-10 rounded-full object-cover flex-shrink-0"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2 mb-1", children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "p",
                                  {
                                    className: "font-semibold text-sm",
                                    style: { color: "var(--ew-text)" },
                                    children: r.name
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "p",
                                  {
                                    className: "text-xs",
                                    style: { color: "var(--ew-gray-dark)" },
                                    children: [
                                      r.city,
                                      " · ",
                                      r.date
                                    ]
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(StarRow, { rating: r.rating, size: 13 }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "text-[11px] px-2 py-0.5 rounded-full font-medium",
                                    style: {
                                      backgroundColor: "var(--ew-red-lt)",
                                      color: "var(--ew-red)"
                                    },
                                    children: r.batch
                                  }
                                )
                              ] })
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "p",
                              {
                                className: "text-sm leading-relaxed",
                                style: { color: "var(--ew-text-lt)" },
                                children: r.text
                              }
                            )
                          ] })
                        ] })
                      },
                      r.name
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "border-t pt-5",
                        style: { borderColor: "var(--ew-gray-mid)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "h3",
                            {
                              className: "font-bold text-base mb-4",
                              style: { color: "var(--ew-text)" },
                              children: "Write a Review"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "form",
                            {
                              className: "space-y-3",
                              onSubmit: (e) => e.preventDefault(),
                              "data-ocid": "trek_detail.review_form",
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "input",
                                    {
                                      type: "text",
                                      placeholder: "Your Name",
                                      required: true,
                                      className: "rounded-lg px-3 py-2.5 text-sm focus:outline-none",
                                      style: {
                                        border: "1px solid var(--ew-gray-mid)",
                                        color: "var(--ew-text)"
                                      },
                                      "data-ocid": "trek_detail.review.name.input"
                                    }
                                  ),
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "input",
                                    {
                                      type: "email",
                                      placeholder: "Email Address",
                                      required: true,
                                      className: "rounded-lg px-3 py-2.5 text-sm focus:outline-none",
                                      style: {
                                        border: "1px solid var(--ew-gray-mid)",
                                        color: "var(--ew-text)"
                                      },
                                      "data-ocid": "trek_detail.review.email.input"
                                    }
                                  )
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "span",
                                    {
                                      className: "text-sm font-medium",
                                      style: { color: "var(--ew-text)" },
                                      children: "Rating:"
                                    }
                                  ),
                                  [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                                    "button",
                                    {
                                      type: "button",
                                      onMouseEnter: () => setHoverRating(s),
                                      onMouseLeave: () => setHoverRating(0),
                                      onClick: () => setReviewRating(s),
                                      "aria-label": `Rate ${s} stars`,
                                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                        Star,
                                        {
                                          size: 22,
                                          style: { color: "var(--ew-gold)" },
                                          className: s <= (hoverRating || reviewRating) ? "fill-[var(--ew-gold)]" : "fill-none"
                                        }
                                      )
                                    },
                                    s
                                  ))
                                ] }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "textarea",
                                  {
                                    placeholder: "Share your trek experience...",
                                    rows: 4,
                                    required: true,
                                    className: "w-full rounded-lg px-3 py-2.5 text-sm focus:outline-none resize-none",
                                    style: {
                                      border: "1px solid var(--ew-gray-mid)",
                                      color: "var(--ew-text)"
                                    },
                                    "data-ocid": "trek_detail.review.textarea"
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "submit",
                                    className: "btn-secondary text-sm",
                                    "data-ocid": "trek_detail.review.submit_button",
                                    children: "Submit Review"
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ]
                },
                "reviews"
              ),
              activeTab === "FAQs" && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  className: "bg-white rounded-2xl p-6 shadow-card",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-5", children: "Frequently Asked Questions" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: FAQS.map((faq, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl overflow-hidden",
                        style: { border: "1px solid var(--ew-gray-mid)" },
                        "data-ocid": `trek_detail.faq.${i + 1}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "button",
                            {
                              type: "button",
                              onClick: () => setOpenFaq(openFaq === i ? null : i),
                              className: "w-full flex items-center justify-between p-4 text-left",
                              style: {
                                backgroundColor: openFaq === i ? "var(--ew-red-lt)" : "#fff"
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "font-semibold text-sm pr-4",
                                    style: {
                                      color: openFaq === i ? "var(--ew-red)" : "var(--ew-text)"
                                    },
                                    children: faq.q
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  ChevronRight,
                                  {
                                    size: 18,
                                    style: {
                                      color: "var(--ew-gray-dark)",
                                      transform: openFaq === i ? "rotate(90deg)" : "none",
                                      transition: "transform 0.2s",
                                      flexShrink: 0
                                    }
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: openFaq === i && /* @__PURE__ */ jsxRuntimeExports.jsx(
                            motion.div,
                            {
                              initial: { height: 0, opacity: 0 },
                              animate: { height: "auto", opacity: 1 },
                              exit: { height: 0, opacity: 0 },
                              transition: { duration: 0.22 },
                              className: "overflow-hidden",
                              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "p",
                                {
                                  className: "px-4 pb-4 text-sm leading-relaxed border-t",
                                  style: {
                                    color: "var(--ew-text-lt)",
                                    borderColor: "var(--ew-gray-mid)"
                                  },
                                  children: faq.a
                                }
                              )
                            }
                          ) })
                        ]
                      },
                      faq.q
                    )) })
                  ]
                },
                "faqs"
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "sticky top-36", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "bg-white rounded-2xl shadow-elevated overflow-hidden",
                style: { border: "1px solid var(--ew-gray-mid)" },
                "data-ocid": "trek_detail.booking_sidebar",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-5 py-4",
                      style: { backgroundColor: "var(--ew-red)", color: "#fff" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-xs font-medium",
                            style: { color: "rgba(255,255,255,0.75)" },
                            children: "Starting from"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-2", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "span",
                            {
                              className: "text-3xl font-bold",
                              style: { color: "var(--ew-orange)" },
                              children: [
                                "₹",
                                trek.price.toLocaleString("en-IN")
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "text-sm mb-0.5",
                              style: { color: "rgba(255,255,255,0.75)" },
                              children: "/ person"
                            }
                          )
                        ] })
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-5 space-y-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
                      {
                        label: "Duration",
                        value: `${trek.duration}D`,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 })
                      },
                      {
                        label: "Difficulty",
                        value: trek.difficulty.split("-")[0],
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { size: 14 })
                      },
                      {
                        label: "Altitude",
                        value: `${Math.round(trek.altitude / 100) * 100}m`,
                        icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Mountain, { size: 14 })
                      }
                    ].map(({ label, value, icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-lg py-2",
                        style: { backgroundColor: "var(--ew-gray-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "span",
                            {
                              className: "flex justify-center mb-0.5",
                              style: { color: "var(--ew-red)" },
                              children: icon
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-[10px]",
                              style: { color: "var(--ew-gray-dark)" },
                              children: label
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-xs font-bold",
                              style: { color: "var(--ew-text)" },
                              children: value
                            }
                          )
                        ]
                      },
                      label
                    )) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "trek-date",
                          className: "text-xs font-semibold block mb-1",
                          style: { color: "var(--ew-text)" },
                          children: "Select Batch Date"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-1.5 mb-2", children: [
                        { label: "15 May – 22 May", slots: 4 },
                        { label: "1 Jun – 8 Jun", slots: 8 },
                        { label: "20 Jun – 27 Jun", slots: 2 },
                        { label: "10 Jul – 17 Jul", slots: 0 }
                      ].map((batch) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          disabled: batch.slots === 0,
                          className: "text-[11px] rounded-lg px-2 py-1.5 text-left transition-all",
                          style: batch.slots === 0 ? {
                            backgroundColor: "var(--ew-gray-lt)",
                            color: "var(--ew-gray-dark)",
                            textDecoration: "line-through"
                          } : batch.slots <= 3 ? {
                            backgroundColor: "var(--ew-red-lt)",
                            color: "var(--ew-red)",
                            border: "1px solid var(--ew-red)"
                          } : {
                            backgroundColor: "#e8f5e9",
                            color: "var(--ew-green)",
                            border: "1px solid var(--ew-green)"
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "block font-medium", children: batch.label }),
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: batch.slots === 0 ? "FULL" : `${batch.slots} spots left` })
                          ]
                        },
                        batch.label
                      )) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: "group-size-display",
                          className: "text-xs font-semibold block mb-1",
                          style: { color: "var(--ew-text)" },
                          children: "Group Size"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => setGroupSize((n) => Math.max(1, n - 1)),
                            className: "w-9 h-9 rounded-full flex items-center justify-center font-bold transition-colors",
                            style: {
                              backgroundColor: "var(--ew-red)",
                              color: "#fff"
                            },
                            "aria-label": "Decrease group size",
                            "data-ocid": "trek_detail.group_size.decrement",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { size: 16 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            id: "group-size-display",
                            className: "text-xl font-bold w-8 text-center",
                            style: { color: "var(--ew-text)" },
                            children: groupSize
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            onClick: () => setGroupSize((n) => Math.min(12, n + 1)),
                            className: "w-9 h-9 rounded-full flex items-center justify-center font-bold transition-colors",
                            style: {
                              backgroundColor: "var(--ew-red)",
                              color: "#fff"
                            },
                            "aria-label": "Increase group size",
                            "data-ocid": "trek_detail.group_size.increment",
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 16 })
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-xs",
                            style: { color: "var(--ew-gray-dark)" },
                            children: "persons (max 12)"
                          }
                        )
                      ] })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "text-xs font-semibold mb-2",
                          style: { color: "var(--ew-text)" },
                          children: "Add-ons"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5", children: [
                        {
                          key: "insurance",
                          label: "Travel Insurance",
                          price: 500
                        },
                        {
                          key: "porter",
                          label: "Personal Porter",
                          price: 1500
                        },
                        {
                          key: "transport",
                          label: "Base Camp Transport",
                          price: 2e3
                        }
                      ].map(({ key, label, price }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "label",
                        {
                          className: "flex items-center gap-2 cursor-pointer rounded-lg px-3 py-2 transition-colors",
                          style: {
                            backgroundColor: addOns[key] ? "var(--ew-orange-lt)" : "var(--ew-gray-lt)",
                            border: `1px solid ${addOns[key] ? "var(--ew-orange)" : "var(--ew-gray-mid)"}`
                          },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "input",
                              {
                                type: "checkbox",
                                checked: addOns[key],
                                onChange: (e) => setAddOns((prev) => ({
                                  ...prev,
                                  [key]: e.target.checked
                                })),
                                className: "w-3.5 h-3.5",
                                "data-ocid": `trek_detail.addon.${key}`
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: "flex-1 text-xs font-medium",
                                style: { color: "var(--ew-text)" },
                                children: label
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs(
                              "span",
                              {
                                className: "text-xs font-bold",
                                style: { color: "var(--ew-orange)" },
                                children: [
                                  "+₹",
                                  price.toLocaleString("en-IN")
                                ]
                              }
                            )
                          ]
                        },
                        key
                      )) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl p-3 space-y-1.5 text-sm",
                        style: { backgroundColor: "var(--ew-gray-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text-lt)" }, children: [
                              "Base (₹",
                              trek.price.toLocaleString(),
                              " × ",
                              groupSize,
                              ")"
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text)" }, children: [
                              "₹",
                              baseTotal.toLocaleString("en-IN")
                            ] })
                          ] }),
                          addOns.insurance && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text-lt)" }, children: [
                              "Travel Insurance × ",
                              groupSize
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text)" }, children: [
                              "₹",
                              (500 * groupSize).toLocaleString("en-IN")
                            ] })
                          ] }),
                          addOns.porter && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text-lt)" }, children: [
                              "Porter × ",
                              groupSize
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text)" }, children: [
                              "₹",
                              (1500 * groupSize).toLocaleString("en-IN")
                            ] })
                          ] }),
                          addOns.transport && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text-lt)" }, children: [
                              "Transport × ",
                              groupSize
                            ] }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text)" }, children: [
                              "₹",
                              (2e3 * groupSize).toLocaleString("en-IN")
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex justify-between font-bold pt-1.5 border-t",
                              style: { borderColor: "var(--ew-gray-mid)" },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-text)" }, children: "Total" }),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "span",
                                  {
                                    className: "text-base",
                                    style: { color: "var(--ew-orange)" },
                                    children: [
                                      "₹",
                                      grandTotal.toLocaleString("en-IN")
                                    ]
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Link,
                        {
                          to: "/book",
                          search: { trek: trek.slug },
                          className: "btn-primary w-full justify-center text-sm",
                          style: { borderRadius: "0.5rem" },
                          "data-ocid": "trek_detail.book_button",
                          children: "Book Now"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          className: "btn-secondary w-full justify-center text-sm",
                          style: { borderRadius: "0.5rem" },
                          "data-ocid": "trek_detail.query_button",
                          children: "Send Inquiry"
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: "tel:+918000000000",
                        className: "flex items-center justify-center gap-2 text-sm font-semibold transition-colors",
                        style: { color: "var(--ew-red)" },
                        "data-ocid": "trek_detail.call_button",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 15 }),
                          "Call Expert: +91 80000 00000"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-xs font-medium",
                          style: { color: "var(--ew-gray-dark)" },
                          children: "Share:"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: `https://wa.me/919999999999?text=Check%20out%20${encodeURIComponent(trek.name)}%20on%20EternaWings!%20${encodeURIComponent(window.location.href)}`,
                          target: "_blank",
                          rel: "noopener noreferrer",
                          className: "flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full transition-colors",
                          style: { backgroundColor: "#e8f5e9", color: "#2E7D32" },
                          "data-ocid": "trek_detail.whatsapp_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 12 }),
                            " WhatsApp"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: handleCopy,
                          className: "flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-full transition-colors",
                          style: {
                            backgroundColor: copied ? "#e8f5e9" : "var(--ew-gray-lt)",
                            color: copied ? "#2E7D32" : "var(--ew-text)",
                            border: "1px solid var(--ew-gray-mid)"
                          },
                          "data-ocid": "trek_detail.copy_link_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 12 }),
                            " ",
                            copied ? "Copied!" : "Copy Link"
                          ]
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "rounded-xl px-3 py-2 text-xs text-center",
                        style: { backgroundColor: "var(--ew-gray-lt)" },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: "font-medium mb-1",
                              style: { color: "var(--ew-text-lt)" },
                              children: [
                                "💳 EMI from ₹",
                                Math.round(trek.price / 3).toLocaleString("en-IN"),
                                "/month"
                              ]
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "div",
                            {
                              className: "flex items-center justify-center gap-1.5",
                              style: { color: "var(--ew-green)" },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 11 }),
                                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: "100% Secure Payment" })
                              ]
                            }
                          )
                        ]
                      }
                    )
                  ] })
                ]
              }
            ) }) })
          ] }),
          related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "mt-14",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "section-title mb-6", children: "You Might Also Like" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5", children: related.map((t, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(TrekCard, { trek: t, index: i }, t.id)) })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center gap-3 px-4 py-3 shadow-elevated",
            style: {
              backgroundColor: "#fff",
              borderTop: "1px solid var(--ew-gray-mid)"
            },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px]", style: { color: "var(--ew-gray-dark)" }, children: "Starting from" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "p",
                  {
                    className: "font-bold text-lg leading-none",
                    style: { color: "var(--ew-orange)" },
                    children: [
                      "₹",
                      trek.price.toLocaleString("en-IN")
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/book",
                  search: { trek: trek.slug },
                  className: "btn-primary text-sm",
                  style: { borderRadius: "0.5rem", padding: "0.625rem 1.25rem" },
                  "data-ocid": "trek_detail.mobile_book_button",
                  children: "Book Now"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Link,
                {
                  to: "/treks",
                  className: "flex items-center justify-center w-10 h-10 rounded-lg",
                  style: {
                    border: "1px solid var(--ew-gray-mid)",
                    color: "var(--ew-text)"
                  },
                  "aria-label": "Back to treks",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 18 })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: lightboxIndex !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
            className: "fixed inset-0 z-[200] flex items-center justify-center bg-black/90",
            onClick: () => setLightboxIndex(null),
            "data-ocid": "trek_detail.lightbox",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center",
                  style: { backgroundColor: "rgba(255,255,255,0.15)" },
                  onClick: () => setLightboxIndex(null),
                  "aria-label": "Close lightbox",
                  "data-ocid": "trek_detail.lightbox.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { size: 22, className: "text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center",
                  style: { backgroundColor: "rgba(255,255,255,0.15)" },
                  onClick: (e) => {
                    e.stopPropagation();
                    setLightboxIndex(
                      (i) => ((i ?? 0) - 1 + trek.images.length) % trek.images.length
                    );
                  },
                  "aria-label": "Previous image",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 22, className: "text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.img,
                {
                  src: trek.images[lightboxIndex],
                  alt: `${trek.name} — full view ${lightboxIndex + 1}`,
                  className: "max-w-[90vw] max-h-[85vh] object-contain rounded-xl shadow-2xl",
                  initial: { scale: 0.92, opacity: 0 },
                  animate: { scale: 1, opacity: 1 },
                  exit: { scale: 0.92, opacity: 0 },
                  onClick: (e) => e.stopPropagation()
                },
                lightboxIndex
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  className: "absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center",
                  style: { backgroundColor: "rgba(255,255,255,0.15)" },
                  onClick: (e) => {
                    e.stopPropagation();
                    setLightboxIndex((i) => ((i ?? 0) + 1) % trek.images.length);
                  },
                  "aria-label": "Next image",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 22, className: "text-white" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "absolute bottom-4 text-white text-sm", children: [
                lightboxIndex + 1,
                " / ",
                trek.images.length
              ] })
            ]
          }
        ) })
      ]
    }
  );
}
export {
  TrekDetailPage as default
};
