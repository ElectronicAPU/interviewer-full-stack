import { useCustomMutation, useCustomQuery } from "@/hooks/use-tanstack-query";
import { changer, fetcher } from "@/lib/api/http";
import { QUERY_KEYS } from "@/lib/api/query-key";
import { useQueryClient } from "@tanstack/react-query";
import { ResumeFile, ResumeItem, ResumeReq } from "./types";

export const useResumeList = () =>
  useCustomQuery({
    queryKey: QUERY_KEYS.resume,
    queryFn: () => fetcher<ResumeItem[]>("/resume/list"),
  });

export const useFileUpload = () =>
  useCustomMutation({
    mutationFn: (formData: FormData) => changer<ResumeFile[]>("/media/add", formData),
  });

export const useResumeUpload = () => {
  const queryClient = useQueryClient();

  return useCustomMutation({
    mutationFn: (body: ResumeReq) => changer("/resume/add-resume", body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.resume });
    },
  });
};
