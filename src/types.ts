export interface UserData {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  sessionId: string;
}

export type DonationData = {
  donationId: number;
  amount: number;
  message?: string;
  date: Date;
  userId: number;
  campaignId: number;
};

export type CampaignData = {
  campaignId: number;
  title: string;
  description: string;
  goalAmount: number;
  startDate: Date;
  endDate: Date;
  rating: number;
};

export interface HistoryRecord {
  historyId: number;
  userId: number;
  campaignId: number;
  donationId: Date;
}
