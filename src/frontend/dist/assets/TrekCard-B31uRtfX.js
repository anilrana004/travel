import { j as jsxRuntimeExports, L as Link } from "./index-CVpO5Vbp.js";
import { S as Star } from "./star-mROHsqVh.js";
function difficultyClass(d) {
  const map = {
    Easy: "trek-difficulty-easy",
    "Easy-Moderate": "trek-difficulty-easy",
    Moderate: "trek-difficulty-moderate",
    "Moderate-Difficult": "trek-difficulty-moderate",
    Difficult: "trek-difficulty-difficult",
    "Difficult-Extreme": "trek-difficulty-difficult",
    Extreme: "trek-difficulty-extreme"
  };
  return map[d] ?? "trek-difficulty-moderate";
}
function stateLabel(s) {
  return s === "uttarakhand" ? "Uttarakhand" : "Himachal Pradesh";
}
function TrekCard({
  trek,
  variant = "default",
  index
}) {
  const mi = index !== void 0 ? `.${index + 1}` : "";
  const stars = Math.round(trek.rating);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "trek-card flex flex-col h-full group",
      "data-ocid": `trek.card${mi}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "trek-card-img relative", style: { aspectRatio: "4/3" }, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: trek.image,
              alt: trek.name,
              loading: "lazy",
              className: "w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: `absolute top-2 left-2 ${difficultyClass(trek.difficulty)}`,
              children: trek.difficulty
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute top-2 right-2 badge-orange text-[10px]", children: stateLabel(trek.state) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-3 flex flex-col flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 mb-1", children: [
            [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              Star,
              {
                size: 11,
                className: i <= stars ? "fill-[var(--ew-gold)] text-[var(--ew-gold)]" : "fill-none text-[var(--ew-gold)]"
              },
              i
            )),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-[var(--ew-text)] font-semibold ml-0.5", children: trek.rating }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-[var(--ew-gray-dark)] ml-0.5", children: [
              "(",
              trek.reviewCount,
              ")"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h3",
            {
              className: "font-semibold text-[15px] leading-snug text-[var(--ew-text)] line-clamp-1 mb-0.5",
              style: { color: "var(--ew-text)" },
              children: trek.name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] text-[var(--ew-gray-dark)] mb-2", children: [
            trek.duration,
            " Days  |  ",
            stateLabel(trek.state)
          ] }),
          variant !== "compact" && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[var(--ew-gray-dark)] line-clamp-2 mb-2 flex-1", children: trek.shortDesc }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-[var(--ew-gray-dark)]", children: "Starting from" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "trek-price text-[18px]", children: [
              "₹",
              trek.price.toLocaleString("en-IN")
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/treks/$slug",
              params: { slug: trek.slug },
              className: "block text-center text-[13px] font-semibold border-2 border-[var(--ew-red)] text-[var(--ew-red)] rounded py-1.5 hover:bg-[var(--ew-red)] hover:text-white transition-colors",
              "data-ocid": `trek.view_details_button${mi}`,
              children: "View Details"
            }
          )
        ] })
      ]
    }
  );
}
export {
  TrekCard as T
};
