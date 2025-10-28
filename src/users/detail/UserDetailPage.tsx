import { type ReactElement } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useUserDetail } from './useUserDetail';
import { deleteUser } from '../services/usersApi';

export default function UserDetailPage(): ReactElement {
  const { id } = useParams<{ id: string }>();
  const { data: user, isLoading, error } = useUserDetail(id ?? '');
  const navigate = useNavigate();

  async function handleDelete() {
    if (!id) return;
    const confirmed = window.confirm(
      '¿Seguro que quieres eliminar este usuario?',
    );
    if (!confirmed) return;

    try {
      await deleteUser(Number(id));
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Error al eliminar el usuario');
    }
  }

  if (isLoading) {
    return <p className="text-gray-300 text-lg">Cargando usuario...</p>;
  }

  if (error) {
    return <p className="text-red-400 text-lg">Error al cargar el usuario.</p>;
  }

  if (!user) {
    return <p className="text-gray-300 text-lg">Usuario no encontrado.</p>;
  }

  return (
    <section className="max-w-md mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-gray-100">
      <div className="flex items-center gap-6 mb-8">
        <img
          src={user.avatar}
          alt={`${user.first_name} ${user.last_name}`}
          className="w-24 h-24 rounded-full object-cover border border-zinc-700"
        />
        <div>
          <h1 className="text-2xl font-semibold tracking-wide text-gray-100">
            {user.first_name} {user.last_name}
          </h1>
          <p className="text-gray-400 mt-1">{user.email}</p>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <Link
          to={`/users/${user.id}/edit`}
          className="tracking-wide w-full py-2.5 text-center rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors cursor-pointer"
        >
          ✏️ <span className="ml-1">Editar usuario</span>
        </Link>

        <button
          onClick={handleDelete}
          className="tracking-wide w-full py-2.5 text-center rounded-lg bg-red-950 hover:bg-red-900 text-gray-50 transition-colors cursor-pointer"
        >
          🗑️ <span className="ml-1">Eliminar usuario</span>
        </button>

        <Link
          to="/"
          className="tracking-wide w-full py-2.5 text-center rounded-lg border border-zinc-700 hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          ← Volver
        </Link>
      </div>
    </section>
  );
}
