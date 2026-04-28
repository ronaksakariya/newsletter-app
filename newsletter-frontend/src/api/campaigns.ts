import apiClient from "./client";

export interface Campaign {
  id: string;
  subject: string;
  content: string;
  targetUrl: string | null;
  list?: { id: string; name: string };
  organization?: { id: string; name: string };
  opened: number;
  createdAt: string;
}

export interface CreateCampaignData {
  subject: string;
  content: string;
  listId: string;
  organizationId: string;
  targetUrl?: string;
}

export const getCampaigns = async (): Promise<Campaign[]> => {
  const response = await apiClient.get("/campaigns");
  return response.data;
};

export const createCampaign = async (data: CreateCampaignData): Promise<Campaign> => {
  const response = await apiClient.post("/campaigns", data);
  return response.data;
};

export const sendCampaign = async (id: string, filters?: Record<string, unknown>): Promise<unknown> => {
  const response = await apiClient.post(`/campaigns/${id}/send`, filters || {});
  return response.data;
};
