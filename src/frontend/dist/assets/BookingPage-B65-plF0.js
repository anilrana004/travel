import { c as createLucideIcon, r as reactExports, h as useForm, T as TREKS, j as jsxRuntimeExports, m as motion, L as Link } from "./index-CVpO5Vbp.js";
import { u as useActor, a as useQuery, c as createActor } from "./backend-Bjy91yh8.js";
import { u as ue } from "./index-CJjh2GKg.js";
import { C as Check } from "./check-DsabY-3E.js";
import { C as CircleAlert } from "./circle-alert-D6hLxZ-B.js";
import { D as Download } from "./download-Ds3saAnz.js";
import { C as Calendar } from "./calendar-CIlstvbH.js";
import { C as ChevronLeft } from "./chevron-left-D51SegBx.js";
import { C as ChevronRight } from "./chevron-right-DCmt2IX1.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
  ["path", { d: "M10 14 21 3", key: "gplh6r" }],
  ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }]
];
const ExternalLink = createLucideIcon("external-link", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M21 12a9 9 0 1 1-6.219-8.56", key: "13zald" }]];
const LoaderCircle = createLucideIcon("loader-circle", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8", key: "v9h5vc" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }],
  ["path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16", key: "3uifl3" }],
  ["path", { d: "M8 16H3v5", key: "1cv678" }]
];
const RefreshCw = createLucideIcon("refresh-cw", __iconNode);
const STEPS = ["Select Trek", "Traveler Info", "Review & Pay", "Confirmation"];
const RZP_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById("razorpay-script")) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.id = "razorpay-script";
    script.src = RZP_SCRIPT_URL;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}
