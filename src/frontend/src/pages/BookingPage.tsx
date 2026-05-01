// Set VITE_RAZORPAY_KEY_ID=rzp_test_XXXXXXXX in .env.local for Razorpay test mode.

import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { createActor } from "../backend";
import type { TrekBatchPublic } from "../backend";
import { TREKS } from "../data/treks";

interface BookingForm {
  trek: string;
  people: string;
  name: string;
  email: string;
  phone: string;
  emergencyContact: string;
  age: string;
  bloodGroup: string;
  experience: string;
  medicalConditions: string;
  paymentOption: string;
  promoCode: string;
}

interface ConfirmedBooking {
  bookingRef: string;
  backendId: bigint;
  paymentId: string;
  amountPaid: number;
  trekName: string;
  trekDate: string;
  travelerName: string;
  trekDuration: number;
}

const STEPS = ["Select Trek", "Traveler Info", "Review & Pay", "Confirmation"];
const RZP_SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";

const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function loadRazorpayScript(): Promise<boolean> {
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

function buildCalendarLink(
  trekName: string,
  dateStr: string,
  durationDays: number,
): string {
  const start = new Date(dateStr);
  const end = new Date(start);
  end.setDate(end.getDate() + durationDays);
  const fmt = (d: Date) =>
    `${d.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `EternaWings — ${trekName}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: "Your trek booking with EternaWings. Have a great adventure!",
    location: "Indian Himalayas",
  });
  return `https://www.google.com/calendar/render?${params.toString()}`;
}

function StepDot({ index, current }: { index: number; current: number }) {
  if (index < current)
    return (
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-completed">
        <Check size={16} />
      </div>
    );
  if (index === current)
    return (
      <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-active">
        {index + 1}
      </div>
    );
  return (
    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold step-pending">
      {index + 1}
    </div>
  );
}

// ── Batch Calendar ─────────────────────────────────────────────────────────
interface BatchCalendarProps {
  batches: TrekBatchPublic[];
  selectedDate: string | null;
  onSelectDate: (dateStr: string, batch: TrekBatchPublic) => void;
  isLoading: boolean;
}

