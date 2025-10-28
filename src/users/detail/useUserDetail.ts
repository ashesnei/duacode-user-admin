import { useQuery } from '@tanstack/react-query';
import { getUserById } from '../services/usersApi';
import type { User } from '../types/Users';

export function useUserDetail(id?: string) {
  return useQuery({
    queryKey: ['user', id],
    queryFn: async (): Promise<User> => getUserById(id!),
    enabled: !!id,
  });
}
