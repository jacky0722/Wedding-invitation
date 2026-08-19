import { useState } from "react";
import { Heart } from "lucide-react";
import { WeddingConfig } from "../types";

interface WelcomeScreenProps {
  config: WeddingConfig;
  onEnter: () => void;
}

export default function WelcomeScreen({ config, onEnter }: WelcomeScreenProps) {
  const [isExiting, setIsExiting] = useState(false);

  const handleEnterClick = () => {
    setIsExiting(true);
    setTimeout(() => {
      onEnter();
    }, 700);
  };

  if (isExiting) {
    return (
      <div 
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none bg-[#F7F9F6] transition-opacity duration-700 opacity-0 pointer-events-none"
      />
    );
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 select-none bg-[#F7F9F6]"
    >
      {/* Decorative artistic background lines */}
      <div className="absolute inset-4 border border-brand-accent/15 pointer-events-none rounded-[2px]" />
      <div className="absolute inset-8 border border-brand-accent/5 pointer-events-none rounded-[2px]" />
      
      <div className="relative z-10 max-w-md w-full text-center space-y-8 flex flex-col items-center">
        {/* Serif Invitation Label */}
        <div className="space-y-3 flex flex-col items-center pt-2">
          <span className="text-[11px] font-sans tracking-[0.35em] text-neutral-400 uppercase font-light">
            Wedding Invitation
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-brand-charcoal tracking-[0.1em] font-light">
            {config.groomName} <span className="font-serif italic text-brand-accent">&</span> {config.brideName}
          </h2>
        </div>

        {/* Simple Divider Line */}
        <div className="h-[0.5px] w-24 bg-brand-accent/35" />

        {/* Date Details */}
        <div className="space-y-1.5">
          <p className="font-serif text-sm tracking-[0.25em] text-brand-charcoal uppercase">
            Save the Date
          </p>
          <p className="text-[11px] font-mono tracking-[0.15em] text-neutral-400">
            {config.weddingDate ? config.weddingDate.replace(/-/g, " . ") : "2026 . 12 . 27"}
          </p>
        </div>

        {/* Elegant Interactive Button */}
        <div className="pt-6">
          <button
            type="button"
            onClick={handleEnterClick}
            className="relative group py-3 px-8 border border-brand-accent/30 rounded-none bg-white text-[11px] text-brand-accent uppercase tracking-[0.25em] font-medium font-sans hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all duration-300 cursor-pointer shadow-xs active:scale-95"
          >
            <span className="relative z-10 flex items-center gap-2">
              開啟邀請函
              <Heart size={10} className="fill-current animate-pulse shrink-0" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
