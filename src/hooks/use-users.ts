import { useQuery } from "@tanstack/react-query";
import { fetcher } from "../helpers/api";
import type { User } from "../models/user";

export default function useUsers() {
  const queryKey = "/users";
  const {data, isLoading} = useQuery<User[]>({
    queryKey: queryKey.split('/'),
    queryFn: () => fetcher(queryKey.split('/')[1]),
  });

  return {
    users: data || [],
    isLoadingUsers: isLoading
  }
}