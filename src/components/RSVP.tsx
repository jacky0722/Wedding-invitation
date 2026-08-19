import React, { useState } from "react";
import { WeddingConfig, GuestRSVP } from "../types";
import { Send, CheckCircle, ExternalLink, Users, ClipboardCheck, MessageSquare, Gift } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface RSVPProps {
  config: WeddingConfig;
  onNewLocalRSVP: (newRSVP: GuestRSVP) => void;
}

export default function RSVP({ config, onNewLocalRSVP }: RSVPProps) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    attendance: "will_attend",
    guestCount: "",
    relationship: "mutual",
    dietaryPreference: "葷食",
    cookieBrandGuess: "",
    allergicDetails: "",
    needsBabyChair: false,
    babyChairCount: 1,
    congratulationMessage: "",
  });

  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [showEmbedForm, setShowEmbedForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleSelectAttendance = (option: "will_attend" | "unable_to_attend") => {
    setFormData((prev) => ({
      ...prev,
      attendance: option,
    }));
  };

  const handleSubmitLocal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.attendance === "will_attend") {
      if (!formData.name.trim() || !formData.phone.trim()) {
        alert("請填寫您的姓名與聯絡電話！");
        return;
      }
      if (!formData.guestCount.trim()) {
        alert("請填寫出席人數！");
        return;
      }
    } else {
      if (!formData.name.trim()) {
        alert("請填寫您的貴賓姓名！");
        return;
      }
    }

    setIsSubmitting(true);
    
    // Construct Google Form Direct POST request body
    const submitUrl = config.googleFormSubmitUrl || "https://docs.google.com/forms/d/1I5xECykK5wZ_b7_ohe1Cs1fONi930RyGiNrcyTem6aw/formResponse";
    if (submitUrl) {
      try {
        const formBody = new URLSearchParams();
        const nameKey = config.googleFormMapping?.nameEntry || "entry.2104010089";
        const phoneKey = config.googleFormMapping?.phoneEntry || "entry.633040305";
        const attendanceKey = config.googleFormMapping?.attendanceEntry || "entry.1729558301";
        const relationshipKey = config.googleFormMapping?.relationshipEntry || "entry.1072805887";
        const guestCountKey = config.googleFormMapping?.guestCountEntry || "entry.3727415";
        const dietaryKey = config.googleFormMapping?.dietaryEntry || "entry.1181560446";
        const allergiesKey = config.googleFormMapping?.allergiesEntry || "entry.1637507468";
        const babyChairKey = config.googleFormMapping?.babyChairEntry || "entry.1325190887";
        const cookieBrandKey = config.googleFormMapping?.cookieBrandEntry || "entry.1873640532";
        const messageKey = config.googleFormMapping?.messageEntry || "entry.699009419";
        
        // 1. 姓名 (Name) - Required
        if (nameKey && formData.name.trim()) {
          formBody.append(nameKey, formData.name.trim());
        }
        
        // 2. 聯絡電話 (Phone) - Optional: only append if filled in
        if (phoneKey && formData.phone.trim()) {
          formBody.append(phoneKey, formData.phone.trim());
        }
        
        // 3. 出席意願 (Attendance: "出席" | "不出席")
        if (attendanceKey) {
          const attVal = formData.attendance === "will_attend" ? "出席" : "不出席";
          formBody.append(attendanceKey, attVal);
        }
        
        if (formData.attendance === "will_attend") {
          // 4. 與親友關係 (Relationship: "男方親友" | "女方親友" | "共同朋友")
          if (relationshipKey) {
            const relVal = formData.relationship === "groom" ? "男方親友" : 
                           formData.relationship === "bride" ? "女方親友" : "共同朋友";
            formBody.append(relationshipKey, relVal);
          }

          // 5. 出席人數 (Guest Count - 詳答 / 開放填寫)
          if (guestCountKey) {
            const gcVal = formData.guestCount ? formData.guestCount.trim() : "1人";
            formBody.append(guestCountKey, gcVal);
          }

          // 6. 飲食偏好 (Dietary: "葷食" | "素食")
          if (dietaryKey) {
            formBody.append(dietaryKey, formData.dietaryPreference || "葷食");
          }

          // 7. 過敏特殊飲食需求 (Allergies) - Optional: only append if filled in
          if (allergiesKey && formData.allergicDetails.trim()) {
            formBody.append(allergiesKey, formData.allergicDetails.trim());
          }

          // 8. 嬰兒座椅需求 (Baby Chair: "不需要" | "1張" | "2張")
          if (babyChairKey) {
            const numChair = Number(formData.babyChairCount);
            const babyVal = formData.needsBabyChair ? (numChair >= 2 ? "2張" : "1張") : "不需要";
            formBody.append(babyChairKey, babyVal);
          }

          // 9. 猜我們的喜餅品牌 (Cookie Brand Guess) - Optional: only append if filled in
          if (cookieBrandKey && formData.cookieBrandGuess.trim()) {
            formBody.append(cookieBrandKey, formData.cookieBrandGuess.trim());
          }
        }
        
        // 10. 給新人的祝福話 (Message) - Optional: only append if filled in
        if (messageKey && formData.congratulationMessage.trim()) {
          formBody.append(messageKey, formData.congratulationMessage.trim());
        }

        // Post cross-origin to Google Forms using CORS-bypass fetch mode
        await fetch(submitUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formBody.toString(),
        });
      } catch (err) {
        console.error("Failed to post RSVP directly to Google Form backend:", err);
      }
    }

    // Simulate minor delay for polished submission state
    setTimeout(() => {
      const record: GuestRSVP = {
        id: "rsvp-" + Date.now(),
        name: formData.name.trim(),
        phone: formData.phone.trim() || (formData.attendance === "unable_to_attend" ? "未提供" : ""),
        attendance: formData.attendance as "will_attend" | "unable_to_attend",
        guestCount: formData.attendance === "will_attend" ? (formData.guestCount.trim() || "1人") : "0",
        relationship: formData.relationship as any,
        cookieBrandGuess: formData.attendance === "will_attend" ? formData.cookieBrandGuess.trim() : "",
        allergicDetails: formData.attendance === "will_attend" ? formData.allergicDetails.trim() : "",
        needsBabyChair: formData.attendance === "will_attend" ? formData.needsBabyChair : false,
        babyChairCount: formData.attendance === "will_attend" && formData.needsBabyChair ? Number(formData.babyChairCount) : 0,
        congratulationMessage: formData.congratulationMessage.trim(),
        submittedAt: new Date().toLocaleString("zh-TW"),
      };

      onNewLocalRSVP(record);
      setIsSubmitting(false);
      setIsSubmitSuccessful(true);
      
      // Reset form fields
      setFormData({
        name: "",
        phone: "",
        attendance: "will_attend",
        guestCount: "",
        relationship: "mutual",
        dietaryPreference: "葷食",
        cookieBrandGuess: "",
        allergicDetails: "",
        needsBabyChair: false,
        babyChairCount: 1,
        congratulationMessage: "",
      });
    }, 1200);
  };

  return (
    <section className="bg-white py-24 px-6 relative scroll-mt-6" id="wedding-rsvp-section">
      <div id="rsvp-section" className="absolute -top-12" />
      <div className="max-w-xl mx-auto">
        {/* Header Label */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-16 text-center select-none"
        >
          <ClipboardCheck size={18} className="text-brand-accent mb-2.5" />
          <h4 className="font-serif text-lg tracking-[0.2em] text-brand-charcoal font-medium">出席回函調查</h4>
          <span className="text-[10px] text-neutral-400 font-sans tracking-widest font-light uppercase mt-1">Guest Attendance RSVP</span>
        </motion.div>

        {config.useGoogleForm ? (
          /* ================= GOOGLE FORM MODE ================= */
          <div className="flex flex-col items-center space-y-8 text-center" id="google-form-panel">
            <p className="font-serif text-sm tracking-widest text-neutral-500 max-w-sm leading-relaxed">
              為了提供極致的統計體驗，我們使用安全的 Google 表單來報名出席。請點擊下方按鈕填寫回信。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
              {/* Embed Modal Trigger */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowEmbedForm(true)}
                className="bg-brand-charcoal text-white text-xs tracking-[0.2em] py-3.5 px-6 rounded-full font-medium shadow-md transition-all duration-300 hover:bg-neutral-800 cursor-pointer flex items-center justify-center gap-2"
                id="rsvp-google-embed-btn"
              >
                <span>在網頁中直接填寫</span>
              </motion.button>

              {/* Direct Link External */}
              <motion.a
                href={config.googleFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="border border-neutral-300 text-brand-charcoal hover:border-neutral-800 bg-white text-xs tracking-[0.2em] py-3.5 px-6 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-2"
                id="rsvp-google-external-lnk"
              >
                <span>開啟新分頁填寫</span>
                <ExternalLink size={12} />
              </motion.a>
            </div>

            {/* Embedded Inline Portal Frame */}
            <AnimatePresence>
              {showEmbedForm && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="fixed inset-0 z-50 bg-neutral-900/40 backdrop-blur-md flex items-center justify-center p-4 select-none"
                  id="google-form-modal-backdrop"
                >
                  <div className="bg-white w-full max-w-2xl h-[85vh] rounded-3xl overflow-hidden flex flex-col shadow-2xl border border-neutral-100">
                    {/* Frame Header Controls */}
                    <div className="bg-white border-b border-neutral-100 py-3.5 px-6 flex justify-between items-center">
                      <div className="flex items-center gap-2 text-brand-charcoal text-sm font-semibold tracking-wider font-serif">
                        <ClipboardCheck size={16} className="text-brand-accent" />
                        <span>Google 表單線上大會回函</span>
                      </div>
                      <button
                        onClick={() => setShowEmbedForm(false)}
                        className="text-xs text-neutral-400 hover:text-brand-charcoal underline select-none tracking-widest cursor-pointer"
                        id="google-form-modal-close"
                      >
                        關閉視窗
                      </button>
                    </div>

                    {/* Form Embed Frame loading */}
                    <div className="grow relative bg-brand-cream/10">
                      <iframe
                        src={config.googleFormUrl}
                        width="100%"
                        height="100%"
                        style={{ border: "none" }}
                        title="Wedding RSVP Google Form"
                        className="w-full h-full"
                        referrerPolicy="no-referrer"
                      >
                        載入中...
                      </iframe>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          /* ================= LOCAL FORM MODE ================= */
          <div className="relative" id="local-form-panel">
            <AnimatePresence mode="wait">
              {isSubmitSuccessful ? (
                /* Success Message Dialog */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-brand-cream/60 border border-brand-beige rounded-2xl p-8 text-center space-y-4 select-none"
                  id="rsvp-success-banner"
                >
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto border border-emerald-100">
                    <CheckCircle className="text-emerald-500" size={24} />
                  </div>
                  <h5 className="font-serif text-lg tracking-widest text-brand-charcoal font-semibold">回函提交成功！</h5>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-xs mx-auto">
                    謝謝您的點記與配合，這份溫暖的回答已成功轉達至新人和婚禮企劃，我們滿懷期待與您在當天相聚。
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setIsSubmitSuccessful(false)}
                    className="mt-2 text-[11px] font-medium tracking-widest text-brand-accent hover:text-brand-charcoal transition-colors border-b border-brand-accent/40 select-none pb-0.5"
                  >
                    再填寫一筆其他親友資料
                  </motion.button>
                </motion.div>
              ) : (
                /* Gorgeous Minimalist Form Inputs */
                <motion.form
                  onSubmit={handleSubmitLocal}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                  id="rsvp-client-form"
                >
                  {/* Attendance Switcher Grid */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">出席狀態 Attendance *</label>
                    <div className="grid grid-cols-2 gap-3" id="attendance-toggle">
                      <button
                        type="button"
                        onClick={() => handleSelectAttendance("will_attend")}
                        className={`py-4 px-4 rounded-xl text-xs tracking-widest font-serif transition-all duration-300 border flex items-center justify-center gap-1.5 cursor-pointer ${
                          formData.attendance === "will_attend"
                            ? "bg-brand-charcoal text-white border-brand-charcoal shadow-sm font-semibold"
                            : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                        }`}
                        id="attendance-attending-btn"
                      >
                        <CheckCircle size={14} className={formData.attendance === "will_attend" ? "text-white" : "opacity-0"} />
                        <span>開心出席宴席</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectAttendance("unable_to_attend")}
                        className={`py-3.5 sm:py-4 px-2 sm:px-4 rounded-xl text-xs tracking-widest font-serif transition-all duration-300 border flex items-center justify-center gap-1.5 cursor-pointer ${
                          formData.attendance === "unable_to_attend"
                            ? "bg-brand-charcoal text-white border-brand-charcoal shadow-sm font-semibold"
                            : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-400"
                        }`}
                        id="attendance-absent-btn"
                      >
                        <CheckCircle size={14} className={`shrink-0 ${formData.attendance === "unable_to_attend" ? "text-white" : "opacity-0"}`} />
                        <div className="text-center leading-snug">
                          <span className="block sm:inline">不克出席</span>
                          <span className="hidden sm:inline"> • </span>
                          <span className="block sm:inline text-[10.5px] sm:text-xs opacity-85 mt-0.5 sm:mt-0">獻上祝福</span>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* Form Core Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">貴賓姓名 Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="請填寫本名以利宴席安排"
                        className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                        id="rsvp-field-name"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">
                        聯絡電話 Phone {formData.attendance === "will_attend" ? "*" : "(選填)"}
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required={formData.attendance === "will_attend"}
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder={formData.attendance === "will_attend" ? "例如 0912345678" : "不克出席可不填"}
                        className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                        id="rsvp-field-phone"
                      />
                    </div>
                  </div>

                  <AnimatePresence mode="popLayout">
                    {formData.attendance === "will_attend" && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="overflow-hidden space-y-4"
                        id="extra-attendance-details"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          {/* Relationship */}
                          <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">與新人的關係 Relship *</label>
                            <select
                              name="relationship"
                              value={formData.relationship}
                              onChange={handleInputChange}
                              className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent bg-white transition-all duration-300"
                              id="rsvp-field-relationship"
                            >
                              <option value="groom">男方親友</option>
                              <option value="bride">女方親友</option>
                              <option value="mutual">共同朋友</option>
                            </select>
                          </div>

                          {/* Guest count (詳答開放填寫) */}
                          <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">出席人數 Guests *</label>
                            <input
                              type="text"
                              name="guestCount"
                              required={formData.attendance === "will_attend"}
                              value={formData.guestCount}
                              onChange={handleInputChange}
                              placeholder="例如：1位、2大1小"
                              className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                              id="rsvp-field-guestcount"
                            />
                          </div>

                          {/* Dietary preference */}
                          <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">飲食偏好 Dietary *</label>
                            <select
                              name="dietaryPreference"
                              value={formData.dietaryPreference}
                              onChange={handleInputChange}
                              className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent bg-white transition-all duration-300"
                              id="rsvp-field-dietary"
                            >
                              <option value="葷食">葷食</option>
                              <option value="素食">素食</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Open-ended question: Guess wedding favors/cookies brand */}
                          <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono flex items-center gap-1">
                              <Gift size={12} className="text-brand-accent/70 inline" />
                              <span>猜我們的喜餅品牌 Guess Wedding Favors Brand</span>
                            </label>
                            <input
                              type="text"
                              name="cookieBrandGuess"
                              value={formData.cookieBrandGuess}
                              onChange={handleInputChange}
                              placeholder="猜猜看我們選了哪一家美味喜餅..."
                              className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                              id="rsvp-field-cookiebrand"
                            />
                          </div>

                          {/* Special diet notes or other custom comments */}
                          <div className="space-y-1.5">
                            <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono">特殊過敏/備註 Allergies / Notes</label>
                            <input
                              type="text"
                              name="allergicDetails"
                              value={formData.allergicDetails}
                              onChange={handleInputChange}
                              placeholder="例如：全素、過敏海鮮、不吃蔥蒜"
                              className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                              id="rsvp-field-allergies"
                            />
                          </div>
                        </div>

                        {/* Baby Chair Settings */}
                        <div className="bg-brand-cream/45 border border-brand-beige/55 rounded-2xl p-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                          <div className="space-y-0.5">
                            <span className="text-xs text-brand-charcoal font-semibold flex items-center gap-1.5">
                              <Users size={13} className="text-brand-accent" />
                              是否需要嬰兒座位/餐椅？
                            </span>
                            <p className="text-[10px] text-neutral-400">若有同行小寶貝需要兒童專用配件，請提早告知。</p>
                          </div>
                          
                          <div className="flex items-center gap-3">
                            <label className="inline-flex items-center gap-1.5 text-xs text-neutral-600 cursor-pointer">
                              <input
                                type="checkbox"
                                name="needsBabyChair"
                                checked={formData.needsBabyChair}
                                onChange={handleCheckboxChange}
                                className="rounded text-brand-accent focus:ring-brand-accent h-4 w-4"
                                id="rsvp-field-babychair-chk"
                              />
                              <span>需要</span>
                            </label>
                            
                            {formData.needsBabyChair && (
                              <select
                                name="babyChairCount"
                                value={formData.babyChairCount}
                                onChange={handleInputChange}
                                className="py-1 px-2.5 text-[11px] text-brand-charcoal bg-white border border-neutral-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-accent"
                                id="rsvp-field-babychair-count"
                              >
                                {[1, 2, 3, 4].map((n) => (
                                  <option key={n} value={n}>{n} 張</option>
                                ))}
                              </select>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Congratulatory blessing text area */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-medium text-neutral-400 tracking-wider uppercase font-mono flex items-center gap-1">
                      <MessageSquare size={12} className="text-brand-accent/50" />
                      <span>給新人的真摯祝福 Congratulations Blessing</span>
                    </label>
                    <textarea
                      name="congratulationMessage"
                      rows={4}
                      value={formData.congratulationMessage}
                      onChange={handleInputChange}
                      placeholder="寫下您對 Jacky 與 Kelly 最真摯溫暖的婚姻祝福吧..."
                      className="w-full text-xs text-brand-charcoal border border-neutral-250 py-3.5 px-4 rounded-xl focus:outline-none focus:ring-1 focus:ring-brand-accent focus:border-brand-accent focus:bg-white resize-none transition-all duration-300"
                      id="rsvp-field-blessings"
                    />
                  </div>

                  {/* Submit Trigger Action Button */}
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    className="w-full bg-brand-charcoal text-white py-4 px-5 rounded-2xl text-xs tracking-[0.25em] font-serif font-medium transition-all duration-350 hover:bg-neutral-800 flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-50"
                    id="rsvp-submit-action-btn"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">傳送滿滿祝福中...</span>
                    ) : (
                      <>
                        <span>傳送回函與祝福</span>
                        <Send size={12} />
                      </>
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
