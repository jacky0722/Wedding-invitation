import { useState, useEffect } from "react";
import { WeddingConfig, GuestRSVP } from "./types";
import { DEFAULT_WEDDING_CONFIG } from "./data/weddingData";

import WelcomeScreen from "./components/WelcomeScreen";
import Hero from "./components/Hero";
import Invitation from "./components/Invitation";
import RSVP from "./components/RSVP";
import Location from "./components/Location";

import { Heart, Stars } from "lucide-react";
import { motion } from "motion/react";

export default function App() {
  const [config, setConfig] = useState<WeddingConfig>(DEFAULT_WEDDING_CONFIG);
  const [guestRSVPs, setGuestRSVPs] = useState<GuestRSVP[]>([]);
  const [hasEntered, setHasEntered] = useState(false);

  // Hydrate configurations and existing registrants from local storage
  useEffect(() => {
    const savedConfig = localStorage.getItem("custom_wedding_config");
    if (savedConfig) {
      try {
        const parsed = JSON.parse(savedConfig);
        const isOldDummyForm = !parsed.googleFormUrl || parsed.googleFormUrl.includes("1FAIpQLSfD_lS8YlYOnD35M189E9oVv8X9YfJt2-8pU798F8Sg4N6SgA");
        
        // Check if logoUrl is valid data URL or web URL, otherwise use default
        const isCustomLogo = parsed.logoUrl && (parsed.logoUrl.startsWith("data:image/") || parsed.logoUrl.startsWith("http://") || parsed.logoUrl.startsWith("https://"));
        const isCustomEmblem = parsed.welcomeEmblemUrl && (parsed.welcomeEmblemUrl.startsWith("data:image/") || parsed.welcomeEmblemUrl.startsWith("http://") || parsed.welcomeEmblemUrl.startsWith("https://"));

        const updatedConfig = {
          ...parsed,
          groomNameChinese: parsed.groomNameChinese || DEFAULT_WEDDING_CONFIG.groomNameChinese,
          brideNameChinese: parsed.brideNameChinese || DEFAULT_WEDDING_CONFIG.brideNameChinese,
          logoUrl: isCustomLogo ? parsed.logoUrl : DEFAULT_WEDDING_CONFIG.logoUrl,
          welcomeEmblemUrl: isCustomEmblem ? parsed.welcomeEmblemUrl : DEFAULT_WEDDING_CONFIG.welcomeEmblemUrl,
          googleFormUrl: DEFAULT_WEDDING_CONFIG.googleFormUrl,
          googleFormSubmitUrl: DEFAULT_WEDDING_CONFIG.googleFormSubmitUrl,
          googleMapsIframeUrl: DEFAULT_WEDDING_CONFIG.googleMapsIframeUrl,
          googleFormMapping: isOldDummyForm 
            ? DEFAULT_WEDDING_CONFIG.googleFormMapping 
            : {
                ...DEFAULT_WEDDING_CONFIG.googleFormMapping,
                ...(parsed.googleFormMapping || {})
              },
          useGoogleFormDirectPost: true,
          images: (parsed.images && Array.isArray(parsed.images) && parsed.images.length > 0) 
            ? parsed.images.map((img: { id: string; url: string; caption?: string }, idx: number) => {
                const isValidCustomImg = img.url && (img.url.startsWith("data:image/") || img.url.startsWith("http://") || img.url.startsWith("https://"));
                if (!isValidCustomImg) {
                  return { ...img, url: DEFAULT_WEDDING_CONFIG.images[idx]?.url || DEFAULT_WEDDING_CONFIG.images[0].url };
                }
                return img;
              })
            : DEFAULT_WEDDING_CONFIG.images
        };
        setConfig(updatedConfig);
      } catch (err) {
        console.error("Failed to parse stored wedding config:", err);
      }
    }

    const savedRSVPs = localStorage.getItem("guest_rsvps");
    if (savedRSVPs) {
      try {
        setGuestRSVPs(JSON.parse(savedRSVPs));
      } catch (err) {
        console.error("Failed to parse stored guest RSVPs:", err);
      }
    }
  }, []);

  // Handler to add a guest registration to local state storage
  const handleNewLocalRSVP = (newRSVP: GuestRSVP) => {
    const updated = [newRSVP, ...guestRSVPs];
    setGuestRSVPs(updated);
    localStorage.setItem("guest_rsvps", JSON.stringify(updated));
  };

  return (
    <div className={`min-h-screen bg-brand-cream text-brand-charcoal selection:bg-brand-accent/20 selection:text-brand-charcoal antialiased ${!hasEntered ? "h-screen overflow-hidden" : "overflow-x-hidden"}`}>
      {/* Welcome Screen Cover with smooth reveal on click */}
      <WelcomeScreen config={config} onEnter={() => setHasEntered(true)} />

      {/* 1. Primary Announcement Title Screen */}
      <Hero config={config} />

      {/* 2. Invitation Copy and parental titles */}
      <Invitation config={config} />

      {/* 3. Attendance RSVP Form (Local or Google Form background POST) */}
      <RSVP 
        config={config} 
        onNewLocalRSVP={handleNewLocalRSVP} 
      />

      {/* 4. Venue location, Maps, and Transport Info */}
      <Location config={config} />

      {/* 5. Footer details */}
      <footer className="bg-brand-cream py-20 px-6 border-t border-brand-beige text-center select-none" id="wedding-footer">
        <div className="max-w-md mx-auto space-y-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="flex items-center justify-center gap-2 text-brand-accent/75"
          >
            <Stars size={14} className="animate-pulse" />
            <span className="font-serif italic text-xs tracking-[0.25em] uppercase font-light">With Sincerest Love</span>
            <Stars size={14} className="animate-pulse" />
          </motion.div>
 
          <div className="space-y-1">
            <h5 className="font-serif text-lg tracking-[0.2em] text-brand-charcoal font-medium">
              {config.groomName} <Heart size={10} className="inline fill-brand-accent text-brand-accent mx-1.5 align-middle" /> {config.brideName}
            </h5>
            <p className="text-[10px] text-neutral-500 tracking-[0.1em] font-sans font-light">
              獻上我們一生最真摯的誠邀，期待與您寫下浪漫的午後回憶
            </p>
          </div>
 
          <div className="h-[0.5px] w-12 bg-brand-beige mx-auto" />
 
          {/* Slogans credit footer rules compliance (no unrequested telemetry/advertising) */}
          <div className="space-y-1.5 text-[9.5px] text-neutral-400 font-light tracking-wide font-sans">
            <p>© {new Date().getFullYear()} • Grassy Flower studio • 祝您生活順心</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
