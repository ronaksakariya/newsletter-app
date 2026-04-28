import apiClient from "./client";

export interface CampaignStats {
  campaignId: string;
  clicks: string;
  opens: string;
  uniqueSubscribers: string;
}

export const getCampaignStats = async (campaignId: string): Promise<CampaignStats> => {
  const response = await apiClient.get(`/click-stats/campaign/${campaignId}`);
  return response.data;
};

export interface CampaignLinkStats {
  link: string;
  url: string;
  clicks: number;
}

export const getCampaignLinks = async (campaignId: string): Promise<CampaignLinkStats[]> => {
  const response = await apiClient.get(`/click-stats/campaign/${campaignId}/links`);
  return response.data;
};
