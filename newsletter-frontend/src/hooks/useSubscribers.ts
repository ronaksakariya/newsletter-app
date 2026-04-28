import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSubscribers, createSubscriber } from "../api/subscribers";
import type { CreateSubscriberData } from "../api/subscribers";

export const useSubscribers = (page = 1, limit = 10) => {
  return useQuery({
    queryKey: ["subscribers", page, limit],
    queryFn: () => getSubscribers(page, limit),
  });
};

export const useCreateSubscriber = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateSubscriberData) => createSubscriber(data),
    onSuccess: () => {
      // Invalidate and refetch the subscribers list after a successful creation
      queryClient.invalidateQueries({ queryKey: ["subscribers"] });
    },
  });
};