function BatchCalendar({
  batches,
  selectedDate,
  onSelectDate,
  isLoading,
}: BatchCalendarProps) {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [viewYear, setViewYear] = useState(() => today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => today.getMonth());

  // Build a map: "YYYY-MM-DD" → TrekBatchPublic
  const batchMap = useMemo(() => {
    const map = new Map<string, TrekBatchPublic>();
    for (const b of batches) {
      if (!b.isActive) continue;
      // batchDate is nanoseconds timestamp
      const ms = Number(b.batchDate) / 1_000_000;
      const d = new Date(ms);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      map.set(key, b);
    }
    return map;
  }, [batches]);

  const calendarDays = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    // Monday=0 … Sunday=6 offset
    let startOffset = firstOfMonth.getDay() - 1;
    if (startOffset < 0) startOffset = 6;

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (Date | null)[] = [];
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
    year: "numeric",
  });

  if (isLoading) {
    return (
      <div
        className="rounded-xl border p-4 space-y-3"
        style={{ borderColor: "var(--ew-gray-mid)" }}
        data-ocid="booking.calendar.loading_state"
      >
        <div className="flex items-center justify-between mb-2">
          <div
            className="h-5 w-32 rounded animate-pulse"
            style={{ background: "var(--ew-gray-mid)" }}
          />
          <div className="flex gap-2">
            <div
              className="h-7 w-7 rounded-full animate-pulse"
              style={{ background: "var(--ew-gray-mid)" }}
            />
            <div
              className="h-7 w-7 rounded-full animate-pulse"
              style={{ background: "var(--ew-gray-mid)" }}
            />
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 35 }, (_, i) => (
            <div
              key={`skel-${i + 1}`}
              className="h-9 rounded-md animate-pulse"
              style={{ background: "var(--ew-gray-mid)", opacity: 0.5 }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ borderColor: "var(--ew-gray-mid)" }}
      data-ocid="booking.calendar"
    >
      {/* Calendar header */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ background: "var(--ew-gray-lt)" }}
      >
        <button
          type="button"
          onClick={prevMonth}
          className="p-1 rounded-full transition-colors hover:opacity-70"
          style={{ color: "var(--ew-red)" }}
          aria-label="Previous month"
          data-ocid="booking.calendar.prev_button"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-sm font-bold" style={{ color: "var(--ew-text)" }}>
          {monthLabel}
        </span>
        <button
          type="button"
          onClick={nextMonth}
          className="p-1 rounded-full transition-colors hover:opacity-70"
          style={{ color: "var(--ew-red)" }}
          aria-label="Next month"
          data-ocid="booking.calendar.next_button"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Day-of-week headers */}
      <div
        className="grid grid-cols-7 text-center py-1 px-2"
        style={{
          background: "var(--ew-gray-lt)",
          borderBottom: "1px solid var(--ew-gray-mid)",
        }}
      >
        {DAYS_OF_WEEK.map((d) => (
          <div
            key={d}
            className="text-xs font-semibold py-1"
            style={{ color: "var(--ew-gray-dark)" }}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1 p-2">
        {calendarDays.map((date, idx) => {
          if (!date) {
            // Use a stable position key: year-month-pad-N where N is offset slot
            const padKey = `pad-${viewYear}-${viewMonth}-slot${idx + 1}`;
            return <div key={padKey} />;
          }

          const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
          const batch = batchMap.get(key);
          const isPast = date < today;
          const isToday = date.getTime() === today.getTime();
          const isSelected = selectedDate === key;
          const isFull = batch && Number(batch.availableSlots) === 0;
          const isAvailable = batch && Number(batch.availableSlots) > 0;
          const slots = batch ? Number(batch.availableSlots) : 0;

          let cellStyle: React.CSSProperties = {};
          let cellClass =
            "relative flex flex-col items-center justify-center h-10 rounded-md text-xs font-medium transition-all ";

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
              outlineOffset: "1px",
            };
          }

          return (
            <div
              key={key}
              className={cellClass}
              style={cellStyle}
              onClick={() => isAvailable && onSelectDate(key, batch)}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && isAvailable)
                  onSelectDate(key, batch);
              }}
              role={isAvailable ? "button" : undefined}
              tabIndex={isAvailable ? 0 : undefined}
              title={
                isAvailable
                  ? `${slots} slot${slots !== 1 ? "s" : ""} available`
                  : isFull
                    ? "FULL"
                    : undefined
              }
              data-ocid={
                isAvailable ? "booking.calendar.available_date" : undefined
              }
            >
              <span>{date.getDate()}</span>
              {isFull && (
                <span
                  className="text-[8px] font-bold leading-none mt-0.5"
                  style={{ color: "#888888" }}
                >
                  FULL
                </span>
              )}
              {isAvailable && slots <= 3 && (
                <span className="text-[8px] font-bold leading-none mt-0.5">
                  {slots}!
                </span>
              )}
              {isToday && (
                <span
                  className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                  style={{ background: isAvailable ? "#fff" : "var(--ew-red)" }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div
        className="flex gap-4 px-3 pb-3 text-xs"
        style={{ color: "var(--ew-gray-dark)" }}
      >
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded" style={{ background: "#2E7D32" }} />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded"
            style={{ background: "#EBEBEB", border: "1px solid #ccc" }}
          />
          Full
        </span>
        <span className="flex items-center gap-1.5">
          <span
            className="w-3 h-3 rounded"
            style={{ outline: "2px solid #E87722" }}
          />
          Selected
        </span>
      </div>
    </div>
  );
}

// ── Slot badge ─────────────────────────────────────────────────────────────
function SlotBadge({ slots }: { slots: number }) {
  if (slots === 0) {
    return (
      <span
        className="text-xs font-semibold px-2 py-0.5 rounded-full"
        style={{
          background: "var(--ew-gray-mid)",
          color: "var(--ew-gray-dark)",
        }}
        data-ocid="booking.slots.error_state"
      >
        SOLD OUT
      </span>
    );
  }
  if (slots <= 3) {
    return (
      <span
        className="text-xs font-semibold px-2 py-0.5 rounded-full"
        style={{ background: "var(--ew-red-lt)", color: "var(--ew-red)" }}
        data-ocid="booking.slots.warning_state"
      >
        Only {slots} slot{slots !== 1 ? "s" : ""} left!
      </span>
    );
  }
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{ background: "#E8F5E9", color: "#2E7D32" }}
      data-ocid="booking.slots.success_state"
    >
      {slots} slots remaining
    </span>
  );
}

// ── Confirmation step ──────────────────────────────────────────────────────
function ConfirmationStep({ booking }: { booking: ConfirmedBooking }) {
  const handleDownloadVoucher = useCallback(() => {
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
  <div class="row"><span class="label">Payment Date</span><span class="value">${new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</span></div>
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
    booking.trekDuration,
  );

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white rounded-2xl p-8 max-w-md mx-auto text-center shadow-elevated"
      data-ocid="booking.success_state"
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
        style={{ background: "var(--ew-green)" }}
      >
        <Check size={32} className="text-white" />
      </div>
      <h1
        className="text-2xl font-bold mb-2"
        style={{ color: "var(--ew-text)" }}
      >
        Booking Confirmed!
      </h1>
      <p className="text-sm mb-1" style={{ color: "var(--ew-gray-dark)" }}>
        Your booking reference
      </p>
      <div
        className="inline-block px-4 py-1.5 rounded-full text-xl font-bold text-white mb-6"
        style={{ background: "var(--ew-red)" }}
      >
        {booking.bookingRef}
      </div>
      <div
        className="rounded-xl p-4 text-left text-sm space-y-2 mb-6"
        style={{ background: "var(--ew-gray-lt)" }}
      >
        <p className="font-semibold mb-3" style={{ color: "var(--ew-text)" }}>
          Payment Receipt
        </p>
        <div className="flex justify-between">
          <span style={{ color: "var(--ew-gray-dark)" }}>Trek</span>
          <span className="font-medium truncate max-w-[180px]">
            {booking.trekName}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "var(--ew-gray-dark)" }}>Date</span>
          <span className="font-medium">{booking.trekDate}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "var(--ew-gray-dark)" }}>Amount Paid</span>
          <span className="font-bold" style={{ color: "var(--ew-orange)" }}>
            ₹{booking.amountPaid.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "var(--ew-gray-dark)" }}>Payment ID</span>
          <span
            className="font-mono text-xs"
            style={{ color: "var(--ew-text)" }}
          >
            {booking.paymentId}
          </span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: "var(--ew-gray-dark)" }}>Date</span>
          <span>{new Date().toLocaleDateString("en-IN")}</span>
        </div>
      </div>
      <div className="space-y-3">
        <button
          type="button"
          onClick={handleDownloadVoucher}
          className="btn-primary w-full justify-center"
          data-ocid="booking.download_voucher_button"
        >
          <Download size={18} />
          Download Voucher
        </button>
        <a
          href={calLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary w-full justify-center"
          data-ocid="booking.add_to_calendar_link"
        >
          <Calendar size={18} />
          Add to Google Calendar
          <ExternalLink size={14} />
        </a>
        <Link
          to="/dashboard"
          className="block w-full border-2 font-semibold py-2.5 rounded-full text-center transition-colors"
          style={{ borderColor: "var(--ew-green)", color: "var(--ew-green)" }}
          data-ocid="booking.view_dashboard_button"
        >
          View My Bookings
        </Link>
        <a
          href="https://wa.me/919999999999"
          className="block w-full border-2 border-[#25D366] text-[#25D366] font-semibold py-2.5 rounded-full text-center hover:bg-[#25D366] hover:text-white transition-colors"
          data-ocid="booking.whatsapp_link"
        >
          WhatsApp Coordinator
        </a>
      </div>
    </motion.div>
  );
}

