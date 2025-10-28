import { useState } from 'react';
import type { ReactElement } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { useUserDetail } from '../detail/useUserDetail';
import { useUserEdit } from './useUserEdit';
import { UserForm } from './UserForm';
import type { User } from '../types/Users';

export default function UserEditPage(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { data: user } = useUserDetail(id);
  const { createUser, updateUser, isCreating, isUpdating } = useUserEdit(id);

  const handleSubmit = async (data: Partial<User>) => {
    if (id) {
      updateUser(data, {
        onSuccess: () => {
          setSuccessMessage('✅ Usuario actualizado correctamente');
          setTimeout(() => navigate('/'), 1500);
        },
      });
    } else {
      createUser(data, {
        onSuccess: () => {
          setSuccessMessage('✅ Usuario creado correctamente');
          setTimeout(() => navigate('/'), 1500);
        },
      });
    }
  };

  return (
    <section className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-gray-100">
      <h2 className="text-2xl font-semibold mb-4">
        {id ? 'Editar usuario' : 'Crear usuario'}
      </h2>

      {successMessage && (
        <p className="mb-4 text-emerald-400 text-center font-medium">
          {successMessage}
        </p>
      )}

      <UserForm
        initialData={user}
        onSubmit={handleSubmit}
        loading={isCreating || isUpdating}
      />
    </section>
  );
}
