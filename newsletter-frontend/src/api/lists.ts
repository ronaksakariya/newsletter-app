import apiClient from "./client";

export interface Organization {
  id: string;
  name: string;
}

export interface List {
  id: string;
  name: string;
  customFields: Record<string, unknown> | null;
  organization: Organization;
  createdAt: string;
  updatedAt: string;
}

export interface CreateListData {
  name: string;
  organizationId?: string;
  customFields?: object;
}

export const getLists = async (organizationId?: string): Promise<List[]> => {
  const response = await apiClient.get("/lists", {
    params: organizationId ? { organizationId } : undefined,
  });
  return response.data;
};

export const createList = async (data: CreateListData): Promise<List> => {
  const response = await apiClient.post("/lists", data);
  return response.data;
};

export const importCsv = async (listId: string, file: File): Promise<unknown> => {
  const formData = new FormData();
  formData.append("file", file);
  
  const response = await apiClient.post(`/lists/${listId}/import-csv`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};
