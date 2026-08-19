import { useEffect, useState } from "react";
import { WeddingConfig } from "../types";
import { Calendar, MapPin, Heart } from "lucide-react";
import { motion } from "motion/react";

interface HeroProps {
  config: WeddingConfig;
}

export default function Hero({ config }: HeroProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDateStr = `${config.weddingDate}T${config.weddingTime || "12:00"}:00`;
      const difference = +new Date(targetDateStr) - +new Date();
      
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
        isPassed: false,
      });
    };

    calculateTimeLeft();
    const interval = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(interval);
  }, [config.weddingDate, config.weddingTime]);

  const formatDateTaiwan = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = date.getMonth() + 1;
      const day = date.getDate();
      const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
      const dayOfWeek = weekdays[date.getDay()];
      return `${year} 年 ${month} 月 ${day} 日 (${dayOfWeek}) 午宴`;
    } catch {
      return dateStr;
    }
  };

  const formatDateDots = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year} . ${month} . ${day}`;
    } catch {
      return dateStr;
    }
  };

  return (
    <section 
      className="relative h-screen min-h-[760px] w-full flex flex-col justify-between overflow-hidden select-none bg-white" 
      id="wedding-hero-section"
    >
      {/* 1. Background layer: Enlarged soft faded wedding photo (matching user reference image) */}
      <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden bg-stone-100">
        <img
          src={config.images[0]?.url || "/images/wedding-hero.jpg"}
          alt=""
          className="w-full h-full object-cover scale-110 opacity-40 filter brightness-105 contrast-[0.95]"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/images/wedding-hero.jpg";
          }}
        />
        {/* Soft warm/sepia atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-stone-100/60 via-amber-50/30 to-stone-100/70 backdrop-blur-[3px]" />
      </div>

      {/* 2. Brand navigation bar - Consistent white/green palette */}
      <header className="relative z-10 w-full px-6 md:px-12 h-16 md:h-20 flex items-center justify-between border-b border-brand-beige/45 bg-white">
        {/* Left Title / Monogram */}
        <div className="flex items-center">
          <span className="font-serif tracking-[0.15em] text-lg md:text-xl text-brand-charcoal font-light">
            {config.groomName} <span className="italic text-brand-accent">&</span> {config.brideName}
          </span>
        </div>

        {/* Nav list - elegant deep green-charcoal links */}
        <div className="flex items-center gap-6 md:gap-8 ml-auto z-10">
          <nav className="hidden sm:flex items-center gap-8 text-[11px] uppercase tracking-[0.2em] text-brand-charcoal/80 font-sans font-medium">
            <a href="#wedding-invitation-section" className="hover:text-brand-accent transition-colors duration-300">Invitation</a>
            <a href="#wedding-location-section" className="hover:text-brand-accent transition-colors duration-300">Location</a>
          </nav>

          {/* Elegant outlined CTA button */}
          <a
            href="#wedding-rsvp-section"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-brand-accent/40 rounded-full text-brand-accent text-xs font-sans tracking-widest hover:bg-brand-accent hover:text-white transition-all duration-300 shadow-xs cursor-pointer"
          >
            <Heart size={12} className="fill-brand-accent/20" />
            <span>出席回覆</span>
          </a>
        </div>
      </header>

      {/* 3. Breathtaking Horizontal Landscape Framed Photo & Overlay Calligraphy Layout */}
      <div className="relative z-10 flex-grow flex items-center justify-center px-4 py-6 md:py-10">
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[340px] sm:max-w-[400px] md:max-w-[440px] flex flex-col items-center select-none"
        >
          {/* Portrait Photo Box - Clean elegant white studio frame */}
          <div className="relative aspect-[3/4] w-full rounded-[1px] shadow-[0_20px_50px_rgba(0,0,0,0.18)] bg-neutral-200">
            {/* Main Wedding Photo */}
            <div className="w-full h-full overflow-hidden rounded-[1px]">
              <img
                src={config.images[0]?.url || "/images/wedding-hero.jpg"}
                alt={`${config.groomName} & ${config.brideName}`}
                className="w-full h-full object-cover object-top sm:object-center brightness-[0.98] contrast-[1.02] transition-transform duration-1000 hover:scale-105"
                loading="eager"
                onError={(e) => {
                  const target = e.currentTarget;
                  // If imported hashed asset fails or path was broken, fallback to static public asset
                  if (target.src && !target.src.includes("/images/wedding-hero.jpg")) {
                    target.src = "/images/wedding-hero.jpg";
                  }
                }}
              />
            </div>

            {/* Subtle Gradient Overlay for overlay text legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none rounded-[1px]" />

            {/* Overlaid Cursive Calligraphy Names across lower portion */}
            <div className="absolute bottom-10 sm:bottom-12 md:bottom-14 left-1/2 -translate-x-1/2 w-[115%] sm:w-[120%] flex items-center justify-center pointer-events-none z-20">
              <div className="flex items-center justify-center gap-2 sm:gap-3 md:gap-4 text-white text-center w-full drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]">
                <span className="font-script text-4xl sm:text-5xl md:text-6xl font-normal leading-none tracking-wide text-white whitespace-nowrap">
                  {config.groomName}
                </span>
                <span className="font-sans text-[10px] sm:text-[12px] md:text-xs tracking-[0.25em] text-white/90 font-light pt-1 sm:pt-2">
                  &
                </span>
                <span className="font-script text-4xl sm:text-5xl md:text-6xl font-normal leading-none tracking-wide text-white whitespace-nowrap">
                  {config.brideName}
                </span>
              </div>
            </div>

            {/* Date at the bottom inside photo frame */}
            <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 text-center z-10 pointer-events-none">
              <span className="text-[10px] sm:text-xs font-sans tracking-[0.3em] text-white/90 font-light drop-shadow-[0_1px_5px_rgba(0,0,0,0.85)]">
                {formatDateDots(config.weddingDate)}
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 4. Elegant footer with consistent translucent green-white styling */}
      <footer className="relative z-10 w-full px-6 py-4.5 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4 border-t border-brand-beige/40 bg-white/40 backdrop-blur-md">
        {/* Date and Location indicators */}
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 text-brand-charcoal/80 text-[11px] tracking-[0.16em] font-sans font-semibold">
          <span className="flex items-center gap-2 font-serif text-brand-accent/90">
            <Calendar size={13} />
            {formatDateTaiwan(config.weddingDate)}
          </span>
          <span className="hidden md:inline text-brand-beige/80">|</span>
          <span className="flex items-center gap-2 text-center md:text-left">
            <MapPin size={13} className="text-brand-accent/80" />
            {config.venueName}
          </span>
        </div>

        {/* Floating Countdown timer block */}
        <div className="flex items-center gap-2 text-brand-charcoal bg-white/70 backdrop-blur-md py-1.5 px-4 rounded-full border border-brand-beige text-[10.5px] font-sans tracking-widest font-medium">
          {timeLeft.isPassed ? (
            <span className="text-[10px] uppercase font-serif text-brand-accent font-semibold tracking-[0.15em]">✨ Happy Ever After ✨</span>
          ) : (
            <div className="flex items-center gap-2 text-[10.5px] font-mono">
              <span className="text-brand-accent font-bold">{String(timeLeft.days).padStart(2, "0")}d</span>
              <span className="opacity-30 font-serif text-[10px]">:</span>
              <span className="text-brand-accent font-bold">{String(timeLeft.hours).padStart(2, "0")}h</span>
              <span className="opacity-30 font-serif text-[10px]">:</span>
              <span className="text-brand-accent font-bold">{String(timeLeft.minutes).padStart(2, "0")}m</span>
              <span className="opacity-30 font-serif text-[10px]">:</span>
              <span className="text-brand-accent font-bold">{String(timeLeft.seconds).padStart(2, "0")}s</span>
            </div>
          )}
        </div>
      </footer>
    </section>
  );
}
