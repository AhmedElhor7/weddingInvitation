export interface WeddingSettingsPublic {
  groomName: string;
  brideName: string;
  displayTimeLabel: string;
  venueName: string | null;
  venueAddress: string | null;
  googleMapsUrl: string | null;
  contactPhone: string | null;
  whatsappNumber: string | null;
  invitationContent: string;
  closingContent: string;
  chatbotPublicInfo: string | null;
}

export interface WeddingRevealDate {
  weddingDate: string | null;
  weddingTime: string | null;
  displayTimeLabel: string;
}

export interface WeddingSettingsFull extends WeddingSettingsPublic, WeddingRevealDate {
  id: number;
  updatedAt: string | null;
}

export interface WeddingSettingsUpdateInput {
  groomName: string;
  brideName: string;
  weddingDate: string | null;
  weddingTime: string | null;
  displayTimeLabel: string;
  venueName: string | null;
  venueAddress: string | null;
  googleMapsUrl: string | null;
  contactPhone: string | null;
  whatsappNumber: string | null;
  invitationContent: string;
  closingContent: string;
  chatbotPublicInfo: string | null;
}
