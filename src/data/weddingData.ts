import { WeddingConfig } from "../types";
import heroImg from "../assets/images/20260721婚紗攝影-毛片-650.jpg";

export const DEFAULT_WEDDING_CONFIG: WeddingConfig = {
  logoUrl: "",
  welcomeEmblemUrl: "",
  groomName: "Jacky",
  groomNameChinese: "白庭宇",
  groomParentMother: "",
  groomParentFather: "白博文",
  brideName: "Kelly",
  brideNameChinese: "李佳曄",
  brideParentMother: "",
  brideParentFather: "李易諭",
  weddingDate: "2026-12-27",
  weddingTime: "12:00",
  weddingTimeLabel: "中午 12:00 準時入席",
  weddingTimeDetails: "11:30 迎賓酒會 | 12:00 證婚儀式與盛大午宴",
  invitationTitle: "誠摯邀請 共享喜悅",
  invitationText: "在彼此身邊，我們總能一起笑、一起鬧，也支持彼此追尋理想\n\n而我們很幸運，生命裡始終有家人無條件的愛，也有珍貴的摯友相伴。\n\n在這個別具意義的日子，邀請您與我們共享喜悅，也收藏相聚的美好",
  venueName: "台北萬豪酒店 36 樓 寰宇廳 (Marriott 36F)",
  venueAddress: "台北市中山區樂群二路 199 號 36 樓",
  venuePhone: "02-8502-9999",
  googleMapsIframeUrl: "https://maps.google.com/maps?q=%E5%8F%B0%E5%8C%97%E8%90%AC%E8%B1%AA%E9%85%92%E5%BA%97&t=&z=16&ie=UTF8&iwloc=&output=embed",
  googleFormUrl: "https://docs.google.com/forms/d/1I5xECykK5wZ_b7_ohe1Cs1fONi930RyGiNrcyTem6aw/viewform",
  useGoogleForm: false, // Default to gorgeous interactive built-in form
  useGoogleFormDirectPost: true, // Auto post responses directly to Google Form backend
  googleFormSubmitUrl: "https://docs.google.com/forms/d/1I5xECykK5wZ_b7_ohe1Cs1fONi930RyGiNrcyTem6aw/formResponse",
  googleFormMapping: {
    nameEntry: "entry.2104010089",
    phoneEntry: "entry.633040305",
    attendanceEntry: "entry.1729558301",
    relationshipEntry: "entry.1072805887",
    guestCountEntry: "entry.3727415",
    dietaryEntry: "entry.1181560446",
    allergiesEntry: "entry.1637507468",
    babyChairEntry: "entry.1325190887",
    cookieBrandEntry: "entry.1873640532",
    messageEntry: "entry.699009419"
  },
  images: [
    {
      id: "img-1",
      url: heroImg,
      caption: "Save the Date - Jacky & Kelly"
    },
    {
      id: "img-2",
      url: heroImg,
      caption: "Save the Date - Jacky & Kelly"
    }
  ]
};
