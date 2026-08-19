import { useState } from "react";
import { WeddingConfig } from "../types";
import { MapPin, Phone, Car, Bus, Copy, CheckCircle, Compass } from "lucide-react";
import { motion } from "motion/react";

interface LocationProps {
  config: WeddingConfig;
}

export default function Location({ config }: LocationProps) {
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(config.venueAddress).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const openInGoogleMaps = () => {
    const query = encodeURIComponent(config.venueName + " " + config.venueAddress);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  return (
    <section className="bg-brand-cream/40 py-24 px-6 border-y border-neutral-100" id="wedding-location-section">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-16 text-center select-none"
        >
          <Compass size={18} className="text-brand-accent mb-2.5" />
          <h4 className="font-serif text-lg tracking-[0.2em] text-brand-charcoal font-medium">宴會廳位置與交通指南</h4>
          <span className="text-[10px] text-neutral-400 font-sans tracking-widest font-light uppercase mt-1">Venue Location & Transportation</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Panel: Location Text & Copy Features */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex flex-col justify-between bg-white p-8 rounded-3xl border border-neutral-150/60 shadow-[0_12px_45px_rgba(42,42,42,0.015)]"
          >
            <div className="space-y-6">
              <div className="space-y-2 select-none">
                <span className="text-[10px] bg-brand-accent/15 text-brand-accent px-2.5 py-0.5 rounded-full font-sans font-medium tracking-wider">宴會大廳</span>
                <h5 className="font-serif text-xl text-brand-charcoal font-semibold mt-1.5">{config.venueName}</h5>
              </div>

              {/* Address detail */}
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="text-brand-accent shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs text-neutral-400 font-medium tracking-wide uppercase font-mono">地址 ADDRESS</p>
                    <p className="text-xs text-brand-charcoal font-serif tracking-wide leading-relaxed">{config.venueAddress}</p>
                  </div>
                </div>

                {/* Copier Actions */}
                <div className="flex gap-2.5 pl-6 pt-1 select-none">
                  <button
                    onClick={copyAddress}
                    className="flex items-center gap-1.5 text-[10.5px] font-medium text-brand-accent hover:text-brand-charcoal transition-colors border border-brand-accent/30 hover:border-brand-charcoal/40 py-1.5 px-3 rounded-lg bg-neutral-50/50 cursor-pointer"
                    id="copy-address-btn"
                  >
                    {copied ? (
                      <>
                        <CheckCircle size={11} className="text-emerald-500" />
                        <span className="text-emerald-600 font-semibold">已複製地址</span>
                      </>
                    ) : (
                      <>
                        <Copy size={11} />
                        <span>複製地址</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={openInGoogleMaps}
                    className="flex items-center gap-1.5 text-[10.5px] font-medium text-neutral-500 hover:text-brand-charcoal transition-colors border border-neutral-200 hover:border-neutral-400 py-1.5 px-3 rounded-lg bg-white cursor-pointer"
                    id="open-maps-navigation-btn"
                  >
                    <span>開啟導航</span>
                  </button>
                </div>
              </div>

              {/* Phone detail */}
              <div className="flex items-start gap-2.5 pt-2">
                <Phone size={15} className="text-brand-accent shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs text-neutral-400 font-medium tracking-wide uppercase font-mono">電話 TELEPHONE</p>
                  <a 
                    href={`tel:${config.venuePhone}`} 
                    className="text-xs text-brand-charcoal font-serif tracking-widest hover:underline"
                  >
                    {config.venuePhone}
                  </a>
                </div>
              </div>
            </div>

            {/* General reminder notice */}
            <div className="mt-8 pt-6 border-t border-neutral-100 select-none bg-neutral-50/50 -mx-8 -mb-8 p-8 rounded-b-3xl">
              <p className="text-[10.5px] text-neutral-400 leading-relaxed font-sans font-light">
                * 溫馨提示：婚禮當日適逢週末假期，周圍車流量可能較大，歡迎嘉賓提前 20 分鐘出發，以便順利入場與合影喔！
              </p>
            </div>
          </motion.div>

          {/* Right Panel: Embedded Map Panel */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 h-[350px] lg:h-auto min-h-[300px] bg-white rounded-3xl border border-neutral-150/60 p-3.5 shadow-[0_12px_45px_rgba(42,42,42,0.015)] overflow-hidden flex flex-col"
          >
            <div className="grow rounded-2xl overflow-hidden bg-neutral-100 relative">
              <iframe
                src={config.googleMapsIframeUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title={`${config.venueName} Google Map`}
                className="w-full h-full grayscale-[15%] transition-all duration-700 hover:grayscale-0"
                id="location-google-map-iframe"
              />
            </div>
          </motion.div>

        </div>

        {/* Transportation directions cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8" id="transportation-guides-grid">
          {/* Card 1: Driving */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-7 rounded-3xl border border-neutral-150/60 shadow-[0_12px_40px_rgba(42,42,42,0.01)] flex gap-4 select-none"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-150 flex items-center justify-center text-brand-accent shrink-0">
              <Car size={18} />
            </div>
            <div className="space-y-1.5">
              <h6 className="font-serif text-sm text-brand-charcoal font-semibold tracking-wide">開車前往 & 專屬停車資訊</h6>
              <div className="text-xs text-neutral-500 leading-relaxed font-sans space-y-1 font-light">
                <p>• <strong>導航定位</strong>：請設定「台北萬豪酒店」或「台北市中山區樂群二路 199 號」。</p>
                <p>• <strong>國道交流道</strong>：國道一號（中山高）堤頂交流道下，直行堤頂大道二段，右轉樂群二路即達。</p>
                <p>• <strong>專屬停車場</strong>：萬豪酒店附設地下 B2–B4 停車場，參與喜宴賓客可享免費停車折抵（請於 36 樓迎賓櫃檯辦理）。</p>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Transit */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-7 rounded-3xl border border-neutral-150/60 shadow-[0_12px_40px_rgba(42,42,42,0.01)] flex gap-4 select-none"
          >
            <div className="w-10 h-10 rounded-full bg-neutral-50 border border-neutral-150 flex items-center justify-center text-brand-accent shrink-0">
              <Bus size={18} />
            </div>
            <div className="space-y-1.5">
              <h6 className="font-serif text-sm text-brand-charcoal font-semibold tracking-wide">搭乘捷運、公車、高鐵</h6>
              <div className="text-xs text-neutral-500 leading-relaxed font-sans space-y-1 font-light">
                <p>• <strong>台北捷運</strong>：搭乘捷運文湖線（棕線）至「劍南路站」3 號出口，沿敬業三路步行約 8–10 分鐘，或樂群二路左轉即達。</p>
                <p>• <strong>市區公車</strong>：搭乘 21、28、33、72、208、222、247、267、287區、620、棕16、紅3 至「敬業三路口」或「美麗華」站下車。</p>
                <p>• <strong>高鐵/台鐵</strong>：至「台北車站」或「南港車站」轉乘捷運文湖線至劍南路站，或搭乘計程車約 20 分鐘車程。</p>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
