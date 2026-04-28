import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCampaigns, createCampaign, sendCampaign } from "../api/campaigns";
import type { CreateCampaignData } from "../api/campaigns";

export const useCampaigns = () => {
  return useQuery({
    queryKey: ["campaigns"],
    queryFn: () => getCampaigns(),
  });
};

export const useCreateCampaign = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCampaignData) => createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
    },
  });
};

export const useSendCampaign = () => {
  return useMutation({
    mutationFn: ({ id, filters }: { id: string; filters?: Record<string, unknown> }) => sendCampaign(id, filters),
    onSuccess: () => {
      // You could optionally invalidate campaigns here if the backend updated them when sent
    },
  });
};
