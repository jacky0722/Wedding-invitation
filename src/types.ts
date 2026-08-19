export interface WeddingConfig {
  logoUrl?: string;
  welcomeEmblemUrl?: string;
  groomName: string;
  groomNameChinese?: string;
  groomParentFather: string;
  groomParentMother: string;
  brideName: string;
  brideNameChinese?: string;
  brideParentFather: string;
  brideParentMother: string;
  weddingDate: string; // YYYY-MM-DD format
  weddingTime: string; // e.g. "12:00"
  weddingTimeLabel: string;
  weddingTimeDetails: string;
  invitationTitle: string;
  invitationText: string;
  venueName: string;
  venueAddress: string;
  venuePhone: string;
  googleMapsIframeUrl: string;
  googleFormUrl: string;
  useGoogleForm: boolean;
  googleFormSubmitUrl: string;
  googleFormMapping: {
    nameEntry: string;
    phoneEntry: string;
    attendanceEntry: string;
    guestCountEntry: string;
    relationshipEntry: string;
    dietaryEntry: string;
    allergiesEntry: string;
    babyChairEntry: string;
    cookieBrandEntry?: string;
    messageEntry: string;
  };
  useGoogleFormDirectPost: boolean;
  images: {
    id: string;
    url: string;
    caption: string;
  }[];
}

export interface GuestRSVP {
  id: string;
  name: string;
  phone: string;
  attendance: "will_attend" | "unable_to_attend";
  guestCount: string | number;
  relationship: "groom" | "bride" | "mutual" | "other";
  dietaryPreference?: string;
  allergicDetails: string;
  needsBabyChair: boolean;
  babyChairCount: number;
  cookieBrandGuess?: string;
  congratulationMessage: string;
  submittedAt: string;
}
