import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import { useUsersList } from './useUsers';
import UserCard from './UserCard';

function UsersListPage(): ReactElement {
  const { data: users, isLoading, error } = useUsersList();

  if (isLoading)
    return (
      <p className="text-gray-300 text-lg text-center mt-10">
        Cargando usuarios...
      </p>
    );
  if (error)
    return (
      <p className="text-red-400 text-lg text-center mt-10">
        Error al cargar usuarios.
      </p>
    );

  return (
    <section className="min-h-[70vh] max-w-6xl mx-auto px-4 py-10 flex flex-col">
      <h1 className="text-2xl font-semibold text-gray-100 tracking-wide mb-8 text-center">
        Usuarios
      </h1>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mb-10">
        {users?.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      <div className="flex justify-center">
        <Link
          to="/users/new"
          className="inline-block border border-zinc-700 hover:border-zinc-500 text-gray-300 hover:text-gray-100 font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
        >
          Crear usuario
        </Link>
      </div>
    </section>
  );
}

export default UsersListPage;
