import { r as reactExports, j as jsxRuntimeExports, m as motion, X } from "./index-CVpO5Vbp.js";
import { C as ChevronLeft } from "./chevron-left-D51SegBx.js";
import { C as ChevronRight } from "./chevron-right-DCmt2IX1.js";
import { D as Download } from "./download-Ds3saAnz.js";
import { S as Share2 } from "./share-2-pwnbAq2C.js";
const GALLERY_ITEMS = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    title: "Roopkund Skeleton Lake",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    title: "Valley of Flowers",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
    title: "Kedarnath Temple",
    category: "Yatras",
    credit: "Unsplash"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800&q=80",
    title: "Tungnath Temple Snow",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    title: "Har Ki Dun Valley",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    title: "Brahmatal Frozen Lake",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1556296240-b6b6e89c0f9f?w=800&q=80",
    title: "Triund Ridge Camp",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=800&q=80",
    title: "Hampta Pass Crossing",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=80",
    title: "Chandratal Moon Lake",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=800&q=80",
    title: "Bhrigu Lake Reflection",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    title: "Himalayan Sunrise",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    title: "Rupin Pass Snow Wall",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 13,
    src: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
    title: "Bali Pass Trail",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 14,
    src: "https://images.unsplash.com/photo-1579830341096-723952f0b92a?w=800&q=80",
    title: "Nanda Devi View",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 15,
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    title: "Forest Trail Morning",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 16,
    src: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&q=80",
    title: "Kedarkantha Summit",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 17,
    src: "https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=800&q=80",
    title: "Dayara Bugyal Meadow",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 18,
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80",
    title: "Pin Parvati Pass",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 19,
    src: "https://images.unsplash.com/photo-1521336575822-6da63fb45455?w=800&q=80",
    title: "Kheerganga Hot Spring",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 20,
    src: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=800&q=80",
    title: "Sar Pass Trek",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 21,
    src: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80",
    title: "Friendship Peak Summit",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 22,
    src: "https://images.unsplash.com/photo-1553481187-be93c21490a9?w=800&q=80",
    title: "Deo Tibba Basecamp",
    category: "Campsites",
    credit: "Unsplash"
  },
  {
    id: 23,
    src: "https://images.unsplash.com/photo-1578894381163-e72c17f2d45f?w=800&q=80",
    title: "Bara Bhangal Remote Valley",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 24,
    src: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=800&q=80",
    title: "Spiti Valley Landscape",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 25,
    src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=800&q=80",
    title: "Spiti Circuit Trek",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 26,
    src: "https://images.unsplash.com/photo-1518098268026-4e89f1a2cd8e?w=800&q=80",
    title: "Kinnaur Kailash",
    category: "Yatras",
    credit: "Unsplash"
  },
  {
    id: 27,
    src: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80",
    title: "Himalayan Highway",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 28,
    src: "https://images.unsplash.com/photo-1445307806294-bff7f67ff225?w=800&q=80",
    title: "Serolsar Lake Reflections",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 29,
    src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=800&q=80",
    title: "Thamsar Pass Terrain",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 30,
    src: "https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80",
    title: "Kalihani Pass Ridge",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 31,
    src: "https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?w=800&q=80",
    title: "Alpine Forest Trek",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 32,
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    title: "River Valley View",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 33,
    src: "https://images.unsplash.com/photo-1605540436563-5bca919ae766?w=800&q=80",
    title: "Kuari Pass Panorama",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 34,
    src: "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=800&q=80",
    title: "Deoriatal Sunrise",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 35,
    src: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?w=800&q=80",
    title: "Pangarchulla Summit View",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 36,
    src: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=800&q=80",
    title: "Kedartal Glacial Tarn",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 37,
    src: "https://images.unsplash.com/photo-1508193638397-1c4234db14d8?w=800&q=80",
    title: "Kafni Glacier Trek",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 38,
    src: "https://images.unsplash.com/photo-1526772662000-3f88f10405ff?w=800&q=80",
    title: "Milam Glacier Path",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 39,
    src: "https://images.unsplash.com/photo-1486295618897-71ec6c89f2e1?w=800&q=80",
    title: "Camp Under Stars",
    category: "Campsites",
    credit: "Unsplash"
  },
  {
    id: 40,
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    title: "Morning Mist Valley",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 41,
    src: "https://images.unsplash.com/photo-1589182337358-2cb63099350c?w=800&q=80",
    title: "Auden's Col Glacier",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 42,
    src: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80",
    title: "Rhododendron Forest",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 43,
    src: "https://images.unsplash.com/photo-1524673450801-b5aa9b621b76?w=800&q=80",
    title: "Beas Kund Lake",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 44,
    src: "https://images.unsplash.com/photo-1553481187-be93c21490a9?w=800&q=80",
    title: "High Altitude Camp",
    category: "Campsites",
    credit: "Unsplash"
  },
  {
    id: 45,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    title: "Snow Bridge Crossing",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 46,
    src: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=800&q=80",
    title: "Winter Campsite",
    category: "Campsites",
    credit: "Unsplash"
  },
  {
    id: 47,
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    title: "Wildflower Meadow",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 48,
    src: "https://images.unsplash.com/photo-1590523741831-ab7e8b8f9c7f?w=800&q=80",
    title: "Blue Lake at Dusk",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 49,
    src: "https://images.unsplash.com/photo-1473445730015-841f29a9490b?w=800&q=80",
    title: "Snow Covered Temple",
    category: "Yatras",
    credit: "Unsplash"
  },
  {
    id: 50,
    src: "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800&q=80",
    title: "Golden Hour Peaks",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 51,
    src: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
    title: "Snow Field Trek",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 52,
    src: "https://images.unsplash.com/photo-1536086759-b94ed3e9e35a?w=800&q=80",
    title: "Spiti Monastery",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 53,
    src: "https://images.unsplash.com/photo-1579830341096-723952f0b92a?w=800&q=80",
    title: "Himalayan Wildlife Zone",
    category: "Uttarakhand",
    credit: "Unsplash"
  },
  {
    id: 54,
    src: "https://images.unsplash.com/photo-1486870591958-9b9d0d1dda99?w=800&q=80",
    title: "Summit Dawn Light",
    category: "Sunrises",
    credit: "Unsplash"
  },
  {
    id: 55,
    src: "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?w=800&q=80",
    title: "Desert Mountain Landscape",
    category: "Himachal",
    credit: "Unsplash"
  },
  {
    id: 56,
    src: "https://images.unsplash.com/photo-1553789269-c1ae659cef44?w=800&q=80",
    title: "Sacred Himalayan Lake",
    category: "Yatras",
    credit: "Unsplash"
  },
  {
    id: 57,
    src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=800&q=80",
    title: "Alpine Meadow Evening",
    category: "Campsites",
    credit: "Unsplash"
  },
  {
    id: 58,
    src: "https://images.unsplash.com/photo-1542224566-6e85f2e6772f?w=800&q=80",
    title: "Trek Through Pine Forest",
    category: "Treks",
    credit: "Unsplash"
  },
  {
    id: 59,
    src: "https://images.unsplash.com/photo-1589182337358-2cb63099350c?w=800&q=80",
    title: "Icefield Traverse",
    category: "Snow",
    credit: "Unsplash"
  },
  {
    id: 60,
    src: "https://images.unsplash.com/photo-1609766418204-94aaeaf0f4b7?w=800&q=80",
    title: "Himalayan Morning Glow",
    category: "Sunrises",
    credit: "Unsplash"
  }
];
const GALLERY_CATEGORIES = [
  "All",
  "Uttarakhand",
  "Himachal",
  "Treks",
  "Yatras",
  "Campsites",
  "Sunrises",
  "Snow"
];
function GalleryPage() {
  const [activeCategory, setActiveCategory] = reactExports.useState("All");
  const [lightbox, setLightbox] = reactExports.useState(null);
  const filtered = activeCategory === "All" ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === activeCategory);
  const lightboxIndex = lightbox ? filtered.findIndex((g) => g.id === lightbox.id) : -1;
  const navLightbox = (dir) => {
    if (lightboxIndex < 0) return;
    const next = (lightboxIndex + dir + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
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
            className: "py-16 text-center",
            style: {
              background: "var(--ew-white)",
              borderBottom: "1px solid var(--ew-gray-mid)"
            },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "text-xs font-bold uppercase tracking-widest",
                      style: { color: "var(--ew-red)" },
                      children: "Visual Stories"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "section-title mt-2 mx-auto block", children: "Himalayan Gallery" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-sm", style: { color: "var(--ew-text-lt)" }, children: "60+ stunning images from across the Himalayas — Uttarakhand & Himachal Pradesh" })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white py-4 shadow-sm sticky top-16 z-20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 flex flex-wrap gap-2 justify-center", children: GALLERY_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => setActiveCategory(cat),
            className: "px-4 py-1.5 rounded-full text-sm font-semibold transition-all",
            style: activeCategory === cat ? { background: "var(--ew-red)", color: "#fff" } : {
              background: "var(--ew-gray-lt)",
              color: "var(--ew-text-lt)"
            },
            "data-ocid": `gallery.filter.${cat.toLowerCase().replace(/\s+/g, "_")}`,
            children: cat
          },
          cat
        )) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4", children: filtered.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { delay: Math.min(i * 0.03, 0.6) },
            className: "break-inside-avoid",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                className: "w-full text-left group relative rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all",
                onClick: () => setLightbox(item),
                "data-ocid": `gallery.item.${i + 1}`,
                "aria-label": `View ${item.title}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: item.src,
                      alt: item.title,
                      loading: "lazy",
                      className: "w-full h-auto group-hover:scale-105 transition-transform duration-500"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                      style: { background: "rgba(192,0,28,0.65)" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-3xl mb-2", children: "⛶" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-bold text-sm px-3 text-center", children: item.title }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/70 text-xs mt-0.5", children: item.credit })
                      ]
                    }
                  )
                ]
              }
            )
          },
          item.id
        )) }) }),
        lightbox && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "dialog",
          {
            open: true,
            className: "fixed inset-0 z-[200] flex items-center justify-center p-4 w-full h-full max-w-none max-h-none border-none",
            style: { background: "rgba(0,0,0,0.92)" },
            "aria-label": "Image lightbox",
            "data-ocid": "gallery.lightbox",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => setLightbox(null),
                  className: "absolute top-4 right-4 text-white rounded-full p-2 transition-colors hover:opacity-80",
                  style: { background: "rgba(255,255,255,0.15)" },
                  "aria-label": "Close lightbox",
                  "data-ocid": "gallery.lightbox.close_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 24 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navLightbox(-1),
                  className: "absolute left-4 top-1/2 -translate-y-1/2 text-white rounded-full p-2 transition-colors hover:opacity-80",
                  style: { background: "rgba(255,255,255,0.15)" },
                  "aria-label": "Previous image",
                  "data-ocid": "gallery.lightbox.prev",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 28 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => navLightbox(1),
                  className: "absolute right-4 top-1/2 -translate-y-1/2 text-white rounded-full p-2 transition-colors hover:opacity-80",
                  style: { background: "rgba(255,255,255,0.15)" },
                  "aria-label": "Next image",
                  "data-ocid": "gallery.lightbox.next",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 28 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl w-full", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: lightbox.src.replace("w=800", "w=1200"),
                    alt: lightbox.title,
                    className: "w-full max-h-[75vh] object-contain rounded-xl"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-white text-center mt-4 flex items-center justify-between px-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold", children: lightbox.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "p",
                      {
                        className: "text-sm mt-0.5",
                        style: { color: "rgba(255,255,255,0.6)" },
                        children: [
                          lightbox.category,
                          " · Photo: ",
                          lightbox.credit
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "a",
                      {
                        href: lightbox.src,
                        download: true,
                        className: "flex items-center gap-1.5 text-sm text-white px-3 py-2 rounded-full transition-colors hover:opacity-80",
                        style: { background: "var(--ew-orange)" },
                        "aria-label": "Download image",
                        "data-ocid": "gallery.lightbox.download",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14 }),
                          " Download"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => navigator.clipboard.writeText(lightbox.src),
                        className: "flex items-center gap-1.5 text-sm text-white px-3 py-2 rounded-full transition-colors hover:opacity-80",
                        style: { background: "rgba(255,255,255,0.15)" },
                        "aria-label": "Share image",
                        "data-ocid": "gallery.lightbox.share",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Share2, { size: 14 }),
                          " Share"
                        ]
                      }
                    )
                  ] })
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}
export {
  GalleryPage as default
};
