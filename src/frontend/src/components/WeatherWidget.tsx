import {
  ChevronDown,
  ChevronUp,
  Droplets,
  Thermometer,
  Wind,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useWeather } from "../hooks/useWeather";

interface WeatherWidgetProps {
  location: string;
  trekName: string;
}

function WeatherIcon({
  icon,
  alt,
  size = 48,
}: {
  icon: string;
  alt: string;
  size?: number;
}) {
  return (
    <img
      src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
      alt={alt}
      width={size}
      height={size}
      className="object-contain"
      style={{ imageRendering: "auto" }}
    />
  );
}

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`animate-pulse bg-white/10 rounded-lg ${className ?? ""}`}
    />
  );
}

export default function WeatherWidget({
  location,
  trekName,
}: WeatherWidgetProps) {
  const { data, isLoading, error } = useWeather(location);
  const [expanded, setExpanded] = useState(false);

  // Error / unavailable fallback
  if (error || (!isLoading && !data)) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="rounded-2xl overflow-hidden"
        style={{ background: "#1A2340" }}
        data-ocid="weather_widget"
      >
        <div className="p-6 flex flex-col items-center text-center gap-3">
          <span className="text-4xl" role="img" aria-label="Mountain">
            🏔️
          </span>
          <p className="text-white font-semibold text-base">
            Weather data unavailable for this trek location
          </p>
          <p className="text-white/60 text-sm">
            Live weather for {location} could not be loaded right now.
          </p>
          <a
            href={`https://wa.me/919999999999?text=Hi%2C+I%27d+like+to+book+${encodeURIComponent(trekName)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-2 bg-[#E87722] text-white font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-[#c96a1a] transition-colors"
            data-ocid="weather_widget.book_cta"
          >
            📩 Enquire About This Trek
          </a>
        </div>
      </motion.div>
    );
  }

  // Loading skeleton
  if (isLoading) {
    return (
      <div
        className="rounded-2xl p-6 space-y-4"
        style={{ background: "#1A2340" }}
        data-ocid="weather_widget.loading_state"
        aria-busy="true"
      >
        <div className="flex items-center justify-between">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-10 w-10 rounded-full" />
        </div>
        <div className="flex items-end gap-3">
          <Skeleton className="h-14 w-24" />
          <Skeleton className="h-5 w-28 mb-2" />
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-14" />
          ))}
        </div>
        <div className="flex gap-3 overflow-hidden">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-24 w-16 flex-shrink-0" />
          ))}
        </div>
      </div>
    );
  }

  const { current, forecast } = data!;

  const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="rounded-2xl overflow-hidden"
      style={{ background: "#1A2340" }}
      data-ocid="weather_widget"
    >
      {/* Header */}
      <div className="px-5 pt-5 pb-2 flex items-center justify-between">
        <div>
          <p className="text-white/60 text-xs font-medium uppercase tracking-wider">
            Current Weather
          </p>
          <p className="text-white font-semibold text-sm mt-0.5">{location}</p>
        </div>
        <WeatherIcon icon={current.icon} alt={current.condition} size={52} />
      </div>

      {/* Temp + condition — always visible */}
      <div className="px-5 pb-4">
        <div className="flex items-end gap-3">
          <span
            className="text-5xl font-bold leading-none"
            style={{ color: "#E87722" }}
          >
            {current.temp}°
          </span>
          <span className="text-white/80 text-base mb-1 capitalize font-medium">
            {capitalize(current.description || current.condition)}
          </span>
        </div>
      </div>

      {/* Stats row — desktop always visible, mobile behind toggle */}
      {/* Desktop: always shown */}
      <div className="hidden md:grid grid-cols-3 gap-px bg-white/5 mx-5 rounded-xl overflow-hidden mb-4">
        <div className="bg-white/5 px-4 py-3 flex flex-col items-center">
          <Droplets size={16} className="text-blue-300 mb-1" />
          <span className="text-white font-semibold text-sm">
            {current.humidity}%
          </span>
          <span className="text-white/50 text-xs">Humidity</span>
        </div>
        <div className="bg-white/5 px-4 py-3 flex flex-col items-center">
          <Wind size={16} className="text-teal-300 mb-1" />
          <span className="text-white font-semibold text-sm">
            {current.windSpeed} km/h
          </span>
          <span className="text-white/50 text-xs">Wind</span>
        </div>
        <div className="bg-white/5 px-4 py-3 flex flex-col items-center">
          <Thermometer size={16} className="text-orange-300 mb-1" />
          <span className="text-white font-semibold text-sm">
            {current.feelsLike}°C
          </span>
          <span className="text-white/50 text-xs">Feels Like</span>
        </div>
      </div>

      {/* Mobile: expand toggle */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="md:hidden w-full px-5 py-2.5 flex items-center justify-between text-white/60 hover:text-white transition-colors"
        aria-expanded={expanded}
        data-ocid="weather_widget.toggle"
      >
        <span className="text-xs font-medium">
          {expanded ? "Hide details" : "Show humidity, wind, feels like"}
        </span>
        {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            key="mobile-stats"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden"
          >
            <div className="grid grid-cols-3 gap-px bg-white/5 mx-5 rounded-xl overflow-hidden mb-4">
              <div className="bg-white/5 px-3 py-3 flex flex-col items-center">
                <Droplets size={15} className="text-blue-300 mb-1" />
                <span className="text-white font-semibold text-sm">
                  {current.humidity}%
                </span>
                <span className="text-white/50 text-xs">Humidity</span>
              </div>
              <div className="bg-white/5 px-3 py-3 flex flex-col items-center">
                <Wind size={15} className="text-teal-300 mb-1" />
                <span className="text-white font-semibold text-sm">
                  {current.windSpeed}
                </span>
                <span className="text-white/50 text-xs">km/h</span>
              </div>
              <div className="bg-white/5 px-3 py-3 flex flex-col items-center">
                <Thermometer size={15} className="text-orange-300 mb-1" />
                <span className="text-white font-semibold text-sm">
                  {current.feelsLike}°
                </span>
                <span className="text-white/50 text-xs">Feels Like</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 5-Day Forecast */}
      <div className="px-5 pb-5">
        <p className="text-white/50 text-xs font-medium uppercase tracking-wider mb-3">
          5-Day Forecast
        </p>
        <div
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide"
          data-ocid="weather_widget.forecast"
        >
          {forecast.map((day, i) => (
            <motion.div
              key={day.date}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.07, duration: 0.35 }}
              className="flex-shrink-0 flex flex-col items-center gap-1 bg-white/8 rounded-xl px-3 py-3 min-w-[64px]"
              style={{ background: "rgba(255,255,255,0.07)" }}
              data-ocid={`weather_widget.forecast.item.${i + 1}`}
            >
              <span className="text-white/70 text-xs font-semibold">
                {day.dayLabel}
              </span>
              <WeatherIcon icon={day.icon} alt={day.condition} size={36} />
              <span className="text-white font-bold text-xs">{day.high}°</span>
              <span className="text-white/40 text-xs">{day.low}°</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer attribution */}
      <div className="px-5 pb-3 text-center">
        <span className="text-white/25 text-xs">
          Powered by OpenWeatherMap · Updates every 60 min
        </span>
      </div>
    </motion.div>
  );
}
