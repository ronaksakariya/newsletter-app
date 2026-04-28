import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getLists, createList, importCsv } from "../api/lists";
import type { CreateListData } from "../api/lists";

export const useLists = (organizationId?: string) => {
  return useQuery({
    queryKey: ["lists", organizationId],
    queryFn: () => getLists(organizationId),
  });
};

export const useCreateList = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateListData) => createList(data),
    onSuccess: () => {
      // Invalidate the lists query to trigger an automatic refetch
      queryClient.invalidateQueries({ queryKey: ["lists"] });
    },
  });
};

export const useImportCsv = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ listId, file }: { listId: string; file: File }) => importCsv(listId, file),
    onSuccess: () => {
      // Invalidate both lists and subscribers to ensure everything is fresh
      queryClient.invalidateQueries({ queryKey: ["lists"] });
      queryClient.invalidateQueries({ queryKey: ["subscribers"] });
    },
  });
};
