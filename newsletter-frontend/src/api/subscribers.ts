import apiClient from "./client";

export interface Subscriber {
  id: string;
  email: string;
  customFields: {
    firstName?: string;
    lastName?: string;
    organization?: string;
    [key: string]: unknown;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedSubscribers {
  data: Subscriber[];
  total: number;
  page: number;
  limit: number;
}

export interface CreateSubscriberData {
  email: string;
  customFields?: object;
  organizationId?: string;
}

export interface PaginatedSubscribers {
  data: Subscriber[];
  total: number;
}

export const getSubscribers = async (page = 1, limit = 10): Promise<PaginatedSubscribers> => {
  const response = await apiClient.get("/subscribers", {
    params: { page, limit },
  });
  return response.data;
};

export const createSubscriber = async (data: CreateSubscriberData): Promise<Subscriber> => {
  const response = await apiClient.post("/subscribers", data);
  return response.data;
};
