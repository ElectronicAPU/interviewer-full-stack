import {
  useMutation,
  useQuery,
  type QueryKey,
  type UseMutationOptions,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { isAxiosError } from "axios";

export type QueryTypes<TData> = Omit<UseQueryOptions<TData>, "queryKey" | "queryFn"> & {
  queryKey: QueryKey;
  queryFn: () => Promise<TData>;
  onSuccess?: (data: TData) => void;
  onError?: (error: unknown) => void;
};

export type MutationTypes<TData, TVariables = void> = Omit<
  UseMutationOptions<TData, unknown, TVariables>,
  "mutationFn"
> & {
  mutationFn: (variables: TVariables) => Promise<TData>;
};

export const useCustomQuery = <TData>({
  queryFn,
  queryKey,
  onSuccess,
  onError,
  enabled = true,
  ...options
}: QueryTypes<TData>) => {
  return useQuery({
    queryKey,
    queryFn: async () => {
      try {
        const data = await queryFn();
        if (onSuccess) onSuccess(data);

        return data;
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 401) {
          throw error;
        }
        if (onError) onError(error);
        throw error;
      }
    },
    enabled,
    retry: 0, // never retry , attemp only one.
    refetchOnWindowFocus: false,
    ...options,
  });
};



export const useCustomMutation = <TData, TVariables = void>({
  mutationFn,
  onError,
  ...options
}: MutationTypes<TData, TVariables>) => {
  return useMutation({
    mutationFn,
    retry: 0,
    ...options,
    onError: (error, ...rest) => {
      if (isAxiosError(error) && error.response?.status === 401) return;
      if (onError) onError(error, ...rest);
    },
  });
};