function buildCalendarLink(trekName, dateStr, durationDays) {
  const start = new Date(dateStr);
  const end = new Date(start);
  end.setDate(end.getDate() + durationDays);
  const fmt = (d) => `${d.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `EternaWings — ${trekName}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: "Your trek booking with EternaWings. Have a great adventure!",
    location: "Indian Himalayas"
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}
function StepDot({ index, current }) {
  if (index < current)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-completed", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 16 }) });
  if (index === current)
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-active", children: index + 1 });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-pending", children: index + 1 });
}
function BatchCalendar({
  batches,
  selectedDate,
  onSelectDate,
  isLoading
}) {
  const today = reactExports.useMemo(() => {
    const d = /* @__PURE__ */ new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const [viewYear, setViewYear] = reactExports.useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = reactExports.useState(() => today.getMonth());
  const batchMap = reactExports.useMemo(() => {
    const map = /* @__PURE__ */ new Map();
    for (const b of batches) {
      if (!b.isActive) continue;
      const ms = Number(b.batchDate) / 1e6;
      const d = new Date(ms);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      map.set(key, b);
    }
    return map;
  }, [batches]);
  const calendarDays = reactExports.useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    let startOffset = firstOfMonth.getDay() - 1;
    if (startOffset < 0) startOffset = 6;
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++)
      cells.push(new Date(viewYear, viewMonth, d));
    return cells;
  }, [viewYear, viewMonth]);
  function prevMonth() {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else setViewMonth((m) => m - 1);
  }
  function nextMonth() {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else setViewMonth((m) => m + 1);
  }
  const monthLabel = new Date(viewYear, viewMonth).toLocaleString("en-IN", {
    month: "long",
    year: "numeric"
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-xl border p-4 space-y-3",
        style: { borderColor: "var(--ew-gray-mid)" },
        "data-ocid": "booking.calendar.loading_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "h-5 w-32 rounded animate-pulse",
                style: { background: "var(--ew-gray-mid)" }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-7 w-7 rounded-full animate-pulse",
                  style: { background: "var(--ew-gray-mid)" }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "h-7 w-7 rounded-full animate-pulse",
                  style: { background: "var(--ew-gray-mid)" }
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1", children: Array.from({ length: 35 }, (_, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "h-9 rounded-md animate-pulse",
              style: { background: "var(--ew-gray-mid)", opacity: 0.5 }
            },
            `skel-${i + 1}`
          )) })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "rounded-xl border overflow-hidden",
      style: { borderColor: "var(--ew-gray-mid)" },
      "data-ocid": "booking.calendar",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between px-4 py-3",
            style: { background: "var(--ew-gray-lt)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: prevMonth,
                  className: "p-1 rounded-full transition-colors hover:opacity-70",
                  style: { color: "var(--ew-red)" },
                  "aria-label": "Previous month",
                  "data-ocid": "booking.calendar.prev_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { size: 18 })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold", style: { color: "var(--ew-text)" }, children: monthLabel }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: nextMonth,
                  className: "p-1 rounded-full transition-colors hover:opacity-70",
                  style: { color: "var(--ew-red)" },
                  "aria-label": "Next month",
                  "data-ocid": "booking.calendar.next_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 18 })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "grid grid-cols-7 text-center py-1 px-2",
            style: {
              background: "var(--ew-gray-lt)",
              borderBottom: "1px solid var(--ew-gray-mid)"
            },
            children: DAYS_OF_WEEK.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "text-xs font-semibold py-1",
                style: { color: "var(--ew-gray-dark)" },
                children: d
              },
              d
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 gap-1 p-2", children: calendarDays.map((date, idx) => {
          if (!date) {
            const padKey = `pad-${viewYear}-${viewMonth}-slot${idx + 1}`;
            return /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, padKey);
          }
          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
          const batch = batchMap.get(key);
          const isPast = date < today;
          const isToday = date.getTime() === today.getTime();
          const isSelected = selectedDate === key;
          const isFull = batch && Number(batch.availableSlots) === 0;
          const isAvailable = batch && Number(batch.availableSlots) > 0;
          const slots = batch ? Number(batch.availableSlots) : 0;
          let cellStyle = {};
          let cellClass = "relative flex flex-col items-center justify-center h-10 rounded-md text-xs font-medium transition-all ";
          if (isAvailable) {
            cellClass += "cursor-pointer hover:opacity-80 ";
            cellStyle = { background: "#2E7D32", color: "#ffffff" };
          } else if (isFull) {
            cellClass += "cursor-not-allowed line-through ";
            cellStyle = { background: "#EBEBEB", color: "#888888" };
          } else if (isPast) {
            cellClass += "cursor-not-allowed opacity-40 ";
            cellStyle = { color: "var(--ew-gray-dark)" };
          } else {
            cellStyle = { color: "var(--ew-text-lt)" };
          }
          if (isSelected && isAvailable) {
            cellStyle = {
              ...cellStyle,
              outline: "2px solid #E87722",
              outlineOffset: "1px"
            };
          }
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: cellClass,
              style: cellStyle,
              onClick: () => isAvailable && onSelectDate(key, batch),
              onKeyDown: (e) => {
                if ((e.key === "Enter" || e.key === " ") && isAvailable)
                  onSelectDate(key, batch);
              },
              role: isAvailable ? "button" : void 0,
              tabIndex: isAvailable ? 0 : void 0,
              title: isAvailable ? `${slots} slot${slots !== 1 ? "s" : ""} available` : isFull ? "FULL" : void 0,
              "data-ocid": isAvailable ? "booking.calendar.available_date" : void 0,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: date.getDate() }),
                isFull && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-[8px] font-bold leading-none mt-0.5",
                    style: { color: "#888888" },
                    children: "FULL"
                  }
                ),
                isAvailable && slots <= 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[8px] font-bold leading-none mt-0.5", children: [
                  slots,
                  "!"
                ] }),
                isToday && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full",
                    style: { background: isAvailable ? "#fff" : "var(--ew-red)" }
                  }
                )
              ]
            },
            key
          );
        }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex gap-4 px-3 pb-3 text-xs",
            style: { color: "var(--ew-gray-dark)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded", style: { background: "#2E7D32" } }),
                "Available"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-3 h-3 rounded",
                    style: { background: "#EBEBEB", border: "1px solid #ccc" }
                  }
                ),
                "Full"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "w-3 h-3 rounded",
                    style: { outline: "2px solid #E87722" }
                  }
                ),
                "Selected"
              ] })
            ]
          }
        )
      ]
    }
  );
}
function SlotBadge({ slots }) {
  if (slots === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: "text-xs font-semibold px-2 py-0.5 rounded-full",
        style: {
          background: "var(--ew-gray-mid)",
          color: "var(--ew-gray-dark)"
        },
        "data-ocid": "booking.slots.error_state",
        children: "SOLD OUT"
      }
    );
  }
  if (slots <= 3) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: "text-xs font-semibold px-2 py-0.5 rounded-full",
        style: { background: "var(--ew-red-lt)", color: "var(--ew-red)" },
        "data-ocid": "booking.slots.warning_state",
        children: [
          "Only ",
          slots,
          " slot",
          slots !== 1 ? "s" : "",
          " left!"
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "span",
    {
      className: "text-xs font-semibold px-2 py-0.5 rounded-full",
      style: { background: "#E8F5E9", color: "#2E7D32" },
      "data-ocid": "booking.slots.success_state",
      children: [
        slots,
        " slots remaining"
      ]
    }
  );
}
function ConfirmationStep({ booking }) {
  const handleDownloadVoucher = reactExports.useCallback(() => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8" /><title>Booking Voucher — ${booking.bookingRef}</title>
<style>
  body { font-family: Arial, sans-serif; max-width: 700px; margin: 40px auto; color: #2C2C2C; }
  .header { background: #C0001C; color: white; padding: 24px; border-radius: 12px 12px 0 0; text-align: center; }
  .header h1 { margin: 0; font-size: 24px; }
  .header p { margin: 4px 0 0; opacity: 0.9; }
  .body { border: 1px solid #EBEBEB; border-top: none; padding: 28px; border-radius: 0 0 12px 12px; }
  .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #F5F5F5; }
  .label { color: #888888; font-size: 14px; }
  .value { font-weight: 600; font-size: 14px; }
  .highlight { color: #C0001C; font-size: 20px; font-weight: 700; }
  .footer { text-align: center; margin-top: 28px; font-size: 12px; color: #888888; }
</style>
</head>
<body>
<div class="header">
  <h1>🏔️ EternaWings</h1>
  <p>Booking Confirmation Voucher — Where Every Peak Tells a Story</p>
</div>
<div class="body">
  <div class="row"><span class="label">Booking Reference</span><span class="highlight">${booking.bookingRef}</span></div>
  <div class="row"><span class="label">Traveler Name</span><span class="value">${booking.travelerName}</span></div>
  <div class="row"><span class="label">Trek</span><span class="value">${booking.trekName}</span></div>
  <div class="row"><span class="label">Start Date</span><span class="value">${booking.trekDate}</span></div>
  <div class="row"><span class="label">Payment ID</span><span class="value">${booking.paymentId}</span></div>
  <div class="row"><span class="label">Amount Paid</span><span class="value">₹${booking.amountPaid.toLocaleString("en-IN")}</span></div>
  <div class="row"><span class="label">Payment Date</span><span class="value">${(/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
  <div class="footer">
    <p>Thank you for booking with EternaWings. Our team will contact you within 24 hours.</p>
    <p>For support: hello@eternawings.com | +91-98765-43210</p>
  </div>
</div>
</body>
</html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `EW-Voucher-${booking.bookingRef}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [booking]);
  const calLink = buildCalendarLink(
    booking.trekName,
    booking.trekDate,
    booking.trekDuration
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.95 },
      animate: { opacity: 1, scale: 1 },
      className: "bg-white rounded-2xl p-8 max-w-md mx-auto text-center shadow-elevated",
      "data-ocid": "booking.success_state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4",
            style: { background: "var(--ew-green)" },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 32, className: "text-white" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-2xl font-bold mb-2",
            style: { color: "var(--ew-text)" },
            children: "Booking Confirmed!"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm mb-1", style: { color: "var(--ew-gray-dark)" }, children: "Your booking reference" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "inline-block px-4 py-1.5 rounded-full text-xl font-bold text-white mb-6",
            style: { background: "var(--ew-red)" },
            children: booking.bookingRef
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "rounded-xl p-4 text-left text-sm space-y-2 mb-6",
            style: { background: "var(--ew-gray-lt)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold mb-3", style: { color: "var(--ew-text)" }, children: "Payment Receipt" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-gray-dark)" }, children: "Trek" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium truncate max-w-[180px]", children: booking.trekName })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-gray-dark)" }, children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: booking.trekDate })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-gray-dark)" }, children: "Amount Paid" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-bold", style: { color: "var(--ew-orange)" }, children: [
                  "₹",
                  booking.amountPaid.toLocaleString("en-IN")
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-gray-dark)" }, children: "Payment ID" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "font-mono text-xs",
                    style: { color: "var(--ew-text)" },
                    children: booking.paymentId
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-gray-dark)" }, children: "Date" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN") })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              onClick: handleDownloadVoucher,
              className: "btn-primary w-full justify-center",
              "data-ocid": "booking.download_voucher_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 18 }),
                "Download Voucher"
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href: calLink,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn-secondary w-full justify-center",
              "data-ocid": "booking.add_to_calendar_link",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 18 }),
                "Add to Google Calendar",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 14 })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/dashboard",
              className: "block w-full border-2 font-semibold py-2.5 rounded-full text-center transition-colors",
              style: { borderColor: "var(--ew-green)", color: "var(--ew-green)" },
              "data-ocid": "booking.view_dashboard_button",
              children: "View My Bookings"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "a",
            {
              href: "https://wa.me/919999999999",
              className: "block w-full border-2 border-[#25D366] text-[#25D366] font-semibold py-2.5 rounded-full text-center hover:bg-[#25D366] hover:text-white transition-colors",
              "data-ocid": "booking.whatsapp_link",
              children: "WhatsApp Coordinator"
            }
          )
        ] })
      ]
    }
  );
}
function BookingPage() {
  const [step, setStep] = reactExports.useState(0);
  const [confirmedBooking, setConfirmedBooking] = reactExports.useState(null);
  const [paymentError, setPaymentError] = reactExports.useState(null);
  const [isProcessing, setIsProcessing] = reactExports.useState(false);
  const [promoError, setPromoError] = reactExports.useState(null);
  const [promoDiscount, setPromoDiscount] = reactExports.useState(0);
  const [promoApplied, setPromoApplied] = reactExports.useState(false);
  const [isValidatingPromo, setIsValidatingPromo] = reactExports.useState(false);
  const [selectedDate, setSelectedDate] = reactExports.useState(null);
  const [selectedBatch, setSelectedBatch] = reactExports.useState(
    null
  );
  const backendBookingId = reactExports.useRef(null);
  const { actor, isFetching: actorFetching } = useActor(createActor);
  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors }
  } = useForm({
    defaultValues: { paymentOption: "full", people: "1" }
  });
  const selectedTrekSlug = watch("trek");
  const paymentOption = watch("paymentOption");
  const promoCodeValue = watch("promoCode");
  const trek = TREKS.find((t) => t.slug === selectedTrekSlug);
  const people = Number.parseInt(watch("people") || "1");
  const prevTrekIdRef = reactExports.useRef(void 0);
  if (prevTrekIdRef.current !== (trek == null ? void 0 : trek.id)) {
    prevTrekIdRef.current = trek == null ? void 0 : trek.id;
    setSelectedDate(null);
    setSelectedBatch(null);
    backendBookingId.current = null;
  }
  const { data: batches = [], isLoading: batchesLoading } = useQuery({
    queryKey: ["trekBatches", trek == null ? void 0 : trek.id],
    queryFn: async () => {
      if (!actor || !trek) return [];
      try {
        return await actor.getTrekBatches(BigInt(trek.id));
      } catch {
        ue.error("Could not load availability. Please try again.");
        return [];
      }
    },
    enabled: !!actor && !actorFetching && !!trek,
    staleTime: 3e4
  });
  const unitPrice = reactExports.useMemo(() => {
    if ((selectedBatch == null ? void 0 : selectedBatch.priceOverride) !== void 0 && selectedBatch.priceOverride !== null) {
      return Number(selectedBatch.priceOverride);
    }
    return (trek == null ? void 0 : trek.price) ?? 0;
  }, [selectedBatch, trek]);
  const hasPriceOverride = (selectedBatch == null ? void 0 : selectedBatch.priceOverride) !== void 0 && selectedBatch.priceOverride !== null && Number(selectedBatch.priceOverride) !== ((trek == null ? void 0 : trek.price) ?? 0);
  const basePrice = unitPrice * people;
  const gst = basePrice * 0.05;
  const total = basePrice + gst;
  const discountAmount = Math.round(total * promoDiscount);
  const discountedTotal = total - discountAmount;
  const payableAmount = paymentOption === "advance" ? Math.round(discountedTotal * 0.3) : Math.round(discountedTotal);
  reactExports.useEffect(() => {
    if (step === 2) void loadRazorpayScript();
  }, [step]);
  const handleSelectDate = reactExports.useCallback(
    (dateStr, batch) => {
      setSelectedDate(dateStr);
      setSelectedBatch(batch);
      backendBookingId.current = null;
    },
    []
  );
  const handleApplyPromo = reactExports.useCallback(async () => {
    if (!actor || !(promoCodeValue == null ? void 0 : promoCodeValue.trim())) return;
    setPromoError(null);
    setPromoApplied(false);
    setIsValidatingPromo(true);
    try {
      const result = await actor.validatePromoCode(promoCodeValue.trim());
      if (result.__kind__ === "err") {
        setPromoDiscount(0);
        setPromoError("Invalid or expired promo code.");
      } else {
        const pct = Number(result.ok) / 100;
        setPromoDiscount(pct);
        setPromoApplied(true);
        ue.success(`Promo applied! ${Number(result.ok)}% off`);
      }
    } catch {
      setPromoError("Failed to validate promo code. Please try again.");
    } finally {
      setIsValidatingPromo(false);
    }
  }, [actor, promoCodeValue]);
  const handlePayNow = reactExports.useCallback(async () => {
    if (!trek || !actor) {
      ue.error("Service unavailable. Please try again.");
      return;
    }
    if (!selectedDate || !selectedBatch) {
      ue.error("Please select an available batch date first.");
      return;
    }
    setPaymentError(null);
    setIsProcessing(true);
    try {
      let bookingId = backendBookingId.current;
      if (!bookingId) {
        const formValues2 = getValues();
        const batchDateNs = BigInt(new Date(selectedDate).getTime()) * 1000000n;
        const createResult = await actor.createBooking({
          itemId: BigInt(trek.id),
          itemName: trek.name,
          itemType: "trek",
          travelerName: formValues2.name,
          email: formValues2.email,
          phone: formValues2.phone,
          groupSize: BigInt(people),
          totalAmount: BigInt(Math.round(total)),
          advanceAmount: BigInt(
            paymentOption === "advance" ? Math.round(total * 0.3) : Math.round(total)
          ),
          batchDate: batchDateNs
        });
        if (createResult.__kind__ === "err") throw new Error(createResult.err);
        bookingId = createResult.ok;
        backendBookingId.current = bookingId;
      }
      const amountInPaise = BigInt(payableAmount * 100);
      const initResult = await actor.initPayment(
        bookingId,
        amountInPaise,
        "INR"
      );
      if (initResult.__kind__ === "err") throw new Error(initResult.err);
      const razorpayOrderId = initResult.ok;
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay)
        throw new Error("Payment gateway failed to load.");
      const formValues = getValues();
      const batchDateFormatted = new Date(selectedDate).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric"
        }
      );
      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key: "",
          amount: payableAmount * 100,
          currency: "INR",
          name: "EternaWings",
          description: `${trek.name} — ${batchDateFormatted}`,
          image: "/logo.png",
          order_id: razorpayOrderId,
          prefill: {
            name: formValues.name,
            email: formValues.email,
            contact: formValues.phone
          },
          theme: { color: "#E87722" },
          handler: async (response) => {
            try {
              const signature = response.razorpay_signature ?? "";
              const verifyResult = await actor.verifyPayment(
                bookingId,
                response.razorpay_payment_id,
                signature
              );
              if (verifyResult.__kind__ === "err") {
                reject(new Error(verifyResult.err));
                return;
              }
              const confirmedRef = verifyResult.ok.bookingRef || `EW${Date.now().toString().slice(-6)}`;
              setConfirmedBooking({
                bookingRef: confirmedRef,
                backendId: bookingId,
                paymentId: response.razorpay_payment_id,
                amountPaid: payableAmount,
                trekName: trek.name,
                trekDate: selectedDate,
                travelerName: formValues.name,
                trekDuration: trek.duration
              });
              setStep(3);
              ue.success(`Booking confirmed! Ref: ${confirmedRef}`);
              resolve();
            } catch (e) {
              reject(e);
            }
          },
          modal: {
            ondismiss: () => {
              setPaymentError("Payment was cancelled. Please try again.");
              reject(new Error("Payment cancelled"));
            }
          }
        });
        rzp.open();
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Payment failed. Please try again.";
      if (msg !== "Payment cancelled") {
        setPaymentError(msg);
        ue.error(msg);
      }
    } finally {
      setIsProcessing(false);
    }
  }, [
    trek,
    actor,
    people,
    total,
    payableAmount,
    paymentOption,
    selectedDate,
    selectedBatch,
    getValues
  ]);
  const onSubmit = reactExports.useCallback(() => {
    if (step === 0) {
      if (!selectedDate) {
        ue.error("Please select an available batch date from the calendar.");
        return;
      }
      setStep(1);
    } else if (step === 1) {
      setStep(2);
    }
  }, [step, selectedDate]);
  const inputCls = "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors border-[var(--ew-gray-mid)] focus:ring-[var(--ew-red)]/30 focus:border-[var(--ew-red)]";
  const labelCls = "block text-sm font-semibold mb-1";
  const availableBatches = batches.filter(
    (b) => b.isActive && Number(b.availableSlots) > 0
  );
  const slotCount = selectedBatch ? Number(selectedBatch.availableSlots) : 0;
  if (confirmedBooking) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "pt-20 min-h-screen flex items-start justify-center p-4 pb-10",
        style: { background: "var(--ew-gray-lt)" },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ConfirmationStep, { booking: confirmedBooking })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "pt-20 min-h-screen pb-10",
      style: { background: "var(--ew-gray-lt)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 max-w-3xl", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "h1",
          {
            className: "text-3xl font-bold mb-2 text-center",
            style: { color: "var(--ew-text)" },
            children: "Book Your Trek with EternaWings"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-center text-sm mb-8",
            style: { color: "var(--ew-gray-dark)" },
            children: "Where Every Peak Tells a Story"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center mb-10", children: STEPS.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(StepDot, { index: i, current: step }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-xs mt-1 font-medium",
                style: {
                  color: i === step ? "var(--ew-red)" : i < step ? "var(--ew-green)" : "var(--ew-gray-dark)"
                },
                children: s
              }
            )
          ] }),
          i < STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex-1 h-0.5 mx-2 transition-colors",
              style: {
                background: i < step ? "var(--ew-green)" : "var(--ew-gray-mid)"
              }
            }
          )
        ] }, s)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit(onSubmit), noValidate: true, children: [
          step === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              className: "bg-white rounded-2xl p-6 shadow-card space-y-5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-xl font-bold",
                    style: { color: "var(--ew-text)" },
                    children: "Select Your Trek"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "book-trek",
                      className: labelCls,
                      style: { color: "var(--ew-text)" },
                      children: "Choose Trek *"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "select",
                    {
                      id: "book-trek",
                      ...register("trek", { required: "Please select a trek" }),
                      className: inputCls,
                      "data-ocid": "booking.trek.select",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select a trek" }),
                        TREKS.map((t) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: t.slug, children: [
                          t.name,
                          " — ₹",
                          t.price.toLocaleString(),
                          "/person"
                        ] }, t.slug))
                      ]
                    }
                  ),
                  errors.trek && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs mt-1",
                      style: { color: "var(--ew-red)" },
                      children: errors.trek.message
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "book-people",
                      className: labelCls,
                      style: { color: "var(--ew-text)" },
                      children: "No. of People"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "select",
                    {
                      id: "book-people",
                      ...register("people"),
                      className: inputCls,
                      "data-ocid": "booking.people.select",
                      children: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: n, children: n }, n))
                    }
                  )
                ] }),
                trek ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        id: "batch-date-label",
                        className: labelCls,
                        style: { color: "var(--ew-text)" },
                        children: "Select Batch Date *"
                      }
                    ),
                    batchesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "text-xs",
                        style: { color: "var(--ew-gray-dark)" },
                        children: "Loading availability…"
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "span",
                      {
                        className: "text-xs",
                        style: { color: "var(--ew-gray-dark)" },
                        children: [
                          availableBatches.length,
                          " batch",
                          availableBatches.length !== 1 ? "es" : "",
                          " available"
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    BatchCalendar,
                    {
                      batches,
                      selectedDate,
                      onSelectDate: handleSelectDate,
                      isLoading: batchesLoading
                    }
                  ),
                  !batchesLoading && batches.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "mt-3 text-sm text-center rounded-lg py-3 px-4",
                      style: {
                        background: "var(--ew-gray-lt)",
                        color: "var(--ew-gray-dark)"
                      },
                      "data-ocid": "booking.calendar.empty_state",
                      children: [
                        "No batches available for this trek yet.",
                        " ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "a",
                          {
                            href: "https://wa.me/919999999999",
                            style: { color: "var(--ew-red)" },
                            children: "Contact us"
                          }
                        ),
                        " ",
                        "for custom dates."
                      ]
                    }
                  ),
                  selectedDate && selectedBatch && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.div,
                    {
                      initial: { opacity: 0, y: -6 },
                      animate: { opacity: 1, y: 0 },
                      className: "mt-3 flex items-center justify-between rounded-lg px-4 py-3",
                      style: {
                        background: "var(--ew-orange-lt)",
                        border: "1px solid #E87722"
                      },
                      "data-ocid": "booking.selected_date",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "p",
                            {
                              className: "text-sm font-bold",
                              style: { color: "var(--ew-text)" },
                              children: new Date(selectedDate).toLocaleDateString("en-IN", {
                                weekday: "short",
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                              })
                            }
                          ),
                          hasPriceOverride && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            "p",
                            {
                              className: "text-xs mt-0.5",
                              style: { color: "var(--ew-orange)" },
                              children: [
                                "Batch price: ₹",
                                Number(
                                  selectedBatch.priceOverride
                                ).toLocaleString("en-IN"),
                                "/person"
                              ]
                            }
                          )
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(SlotBadge, { slots: slotCount })
                      ]
                    }
                  )
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "rounded-xl border-2 border-dashed py-8 text-center text-sm",
                    style: {
                      borderColor: "var(--ew-gray-mid)",
                      color: "var(--ew-gray-dark)"
                    },
                    children: "Select a trek above to view live batch availability"
                  }
                ),
                trek && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-4 text-sm border-l-4",
                    style: {
                      background: "var(--ew-orange-lt)",
                      borderLeftColor: "var(--ew-orange)"
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-semibold",
                          style: { color: "var(--ew-text)" },
                          children: trek.name
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { style: { color: "var(--ew-text-lt)" }, children: [
                        trek.duration,
                        " days · ",
                        trek.altitude,
                        "m · ",
                        trek.difficulty
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "font-bold mt-1",
                          style: { color: "var(--ew-orange)" },
                          children: [
                            "₹",
                            total.toLocaleString("en-IN"),
                            " total (incl. GST)"
                          ]
                        }
                      ),
                      hasPriceOverride && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "p",
                        {
                          className: "text-xs mt-0.5",
                          style: { color: "var(--ew-gray-dark)" },
                          children: [
                            "Base: ₹",
                            (trek.price * people).toLocaleString("en-IN"),
                            " → Batch: ₹",
                            (unitPrice * people).toLocaleString("en-IN")
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "submit",
                    className: "btn-primary w-full justify-center",
                    "data-ocid": "booking.step1_next_button",
                    children: "Continue →"
                  }
                )
              ]
            }
          ),
          step === 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              className: "bg-white rounded-2xl p-6 shadow-card space-y-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-xl font-bold",
                    style: { color: "var(--ew-text)" },
                    children: "Traveler Information"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-name",
                        className: labelCls,
                        style: { color: "var(--ew-red)" },
                        children: "Full Name *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "book-name",
                        type: "text",
                        ...register("name", { required: "Name required" }),
                        className: inputCls,
                        "data-ocid": "booking.name.input"
                      }
                    ),
                    errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs mt-1",
                        style: { color: "var(--ew-red)" },
                        children: errors.name.message
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-age",
                        className: labelCls,
                        style: { color: "var(--ew-red)" },
                        children: "Age *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "book-age",
                        type: "number",
                        ...register("age", { required: true }),
                        className: inputCls,
                        "data-ocid": "booking.age.input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-email",
                        className: labelCls,
                        style: { color: "var(--ew-red)" },
                        children: "Email *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "book-email",
                        type: "email",
                        ...register("email", { required: true }),
                        className: inputCls,
                        "data-ocid": "booking.email.input"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-phone",
                        className: labelCls,
                        style: { color: "var(--ew-red)" },
                        children: "Phone *"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "book-phone",
                        type: "tel",
                        ...register("phone", { required: true }),
                        className: inputCls,
                        "data-ocid": "booking.phone.input"
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-blood",
                        className: labelCls,
                        style: { color: "var(--ew-text)" },
                        children: "Blood Group"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "select",
                      {
                        id: "book-blood",
                        ...register("bloodGroup"),
                        className: inputCls,
                        "data-ocid": "booking.blood_group.select",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select" }),
                          ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                            (g) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: g }, g)
                          )
                        ]
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "label",
                      {
                        htmlFor: "book-experience",
                        className: labelCls,
                        style: { color: "var(--ew-text)" },
                        children: "Experience Level"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "select",
                      {
                        id: "book-experience",
                        ...register("experience"),
                        className: inputCls,
                        "data-ocid": "booking.experience.select",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Beginner" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Intermediate" }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("option", { children: "Advanced" })
                        ]
                      }
                    )
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "book-emergency",
                      className: labelCls,
                      style: { color: "var(--ew-text)" },
                      children: "Emergency Contact"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "input",
                    {
                      id: "book-emergency",
                      type: "tel",
                      ...register("emergencyContact"),
                      className: inputCls,
                      "data-ocid": "booking.emergency.input"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "book-medical",
                      className: labelCls,
                      style: { color: "var(--ew-text)" },
                      children: "Medical Conditions (if any)"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "textarea",
                    {
                      id: "book-medical",
                      ...register("medicalConditions"),
                      rows: 2,
                      placeholder: "None",
                      className: `${inputCls} resize-none`,
                      "data-ocid": "booking.medical.textarea"
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setStep(0),
                      className: "flex-1 border-2 font-semibold py-3 rounded-full transition-colors",
                      style: {
                        borderColor: "var(--ew-gray-mid)",
                        color: "var(--ew-text-lt)"
                      },
                      "data-ocid": "booking.step2_back_button",
                      children: "← Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "submit",
                      className: "btn-primary flex-1 justify-center",
                      "data-ocid": "booking.step2_next_button",
                      children: "Review & Pay"
                    }
                  )
                ] })
              ]
            }
          ),
          step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, x: 20 },
              animate: { opacity: 1, x: 0 },
              className: "bg-white rounded-2xl p-6 shadow-card space-y-4",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "h2",
                  {
                    className: "text-xl font-bold",
                    style: { color: "var(--ew-text)" },
                    children: "Review & Payment"
                  }
                ),
                selectedDate && selectedBatch && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-3 text-sm flex items-center justify-between",
                    style: { background: "#E8F5E9", border: "1px solid #2E7D32" },
                    "data-ocid": "booking.review.batch_summary",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: "font-semibold",
                            style: { color: "var(--ew-text)" },
                            children: trek == null ? void 0 : trek.name
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { style: { color: "var(--ew-gray-dark)" }, children: new Date(selectedDate).toLocaleDateString("en-IN", {
                          weekday: "short",
                          day: "numeric",
                          month: "long",
                          year: "numeric"
                        }) })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(SlotBadge, { slots: Number(selectedBatch.availableSlots) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-4 space-y-2 text-sm",
                    style: { background: "var(--ew-gray-lt)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "p",
                        {
                          className: "font-bold text-sm mb-3",
                          style: { color: "var(--ew-text)" },
                          children: "Price Breakdown"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-text-lt)" }, children: [
                          "Base price (",
                          people,
                          " × ₹",
                          unitPrice.toLocaleString("en-IN"),
                          ")"
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          "₹",
                          basePrice.toLocaleString("en-IN")
                        ] })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-text-lt)" }, children: "GST (5%)" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                          "₹",
                          Math.round(gst).toLocaleString("en-IN")
                        ] })
                      ] }),
                      promoApplied && discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex justify-between font-medium",
                          style: { color: "var(--ew-green)" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Promo Discount" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                              "− ₹",
                              discountAmount.toLocaleString("en-IN")
                            ] })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex justify-between font-bold text-base border-t pt-2 mt-2",
                          style: { borderColor: "var(--ew-gray-mid)" },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--ew-text)" }, children: "Total" }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "var(--ew-orange)" }, children: [
                              "₹",
                              Math.round(discountedTotal).toLocaleString("en-IN")
                            ] })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "font-semibold text-sm mb-2",
                      style: { color: "var(--ew-text)" },
                      children: "Payment Option"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
                    {
                      value: "full",
                      label: `Pay Full Amount (₹${Math.round(discountedTotal).toLocaleString("en-IN")})`
                    },
                    {
                      value: "advance",
                      label: `Pay 30% Advance (₹${Math.round(discountedTotal * 0.3).toLocaleString("en-IN")})`
                    }
                  ].map(({ value, label }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "label",
                    {
                      className: "flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-colors",
                      style: {
                        borderColor: paymentOption === value ? "var(--ew-red)" : "var(--ew-gray-mid)",
                        background: paymentOption === value ? "var(--ew-red-lt)" : "#fff"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "input",
                          {
                            type: "radio",
                            ...register("paymentOption"),
                            value,
                            style: { accentColor: "var(--ew-red)" },
                            "data-ocid": `booking.payment_${value}.radio`
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: "text-sm font-medium",
                            style: { color: "var(--ew-text)" },
                            children: label
                          }
                        )
                      ]
                    },
                    value
                  )) })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "book-promo",
                      className: labelCls,
                      style: { color: "var(--ew-text)" },
                      children: "Promo Code"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "input",
                      {
                        id: "book-promo",
                        type: "text",
                        ...register("promoCode"),
                        placeholder: "Enter code",
                        className: `${inputCls} flex-1`,
                        "data-ocid": "booking.promo.input",
                        onChange: () => {
                          setPromoApplied(false);
                          setPromoDiscount(0);
                          setPromoError(null);
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => void handleApplyPromo(),
                        disabled: isValidatingPromo || !(promoCodeValue == null ? void 0 : promoCodeValue.trim()),
                        className: "text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5",
                        style: { background: "var(--ew-green)" },
                        "data-ocid": "booking.promo.apply_button",
                        children: [
                          isValidatingPromo ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }) : promoApplied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 14 }) : null,
                          "Apply"
                        ]
                      }
                    )
                  ] }),
                  promoError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs mt-1",
                      style: { color: "var(--ew-red)" },
                      "data-ocid": "booking.promo.error_state",
                      children: promoError
                    }
                  ),
                  promoApplied && discountAmount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "p",
                    {
                      className: "text-xs font-semibold mt-1",
                      style: { color: "var(--ew-green)" },
                      "data-ocid": "booking.promo.success_state",
                      children: [
                        "✓ Promo applied — ₹",
                        discountAmount.toLocaleString("en-IN"),
                        " ",
                        "off!"
                      ]
                    }
                  )
                ] }),
                paymentError && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: -8 },
                    animate: { opacity: 1, y: 0 },
                    className: "flex items-start gap-3 rounded-xl p-4 text-sm border",
                    style: {
                      background: "var(--ew-red-lt)",
                      borderColor: "var(--ew-red)",
                      color: "var(--ew-red)"
                    },
                    "data-ocid": "booking.payment.error_state",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { size: 18, className: "mt-0.5 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold", children: "Payment issue" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: paymentError })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          onClick: () => setPaymentError(null),
                          className: "shrink-0 opacity-60 hover:opacity-100",
                          "aria-label": "Dismiss error",
                          children: "×"
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "rounded-xl p-3 flex justify-between items-center",
                    style: { background: "var(--ew-orange-lt)" },
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "text-sm font-semibold",
                          style: { color: "var(--ew-text)" },
                          children: "Payable Now"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: "text-xl font-bold",
                          style: { color: "var(--ew-orange)" },
                          children: [
                            "₹",
                            payableAmount.toLocaleString("en-IN")
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-center gap-3 py-1", children: ["UPI", "Card", "NetBanking", "EMI"].map((m) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: "text-xs px-2 py-1 rounded border font-medium",
                    style: {
                      borderColor: "var(--ew-gray-mid)",
                      color: "var(--ew-gray-dark)"
                    },
                    children: m
                  },
                  m
                )) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setStep(1),
                      disabled: isProcessing,
                      className: "flex-1 border-2 font-semibold py-3 rounded-full transition-colors disabled:opacity-50",
                      style: {
                        borderColor: "var(--ew-gray-mid)",
                        color: "var(--ew-text-lt)"
                      },
                      "data-ocid": "booking.step3_back_button",
                      children: "← Back"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => void handlePayNow(),
                      disabled: isProcessing,
                      className: "btn-primary flex-1 justify-center disabled:opacity-70",
                      "data-ocid": "booking.pay_button",
                      children: isProcessing ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 18, className: "animate-spin" }),
                        "Processing…"
                      ] }) : paymentError ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(RefreshCw, { size: 16 }),
                        "Retry Payment"
                      ] }) : `Pay ₹${payableAmount.toLocaleString("en-IN")}`
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: "text-xs text-center",
                    style: { color: "var(--ew-gray-dark)" },
                    children: "🔒 Secured by Razorpay · 256-bit SSL encryption"
                  }
                )
              ]
            }
          )
        ] })
      ] })
    }
  );
}
export {
  BookingPage as default
};
