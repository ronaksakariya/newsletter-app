import apiClient from "./client";

export interface JobCounts {
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  paused: number;
}

export interface QueueHealthResponse {
  click: JobCounts;
  email: JobCounts;
  automation: JobCounts;
  dlq: JobCounts;
}

export const getQueueHealth = async (): Promise<QueueHealthResponse> => {
  const response = await apiClient.get("/queues/health");
  return response.data;
};