// ── Main BookingPage ───────────────────────────────────────────────────────
export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [confirmedBooking, setConfirmedBooking] =
    useState<ConfirmedBooking | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isValidatingPromo, setIsValidatingPromo] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedBatch, setSelectedBatch] = useState<TrekBatchPublic | null>(
    null,
  );
  const backendBookingId = useRef<bigint | null>(null);

  const { actor, isFetching: actorFetching } = useActor(createActor);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors },
  } = useForm<BookingForm>({
    defaultValues: { paymentOption: "full", people: "1" },
  });

  const selectedTrekSlug = watch("trek");
  const paymentOption = watch("paymentOption");
  const promoCodeValue = watch("promoCode");
  const trek = TREKS.find((t) => t.slug === selectedTrekSlug);
  const people = Number.parseInt(watch("people") || "1");

  // Reset batch selection when trek changes
  const prevTrekIdRef = useRef<number | undefined>(undefined);
  if (prevTrekIdRef.current !== trek?.id) {
    prevTrekIdRef.current = trek?.id;
    setSelectedDate(null);
    setSelectedBatch(null);
    backendBookingId.current = null;
  }

  // Fetch trek batches live from backend
  const { data: batches = [], isLoading: batchesLoading } = useQuery<
    TrekBatchPublic[]
  >({
    queryKey: ["trekBatches", trek?.id],
    queryFn: async () => {
      if (!actor || !trek) return [];
      try {
        return await actor.getTrekBatches(BigInt(trek.id));
      } catch {
        toast.error("Could not load availability. Please try again.");
        return [];
      }
    },
    enabled: !!actor && !actorFetching && !!trek,
    staleTime: 30_000,
  });

  // Price: use batch override if set, otherwise trek base price
  const unitPrice = useMemo(() => {
    if (
      selectedBatch?.priceOverride !== undefined &&
      selectedBatch.priceOverride !== null
    ) {
      return Number(selectedBatch.priceOverride);
    }
    return trek?.price ?? 0;
  }, [selectedBatch, trek]);

  const hasPriceOverride =
    selectedBatch?.priceOverride !== undefined &&
    selectedBatch.priceOverride !== null &&
    Number(selectedBatch.priceOverride) !== (trek?.price ?? 0);

  const basePrice = unitPrice * people;
  const gst = basePrice * 0.05;
  const total = basePrice + gst;
  const discountAmount = Math.round(total * promoDiscount);
  const discountedTotal = total - discountAmount;
  const payableAmount =
    paymentOption === "advance"
      ? Math.round(discountedTotal * 0.3)
      : Math.round(discountedTotal);

  useEffect(() => {
    if (step === 2) void loadRazorpayScript();
  }, [step]);

  const handleSelectDate = useCallback(
    (dateStr: string, batch: TrekBatchPublic) => {
      setSelectedDate(dateStr);
      setSelectedBatch(batch);
      // Reset booking id so a new one is created with the new batch date
      backendBookingId.current = null;
    },
    [],
  );

  const handleApplyPromo = useCallback(async () => {
    if (!actor || !promoCodeValue?.trim()) return;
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
        toast.success(`Promo applied! ${Number(result.ok)}% off`);
      }
    } catch {
      setPromoError("Failed to validate promo code. Please try again.");
    } finally {
      setIsValidatingPromo(false);
    }
  }, [actor, promoCodeValue]);

  const handlePayNow = useCallback(async () => {
    if (!trek || !actor) {
      toast.error("Service unavailable. Please try again.");
      return;
    }
    if (!selectedDate || !selectedBatch) {
      toast.error("Please select an available batch date first.");
      return;
    }
    setPaymentError(null);
    setIsProcessing(true);
    try {
      // ── Step A: create booking if not already created ──
      let bookingId = backendBookingId.current;
      if (!bookingId) {
        const formValues = getValues();
        // batchDate stored as nanosecond timestamp
        const batchDateNs =
          BigInt(new Date(selectedDate).getTime()) * 1_000_000n;
        const createResult = await actor.createBooking({
          itemId: BigInt(trek.id),
          itemName: trek.name,
          itemType: "trek",
          travelerName: formValues.name,
          email: formValues.email,
          phone: formValues.phone,
          groupSize: BigInt(people),
          totalAmount: BigInt(Math.round(total)),
          advanceAmount: BigInt(
            paymentOption === "advance"
              ? Math.round(total * 0.3)
              : Math.round(total),
          ),
          batchDate: batchDateNs,
        });
        if (createResult.__kind__ === "err") throw new Error(createResult.err);
        bookingId = createResult.ok;
        backendBookingId.current = bookingId;
      }

      // ── Step B: initPayment — amount in paise, returns Razorpay orderId ──
      const amountInPaise = BigInt(payableAmount * 100);
      const initResult = await actor.initPayment(
        bookingId,
        amountInPaise,
        "INR",
      );
      if (initResult.__kind__ === "err") throw new Error(initResult.err);
      const razorpayOrderId = initResult.ok;

      // ── Step C: load Razorpay and open modal ──
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay)
        throw new Error("Payment gateway failed to load.");

      const formValues = getValues();
      const batchDateFormatted = new Date(selectedDate).toLocaleDateString(
        "en-IN",
        {
          day: "numeric",
          month: "short",
          year: "numeric",
        },
      );

      await new Promise<void>((resolve, reject) => {
        const rzp = new window.Razorpay({
          key:
            (import.meta.env.VITE_RAZORPAY_KEY_ID as string | undefined) ?? "",
          amount: payableAmount * 100,
          currency: "INR",
          name: "EternaWings",
          description: `${trek.name} — ${batchDateFormatted}`,
          image: "/logo.png",
          order_id: razorpayOrderId,
          prefill: {
            name: formValues.name,
            email: formValues.email,
            contact: formValues.phone,
          },
          theme: { color: "#E87722" },
          handler: async (response: RazorpayPaymentResponse) => {
            try {
              const signature = response.razorpay_signature ?? "";
              const verifyResult = await actor.verifyPayment(
                bookingId!,
                response.razorpay_payment_id,
                signature,
              );
              if (verifyResult.__kind__ === "err") {
                reject(new Error(verifyResult.err));
                return;
              }
              const confirmedRef =
                verifyResult.ok.bookingRef ||
                `EW${Date.now().toString().slice(-6)}`;
              setConfirmedBooking({
                bookingRef: confirmedRef,
                backendId: bookingId!,
                paymentId: response.razorpay_payment_id,
                amountPaid: payableAmount,
                trekName: trek.name,
                trekDate: selectedDate,
                travelerName: formValues.name,
                trekDuration: trek.duration,
              });
              setStep(3);
              toast.success(`Booking confirmed! Ref: ${confirmedRef}`);
              resolve();
            } catch (e) {
              reject(e);
            }
          },
          modal: {
            ondismiss: () => {
              setPaymentError("Payment was cancelled. Please try again.");
              reject(new Error("Payment cancelled"));
            },
          },
        });
        rzp.open();
      });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Payment failed. Please try again.";
      if (msg !== "Payment cancelled") {
        setPaymentError(msg);
        toast.error(msg);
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
    getValues,
  ]);

  const onSubmit = useCallback(() => {
    if (step === 0) {
      if (!selectedDate) {
        toast.error("Please select an available batch date from the calendar.");
        return;
      }
      setStep(1);
    } else if (step === 1) {
      setStep(2);
    }
  }, [step, selectedDate]);

  const inputCls =
    "w-full border rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 transition-colors" +
    " border-[var(--ew-gray-mid)] focus:ring-[var(--ew-red)]/30 focus:border-[var(--ew-red)]";
  const labelCls = "block text-sm font-semibold mb-1";

  const availableBatches = batches.filter(
    (b) => b.isActive && Number(b.availableSlots) > 0,
  );
  const slotCount = selectedBatch ? Number(selectedBatch.availableSlots) : 0;

  if (confirmedBooking) {
    return (
      <div
        className="pt-20 min-h-screen flex items-start justify-center p-4 pb-10"
        style={{ background: "var(--ew-gray-lt)" }}
      >
        <ConfirmationStep booking={confirmedBooking} />
      </div>
    );
  }

  return (
    <div
      className="pt-20 min-h-screen pb-10"
      style={{ background: "var(--ew-gray-lt)" }}
    >
      <div className="container mx-auto px-4 max-w-3xl">
        <h1
          className="text-3xl font-bold mb-2 text-center"
          style={{ color: "var(--ew-text)" }}
        >
          Book Your Trek with EternaWings
        </h1>
        <p
          className="text-center text-sm mb-8"
          style={{ color: "var(--ew-gray-dark)" }}
        >
          Where Every Peak Tells a Story
        </p>

        {/* Step indicator */}
        <div className="flex items-center mb-10">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center flex-1">
              <div className="flex flex-col items-center">
                <StepDot index={i} current={step} />
                <span
                  className="text-xs mt-1 font-medium"
                  style={{
                    color:
                      i === step
                        ? "var(--ew-red)"
                        : i < step
                          ? "var(--ew-green)"
                          : "var(--ew-gray-dark)",
                  }}
                >
                  {s}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className="flex-1 h-0.5 mx-2 transition-colors"
                  style={{
                    background:
                      i < step ? "var(--ew-green)" : "var(--ew-gray-mid)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* ── Step 0: Select Trek + Live Calendar ── */}
          {step === 0 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-card space-y-5"
            >
              <h2
                className="text-xl font-bold"
                style={{ color: "var(--ew-text)" }}
              >
                Select Your Trek
              </h2>

              {/* Trek selector */}
              <div>
                <label
                  htmlFor="book-trek"
                  className={labelCls}
                  style={{ color: "var(--ew-text)" }}
                >
                  Choose Trek *
                </label>
                <select
                  id="book-trek"
                  {...register("trek", { required: "Please select a trek" })}
                  className={inputCls}
                  data-ocid="booking.trek.select"
                >
                  <option value="">Select a trek</option>
                  {TREKS.map((t) => (
                    <option key={t.slug} value={t.slug}>
                      {t.name} — ₹{t.price.toLocaleString()}/person
                    </option>
                  ))}
                </select>
                {errors.trek && (
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--ew-red)" }}
                  >
                    {errors.trek.message}
                  </p>
                )}
              </div>

              {/* People selector */}
              <div>
                <label
                  htmlFor="book-people"
                  className={labelCls}
                  style={{ color: "var(--ew-text)" }}
                >
                  No. of People
                </label>
                <select
                  id="book-people"
                  {...register("people")}
                  className={inputCls}
                  data-ocid="booking.people.select"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>

              {/* Live availability calendar */}
              {trek ? (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span
                      id="batch-date-label"
                      className={labelCls}
                      style={{ color: "var(--ew-text)" }}
                    >
                      Select Batch Date *
                    </span>
                    {batchesLoading ? (
                      <span
                        className="text-xs"
                        style={{ color: "var(--ew-gray-dark)" }}
                      >
                        Loading availability…
                      </span>
                    ) : (
                      <span
                        className="text-xs"
                        style={{ color: "var(--ew-gray-dark)" }}
                      >
                        {availableBatches.length} batch
                        {availableBatches.length !== 1 ? "es" : ""} available
                      </span>
                    )}
                  </div>

                  <BatchCalendar
                    batches={batches}
                    selectedDate={selectedDate}
                    onSelectDate={handleSelectDate}
                    isLoading={batchesLoading}
                  />

                  {!batchesLoading && batches.length === 0 && (
                    <div
                      className="mt-3 text-sm text-center rounded-lg py-3 px-4"
                      style={{
                        background: "var(--ew-gray-lt)",
                        color: "var(--ew-gray-dark)",
                      }}
                      data-ocid="booking.calendar.empty_state"
                    >
                      No batches available for this trek yet.{" "}
                      <a
                        href="https://wa.me/919999999999"
                        style={{ color: "var(--ew-red)" }}
                      >
                        Contact us
                      </a>{" "}
                      for custom dates.
                    </div>
                  )}

                  {/* Selected date + slot badge */}
                  {selectedDate && selectedBatch && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-3 flex items-center justify-between rounded-lg px-4 py-3"
                      style={{
                        background: "var(--ew-orange-lt)",
                        border: "1px solid #E87722",
                      }}
                      data-ocid="booking.selected_date"
                    >
                      <div>
                        <p
                          className="text-sm font-bold"
                          style={{ color: "var(--ew-text)" }}
                        >
                          {new Date(selectedDate).toLocaleDateString("en-IN", {
                            weekday: "short",
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        </p>
                        {hasPriceOverride && (
                          <p
                            className="text-xs mt-0.5"
                            style={{ color: "var(--ew-orange)" }}
                          >
                            Batch price: ₹
                            {Number(
                              selectedBatch.priceOverride!,
                            ).toLocaleString("en-IN")}
                            /person
                          </p>
                        )}
                      </div>
                      <SlotBadge slots={slotCount} />
                    </motion.div>
                  )}
                </div>
              ) : (
                <div
                  className="rounded-xl border-2 border-dashed py-8 text-center text-sm"
                  style={{
                    borderColor: "var(--ew-gray-mid)",
                    color: "var(--ew-gray-dark)",
                  }}
                >
                  Select a trek above to view live batch availability
                </div>
              )}

              {/* Trek summary card */}
              {trek && (
                <div
                  className="rounded-xl p-4 text-sm border-l-4"
                  style={{
                    background: "var(--ew-orange-lt)",
                    borderLeftColor: "var(--ew-orange)",
                  }}
                >
                  <p
                    className="font-semibold"
                    style={{ color: "var(--ew-text)" }}
                  >
                    {trek.name}
                  </p>
                  <p style={{ color: "var(--ew-text-lt)" }}>
                    {trek.duration} days · {trek.altitude}m · {trek.difficulty}
                  </p>
                  <p
                    className="font-bold mt-1"
                    style={{ color: "var(--ew-orange)" }}
                  >
                    ₹{total.toLocaleString("en-IN")} total (incl. GST)
                  </p>
                  {hasPriceOverride && (
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: "var(--ew-gray-dark)" }}
                    >
                      Base: ₹{(trek.price * people).toLocaleString("en-IN")} →
                      Batch: ₹{(unitPrice * people).toLocaleString("en-IN")}
                    </p>
                  )}
                </div>
              )}

              <button
                type="submit"
                className="btn-primary w-full justify-center"
                data-ocid="booking.step1_next_button"
              >
                Continue →
              </button>
            </motion.div>
          )}

          {/* ── Step 1: Traveler Details ── */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-card space-y-4"
            >
              <h2
                className="text-xl font-bold"
                style={{ color: "var(--ew-text)" }}
              >
                Traveler Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="book-name"
                    className={labelCls}
                    style={{ color: "var(--ew-red)" }}
                  >
                    Full Name *
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    {...register("name", { required: "Name required" })}
                    className={inputCls}
                    data-ocid="booking.name.input"
                  />
                  {errors.name && (
                    <p
                      className="text-xs mt-1"
                      style={{ color: "var(--ew-red)" }}
                    >
                      {errors.name.message}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="book-age"
                    className={labelCls}
                    style={{ color: "var(--ew-red)" }}
                  >
                    Age *
                  </label>
                  <input
                    id="book-age"
                    type="number"
                    {...register("age", { required: true })}
                    className={inputCls}
                    data-ocid="booking.age.input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="book-email"
                    className={labelCls}
                    style={{ color: "var(--ew-red)" }}
                  >
                    Email *
                  </label>
                  <input
                    id="book-email"
                    type="email"
                    {...register("email", { required: true })}
                    className={inputCls}
                    data-ocid="booking.email.input"
                  />
                </div>
                <div>
                  <label
                    htmlFor="book-phone"
                    className={labelCls}
                    style={{ color: "var(--ew-red)" }}
                  >
                    Phone *
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    {...register("phone", { required: true })}
                    className={inputCls}
                    data-ocid="booking.phone.input"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="book-blood"
                    className={labelCls}
                    style={{ color: "var(--ew-text)" }}
                  >
                    Blood Group
                  </label>
                  <select
                    id="book-blood"
                    {...register("bloodGroup")}
                    className={inputCls}
                    data-ocid="booking.blood_group.select"
                  >
                    <option value="">Select</option>
                    {["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"].map(
                      (g) => (
                        <option key={g}>{g}</option>
                      ),
                    )}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="book-experience"
                    className={labelCls}
                    style={{ color: "var(--ew-text)" }}
                  >
                    Experience Level
                  </label>
                  <select
                    id="book-experience"
                    {...register("experience")}
                    className={inputCls}
                    data-ocid="booking.experience.select"
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>
              <div>
                <label
                  htmlFor="book-emergency"
                  className={labelCls}
                  style={{ color: "var(--ew-text)" }}
                >
                  Emergency Contact
                </label>
                <input
                  id="book-emergency"
                  type="tel"
                  {...register("emergencyContact")}
                  className={inputCls}
                  data-ocid="booking.emergency.input"
                />
              </div>
              <div>
                <label
                  htmlFor="book-medical"
                  className={labelCls}
                  style={{ color: "var(--ew-text)" }}
                >
                  Medical Conditions (if any)
                </label>
                <textarea
                  id="book-medical"
                  {...register("medicalConditions")}
                  rows={2}
                  placeholder="None"
                  className={`${inputCls} resize-none`}
                  data-ocid="booking.medical.textarea"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(0)}
                  className="flex-1 border-2 font-semibold py-3 rounded-full transition-colors"
                  style={{
                    borderColor: "var(--ew-gray-mid)",
                    color: "var(--ew-text-lt)",
                  }}
                  data-ocid="booking.step2_back_button"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="btn-primary flex-1 justify-center"
                  data-ocid="booking.step2_next_button"
                >
                  Review & Pay
                </button>
              </div>
            </motion.div>
          )}

          {/* ── Step 2: Review & Payment ── */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl p-6 shadow-card space-y-4"
            >
              <h2
                className="text-xl font-bold"
                style={{ color: "var(--ew-text)" }}
              >
                Review & Payment
              </h2>

              {/* Booking summary */}
              {selectedDate && selectedBatch && (
                <div
                  className="rounded-xl p-3 text-sm flex items-center justify-between"
                  style={{ background: "#E8F5E9", border: "1px solid #2E7D32" }}
                  data-ocid="booking.review.batch_summary"
                >
                  <div>
                    <p
                      className="font-semibold"
                      style={{ color: "var(--ew-text)" }}
                    >
                      {trek?.name}
                    </p>
                    <p style={{ color: "var(--ew-gray-dark)" }}>
                      {new Date(selectedDate).toLocaleDateString("en-IN", {
                        weekday: "short",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                  <SlotBadge slots={Number(selectedBatch.availableSlots)} />
                </div>
              )}

              {/* Price breakdown */}
              <div
                className="rounded-xl p-4 space-y-2 text-sm"
                style={{ background: "var(--ew-gray-lt)" }}
              >
                <p
                  className="font-bold text-sm mb-3"
                  style={{ color: "var(--ew-text)" }}
                >
                  Price Breakdown
                </p>
                <div className="flex justify-between">
                  <span style={{ color: "var(--ew-text-lt)" }}>
                    Base price ({people} × ₹{unitPrice.toLocaleString("en-IN")})
                  </span>
                  <span>₹{basePrice.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: "var(--ew-text-lt)" }}>GST (5%)</span>
                  <span>₹{Math.round(gst).toLocaleString("en-IN")}</span>
                </div>
                {promoApplied && discountAmount > 0 && (
                  <div
                    className="flex justify-between font-medium"
                    style={{ color: "var(--ew-green)" }}
                  >
                    <span>Promo Discount</span>
                    <span>− ₹{discountAmount.toLocaleString("en-IN")}</span>
                  </div>
                )}
                <div
                  className="flex justify-between font-bold text-base border-t pt-2 mt-2"
                  style={{ borderColor: "var(--ew-gray-mid)" }}
                >
                  <span style={{ color: "var(--ew-text)" }}>Total</span>
                  <span style={{ color: "var(--ew-orange)" }}>
                    ₹{Math.round(discountedTotal).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Payment option */}
              <div>
                <p
                  className="font-semibold text-sm mb-2"
                  style={{ color: "var(--ew-text)" }}
                >
                  Payment Option
                </p>
                <div className="space-y-2">
                  {[
                    {
                      value: "full",
                      label: `Pay Full Amount (₹${Math.round(discountedTotal).toLocaleString("en-IN")})`,
                    },
                    {
                      value: "advance",
                      label: `Pay 30% Advance (₹${Math.round(discountedTotal * 0.3).toLocaleString("en-IN")})`,
                    },
                  ].map(({ value, label }) => (
                    <label
                      key={value}
                      className="flex items-center gap-3 p-3 border-2 rounded-xl cursor-pointer transition-colors"
                      style={{
                        borderColor:
                          paymentOption === value
                            ? "var(--ew-red)"
                            : "var(--ew-gray-mid)",
                        background:
                          paymentOption === value ? "var(--ew-red-lt)" : "#fff",
                      }}
                    >
                      <input
                        type="radio"
                        {...register("paymentOption")}
                        value={value}
                        style={{ accentColor: "var(--ew-red)" }}
                        data-ocid={`booking.payment_${value}.radio`}
                      />
                      <span
                        className="text-sm font-medium"
                        style={{ color: "var(--ew-text)" }}
                      >
                        {label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Promo code */}
              <div>
                <label
                  htmlFor="book-promo"
                  className={labelCls}
                  style={{ color: "var(--ew-text)" }}
                >
                  Promo Code
                </label>
                <div className="flex gap-2">
                  <input
                    id="book-promo"
                    type="text"
                    {...register("promoCode")}
                    placeholder="Enter code"
                    className={`${inputCls} flex-1`}
                    data-ocid="booking.promo.input"
                    onChange={() => {
                      setPromoApplied(false);
                      setPromoDiscount(0);
                      setPromoError(null);
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => void handleApplyPromo()}
                    disabled={isValidatingPromo || !promoCodeValue?.trim()}
                    className="text-white px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 flex items-center gap-1.5"
                    style={{ background: "var(--ew-green)" }}
                    data-ocid="booking.promo.apply_button"
                  >
                    {isValidatingPromo ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : promoApplied ? (
                      <Check size={14} />
                    ) : null}
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p
                    className="text-xs mt-1"
                    style={{ color: "var(--ew-red)" }}
                    data-ocid="booking.promo.error_state"
                  >
                    {promoError}
                  </p>
                )}
                {promoApplied && discountAmount > 0 && (
                  <p
                    className="text-xs font-semibold mt-1"
                    style={{ color: "var(--ew-green)" }}
                    data-ocid="booking.promo.success_state"
                  >
                    ✓ Promo applied — ₹{discountAmount.toLocaleString("en-IN")}{" "}
                    off!
                  </p>
                )}
              </div>

              {/* Payment error */}
              {paymentError && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 rounded-xl p-4 text-sm border"
                  style={{
                    background: "var(--ew-red-lt)",
                    borderColor: "var(--ew-red)",
                    color: "var(--ew-red)",
                  }}
                  data-ocid="booking.payment.error_state"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold">Payment issue</p>
                    <p>{paymentError}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaymentError(null)}
                    className="shrink-0 opacity-60 hover:opacity-100"
                    aria-label="Dismiss error"
                  >
                    ×
                  </button>
                </motion.div>
              )}

              {/* Payable now */}
              <div
                className="rounded-xl p-3 flex justify-between items-center"
                style={{ background: "var(--ew-orange-lt)" }}
              >
                <span
                  className="text-sm font-semibold"
                  style={{ color: "var(--ew-text)" }}
                >
                  Payable Now
                </span>
                <span
                  className="text-xl font-bold"
                  style={{ color: "var(--ew-orange)" }}
                >
                  ₹{payableAmount.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Payment method icons */}
              <div className="flex items-center justify-center gap-3 py-1">
                {["UPI", "Card", "NetBanking", "EMI"].map((m) => (
                  <span
                    key={m}
                    className="text-xs px-2 py-1 rounded border font-medium"
                    style={{
                      borderColor: "var(--ew-gray-mid)",
                      color: "var(--ew-gray-dark)",
                    }}
                  >
                    {m}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  disabled={isProcessing}
                  className="flex-1 border-2 font-semibold py-3 rounded-full transition-colors disabled:opacity-50"
                  style={{
                    borderColor: "var(--ew-gray-mid)",
                    color: "var(--ew-text-lt)",
                  }}
                  data-ocid="booking.step3_back_button"
                >
                  ← Back
                </button>
                <button
                  type="button"
                  onClick={() => void handlePayNow()}
                  disabled={isProcessing}
                  className="btn-primary flex-1 justify-center disabled:opacity-70"
                  data-ocid="booking.pay_button"
                >
                  {isProcessing ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Processing…
                    </>
                  ) : paymentError ? (
                    <>
                      <RefreshCw size={16} />
                      Retry Payment
                    </>
                  ) : (
                    `Pay ₹${payableAmount.toLocaleString("en-IN")}`
                  )}
                </button>
              </div>
              <p
                className="text-xs text-center"
                style={{ color: "var(--ew-gray-dark)" }}
              >
                🔒 Secured by Razorpay · 256-bit SSL encryption
              </p>
            </motion.div>
          )}
        </form>
      </div>
    </div>
  );
}
