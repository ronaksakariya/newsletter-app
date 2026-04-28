import { useQuery } from "@tanstack/react-query";
import { getCampaignStats, getCampaignLinks } from "../api/clickStats";

export const useCampaignStats = (campaignId: string) => {
  return useQuery({
    queryKey: ["campaigns", "stats", campaignId],
    queryFn: () => getCampaignStats(campaignId),
    enabled: !!campaignId,
  });
};

export const useCampaignLinks = (campaignId: string) => {
  return useQuery({
    queryKey: ["campaigns", "links", campaignId],
    queryFn: () => getCampaignLinks(campaignId),
    enabled: !!campaignId,
  });
};
