import { useState } from 'react';
import type { FormEvent, ReactElement } from 'react';
import type { User } from '../types/Users';

type UserFormProps = {
  initialData?: Partial<User>;
  onSubmit: (data: Partial<User>) => void;
  loading?: boolean;
};

export function UserForm({
  initialData,
  onSubmit,
  loading,
}: UserFormProps): ReactElement {
  const [form, setForm] = useState({
    first_name: initialData?.first_name || '',
    last_name: initialData?.last_name || '',
    email: initialData?.email || '',
    avatar: initialData?.avatar || '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-200">
      <div className="flex flex-col gap-1">
        <label htmlFor="first_name" className="text-sm text-gray-400">
          Nombre
        </label>
        <input
          id="first_name"
          name="first_name"
          placeholder="Nombre"
          value={form.first_name}
          onChange={handleChange}
          className="bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 focus:outline-none focus:border-zinc-500 placeholder-gray-500"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="last_name" className="text-sm text-gray-400">
          Apellidos
        </label>
        <input
          id="last_name"
          name="last_name"
          placeholder="Apellidos"
          value={form.last_name}
          onChange={handleChange}
          className="bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 focus:outline-none focus:border-zinc-500 placeholder-gray-500"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm text-gray-400">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 focus:outline-none focus:border-zinc-500 placeholder-gray-500"
          required
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="avatar" className="text-sm text-gray-400">
          URL del avatar
        </label>
        <input
          id="avatar"
          name="avatar"
          placeholder="https://..."
          value={form.avatar}
          onChange={handleChange}
          className="bg-zinc-800 border border-zinc-700 rounded-lg p-2.5 focus:outline-none focus:border-zinc-500 placeholder-gray-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="inline-block border border-zinc-700 hover:border-zinc-500 bg-zinc-950 hover:bg-zinc-800 text-gray-200 font-medium px-6 py-2.5 rounded-lg transition-colors cursor-pointer"
      >
        {loading ? 'Guardando...' : 'Guardar cambios'}
      </button>
    </form>
  );
}
