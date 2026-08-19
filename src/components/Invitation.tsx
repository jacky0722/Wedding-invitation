import { WeddingConfig } from "../types";
import { Heart } from "lucide-react";
import { motion } from "motion/react";

interface InvitationProps {
  config: WeddingConfig;
}

export default function Invitation({ config }: InvitationProps) {
  return (
    <section 
      className="bg-white py-24 px-6 relative overflow-hidden" 
      id="wedding-invitation-section"
    >
      {/* Decorative leaf motifs or subtle ambient shapes */}
      <div className="absolute top-1/2 left-0 w-44 h-72 rounded-r-full bg-brand-cream/60 blur-2xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-44 h-72 rounded-l-full bg-amber-50/40 blur-2xl pointer-events-none" />

      <div className="max-w-xl mx-auto flex flex-col items-center">
        {/* Top small icon decoration */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-8 flex items-center justify-center gap-2 text-brand-accent"
        >
          <span className="h-[0.5px] w-8 bg-brand-accent/40" />
          <Heart size={14} className="fill-brand-accent text-brand-accent opacity-75" />
          <span className="h-[0.5px] w-8 bg-brand-accent/40" />
        </motion.div>

        {/* Dynamic Title */}
        <motion.h3 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1, duration: 1 }}
          className="font-serif text-2xl tracking-[0.25em] text-brand-charcoal font-medium text-center mb-8"
          id="invitation-heading"
        >
          {config.invitationTitle}
        </motion.h3>

        {/* Invitation Text Body */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2, duration: 1.2 }}
          className="w-full text-center text-neutral-600 font-sans leading-relaxed tracking-[0.14em] text-sm md:text-md px-4 space-y-4 font-light mb-16"
          id="invitation-body-text"
        >
          {config.invitationText.split("\n\n").map((para, i) => (
            <p key={i} className="whitespace-pre-line">{para}</p>
          ))}
        </motion.div>

        {/* Simple elegant couple title */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 1.2 }}
          className="w-full text-center py-6 select-none"
        >
          <div className="flex justify-center items-center gap-4 text-brand-charcoal font-serif mb-2">
            <span className="text-2xl tracking-[0.2em] font-medium">
              {config.groomNameChinese || "白庭宇"}
            </span>
            <span className="text-xs text-neutral-400 font-light">&</span>
            <span className="text-2xl tracking-[0.2em] font-medium">
              {config.brideNameChinese || "李佳曄"}
            </span>
          </div>
          <p className="text-xs text-neutral-400 font-light tracking-[0.25em] font-sans uppercase">誠摯邀請您與我們同慶</p>
        </motion.div>
      </div>
    </section>
  );
}
