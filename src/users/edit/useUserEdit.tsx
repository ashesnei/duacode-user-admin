import { useMutation } from '@tanstack/react-query';
import { createUser, updateUser } from '../services/usersApi';
import type { User } from '../types/Users';

export function useUserEdit(id?: string) {
  const createMutation = useMutation({
    mutationFn: (newUser: Partial<User>) => createUser(newUser),
  });

  const updateMutation = useMutation({
    mutationFn: async (updatedUser: Partial<User>) => {
      if (!id) throw new Error('No se puede actualizar sin ID');
      return updateUser(Number(id), updatedUser);
    },
  });

  return {
    createUser: createMutation.mutate,
    updateUser: updateMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    error: createMutation.error || updateMutation.error,
  };
}
