import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, m as motion, i as LayoutDashboard, B as BookOpen, L as Link } from "./index-CVpO5Vbp.js";
import { C as Calendar } from "./calendar-CIlstvbH.js";
import { H as Heart } from "./heart-Ds10IZoW.js";
import { U as User } from "./user-BZaQ6dZJ.js";
import { C as CircleX } from "./circle-x-BPXxdWdo.js";
import { D as Download } from "./download-Ds3saAnz.js";
import { S as Star } from "./star-mROHsqVh.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const CircleCheckBig = createLucideIcon("circle-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",
      key: "1xhozi"
    }
  ]
];
const Headphones = createLucideIcon("headphones", __iconNode);
const MOCK_BOOKINGS = [
  {
    id: "EW240512",
    trek: "Roopkund Trek",
    dates: "Sep 15–22, 2024",
    status: "Completed",
    amount: 12e3,
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80",
    location: "Uttarakhand"
  },
  {
    id: "EW250103",
    trek: "Kedarkantha Trek",
    dates: "Dec 20–25, 2025",
    status: "Confirmed",
    amount: 8500,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80",
    location: "Uttarakhand"
  },
  {
    id: "EW250218",
    trek: "Hampta Pass",
    dates: "Jun 12–16, 2025",
    status: "Pending",
    amount: 9500,
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&q=80",
    location: "Himachal Pradesh"
  }
];
const PAST_TREKS = [
  {
    name: "Triund",
    image: "https://images.unsplash.com/photo-1519420573924-65fcd45245f8?w=400&q=80"
  },
  {
    name: "Valley of Flowers",
    image: "https://images.unsplash.com/photo-1444214518-a0e5c3b8b8c4?w=400&q=80"
  },
  {
    name: "Roopkund",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80"
  }
];
const STATUS_CONFIG = {
  Completed: { label: "Completed", color: "var(--ew-green)", bg: "#e8f5e9" },
  Confirmed: {
    label: "Confirmed",
    color: "var(--ew-orange)",
    bg: "var(--ew-orange-lt)"
  },
  Pending: {
    label: "Pending",
    color: "var(--ew-gray-dark)",
    bg: "var(--ew-gray-lt)"
  },
  Cancelled: {
    label: "Cancelled",
    color: "var(--ew-red)",
    bg: "var(--ew-red-lt)"
  }
};
const NAV_ITEMS = [
  { icon: LayoutDashboard, label: "My Bookings", id: "bookings" },
  { icon: Calendar, label: "Upcoming Treks", id: "upcoming" },
  { icon: CircleCheckBig, label: "Past Treks", id: "past" },
  { icon: Heart, label: "Wishlist", id: "wishlist" },
  { icon: User, label: "Profile", id: "profile" },
  { icon: CircleX, label: "Cancellations", id: "cancellations" },
  { icon: Headphones, label: "Support", id: "support" }
];
function DashboardPage() {
  const [activeTab, setActiveTab] = reactExports.useState("bookings");
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pt-20 min-h-screen pb-10",
      style: { background: "var(--ew-gray-lt)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-5xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            className: "mb-6",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg",
                  style: { background: "var(--ew-red)" },
                  children: "R"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h1",
                  {
                    className: "text-2xl font-bold",
                    style: { color: "var(--ew-text)" },
                    children: "My EternaWings Account"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm", style: { color: "var(--ew-gray-dark)" }, children: "Where Every Peak Tells a Story" })
              ] })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "md:col-span-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl shadow-card overflow-hidden", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "px-4 py-3 border-b",
                  style: { borderColor: "var(--ew-gray-mid)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-lg", children: "🏔️" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "font-bold text-sm",
                        style: { color: "var(--ew-red)" },
                        children: "EternaWings"
                      }
                    )
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "p-2", children: NAV_ITEMS.map(({ icon: Icon, label, id }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveTab(id),
                  className: "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-left",
                  style: {
                    background: activeTab === id ? "var(--ew-red-lt)" : "transparent",
                    color: activeTab === id ? "var(--ew-red)" : "var(--ew-text-lt)"
                  },
                  "data-ocid": `dashboard.nav.${id}.tab`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Icon,
                      {
                        size: 16,
                        style: {
                          color: activeTab === id ? "var(--ew-red)" : "var(--ew-gray-dark)"
                        }
                      }
                    ),
                    label
                  ]
                },
                id
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-white rounded-2xl shadow-card p-4 mt-4 space-y-3", children: [
              {
                icon: BookOpen,
                label: "Total Treks",
                value: 3,
                color: "var(--ew-orange)"
              },
              {
                icon: Calendar,
                label: "Upcoming",
                value: 2,
                color: "var(--ew-green)"
              },
              {
                icon: Download,
                label: "Completed",
                value: 1,
                color: "var(--ew-red)"
              }
            ].map(({ icon: Icon, label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "w-9 h-9 rounded-xl flex items-center justify-center",
                  style: { background: "var(--ew-gray-lt)" },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, style: { color } })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-lg font-bold leading-none",
                    style: { color: "var(--ew-text)" },
                    children: value
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs",
                    style: { color: "var(--ew-gray-dark)" },
                    children: label
                  }
                )
              ] })
            ] }, label)) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "md:col-span-3 space-y-4", children: [
            activeTab === "bookings" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl shadow-card overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-5 py-4 border-b flex items-center justify-between",
                      style: { borderColor: "var(--ew-gray-mid)" },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "h2",
                          {
                            className: "font-bold",
                            style: { color: "var(--ew-text)" },
                            children: "Trek Bookings"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/treks",
                            className: "text-sm font-semibold hover:underline",
                            style: { color: "var(--ew-orange)" },
                            "data-ocid": "dashboard.browse_treks_button",
                            children: "Browse More Treks"
                          }
                        )
                      ]
                    }
                  ),
                  MOCK_BOOKINGS.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "p-12 text-center",
                      "data-ocid": "dashboard.empty_state",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "text-2xl font-bold mb-2",
                            style: { color: "var(--ew-text)" },
                            children: "No bookings yet"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "mb-6",
                            style: { color: "var(--ew-gray-dark)" },
                            children: "Your trek adventures start here!"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/treks", className: "btn-primary", children: "Book Your First Trek" })
                      ]
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "divide-y",
                      style: { borderColor: "var(--ew-gray-lt)" },
                      children: MOCK_BOOKINGS.map((booking, i) => {
                        const st = STATUS_CONFIG[booking.status] ?? STATUS_CONFIG.Pending;
                        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "p-5 flex items-center gap-4 flex-wrap",
                            "data-ocid": `dashboard.booking.${i + 1}`,
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "img",
                                {
                                  src: booking.image,
                                  alt: booking.trek,
                                  className: "w-16 h-16 rounded-xl object-cover shrink-0 hidden sm:block"
                                }
                              ),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "p",
                                  {
                                    className: "font-bold truncate",
                                    style: { color: "var(--ew-text)" },
                                    children: booking.trek
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "p",
                                  {
                                    className: "text-sm",
                                    style: { color: "var(--ew-text-lt)" },
                                    children: [
                                      booking.dates,
                                      " · ",
                                      booking.location
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "p",
                                  {
                                    className: "text-xs mt-0.5",
                                    style: { color: "var(--ew-gray-dark)" },
                                    children: [
                                      "Booking ID: ",
                                      booking.id
                                    ]
                                  }
                                )
                              ] }),
                              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "span",
                                  {
                                    className: "text-xs font-semibold px-3 py-1 rounded-full",
                                    style: { background: st.bg, color: st.color },
                                    children: st.label
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "span",
                                  {
                                    className: "font-bold",
                                    style: { color: "var(--ew-orange)" },
                                    children: [
                                      "₹",
                                      booking.amount.toLocaleString("en-IN")
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                                  "button",
                                  {
                                    type: "button",
                                    className: "btn-secondary text-xs py-1.5 px-4",
                                    "data-ocid": `dashboard.download_button.${i + 1}`,
                                    children: [
                                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 }),
                                      "Voucher"
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ jsxRuntimeExports.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: "text-xs font-semibold hover:underline",
                                    style: { color: "var(--ew-red)" },
                                    children: "Cancel"
                                  }
                                )
                              ] })
                            ]
                          },
                          booking.id
                        );
                      })
                    }
                  )
                ] })
              }
            ),
            activeTab === "past" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl shadow-card p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "font-bold mb-4",
                      style: { color: "var(--ew-text)" },
                      children: "Past Treks Gallery"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-3", children: PAST_TREKS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "relative group rounded-xl overflow-hidden aspect-square",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "img",
                          {
                            src: t.image,
                            alt: t.name,
                            className: "w-full h-full object-cover"
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs(
                          "div",
                          {
                            className: "absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity",
                            style: { background: "rgba(192,0,28,0.8)" },
                            children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 20, className: "text-white" }),
                              /* @__PURE__ */ jsxRuntimeExports.jsx(
                                "button",
                                {
                                  type: "button",
                                  className: "text-white text-xs font-bold hover:underline",
                                  children: "Write Review"
                                }
                              )
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: "absolute bottom-0 left-0 right-0 px-2 py-1.5",
                            style: {
                              background: "linear-gradient(transparent, rgba(0,0,0,0.7))"
                            },
                            children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-semibold", children: t.name })
                          }
                        )
                      ]
                    },
                    t.name
                  )) })
                ] })
              }
            ),
            activeTab === "profile" && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-white rounded-2xl shadow-card p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "h2",
                    {
                      className: "font-bold mb-5",
                      style: { color: "var(--ew-text)" },
                      children: "My Profile"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
                    {
                      label: "Full Name",
                      placeholder: "Rahul Sharma",
                      type: "text"
                    },
                    {
                      label: "Email",
                      placeholder: "rahul@gmail.com",
                      type: "email"
                    },
                    {
                      label: "Phone",
                      placeholder: "+91 98765 43210",
                      type: "tel"
                    },
                    { label: "City", placeholder: "New Delhi", type: "text" }
                  ].map(({ label, placeholder, type }) => {
                    const fieldId = `profile-${label.toLowerCase().replace(/\s+/g, "-")}`;
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "label",
                        {
                          htmlFor: fieldId,
                          className: "block text-sm font-semibold mb-1",
                          style: { color: "var(--ew-red)" },
                          children: label
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "input",
                        {
                          id: fieldId,
                          type,
                          placeholder,
                          className: "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors",
                          style: {
                            borderColor: "var(--ew-gray-mid)",
                            "--tw-ring-color": "var(--ew-red)"
                          }
                        }
                      )
                    ] }, label);
                  }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", className: "btn-primary mt-5", children: "Save Changes" })
                ] })
              }
            ),
            ["upcoming", "wishlist", "cancellations", "support"].includes(
              activeTab
            ) && /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 12 },
                animate: { opacity: 1, y: 0 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "bg-white rounded-2xl shadow-card p-10 text-center",
                    "data-ocid": `dashboard.${activeTab}.empty_state`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-4xl mb-3", children: "🏔️" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "font-bold text-lg mb-2",
                          style: { color: "var(--ew-text)" },
                          children: [
                            activeTab === "upcoming" && "No Upcoming Treks",
                            activeTab === "wishlist" && "Your Wishlist is Empty",
                            activeTab === "cancellations" && "No Cancellations",
                            activeTab === "support" && "Support"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "mb-5 text-sm",
                          style: { color: "var(--ew-gray-dark)" },
                          children: activeTab === "support" ? "Reach our trek experts anytime" : "Explore our treks and start your Himalayan journey"
                        }
                      ),
                      activeTab === "support" ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "a",
                        {
                          href: "https://wa.me/919999999999",
                          className: "btn-primary",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: "WhatsApp Us"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/treks", className: "btn-primary", children: "Explore Treks" })
                    ]
                  }
                )
              }
            )
          ] })
        ] })
      ] })
    }
  );
}
export {
  DashboardPage as default
};
