import { useQuery } from "@tanstack/react-query";
import { getQueueHealth } from "../api/queues";

export const useQueueHealth = () => {
  return useQuery({
    queryKey: ["queues", "health"],
    queryFn: getQueueHealth,
    refetchInterval: 5000, // Refetch every 5 seconds for real-time monitoring
  });
};
