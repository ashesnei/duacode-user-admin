import { useQuery } from '@tanstack/react-query';
import { getUsers } from '../services/usersApi';
import type { User } from '../types/Users';

export function useUsersList() {
  return useQuery({
    queryKey: ['users'],
    queryFn: async (): Promise<User[]> => {
      const data = await getUsers();

      return data;
    },
  });
}
