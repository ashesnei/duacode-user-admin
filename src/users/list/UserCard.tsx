import type { ReactElement } from 'react';
import { Link } from 'react-router-dom';
import type { User } from '../types/Users';

interface UserCardProps {
  user: User;
}

function UserCard({ user }: UserCardProps): ReactElement {
  return (
    <Link
      to={`/users/${user.id}`}
      className="group flex flex-col items-center bg-zinc-900 border border-zinc-800 rounded-2xl p-6 text-gray-100 hover:border-zinc-600 hover:bg-zinc-800 transition-colors cursor-pointer"
    >
      <img
        src={user.avatar}
        alt={`${user.first_name} ${user.last_name}`}
        className="w-24 h-24 rounded-full object-cover border border-zinc-700 group-hover:border-zinc-500 transition-colors"
      />

      <h3 className="mt-4 text-lg font-medium group-hover:text-white">
        {user.first_name} {user.last_name}
      </h3>

      <p className="text-gray-400 text-sm mt-1">{user.email}</p>
    </Link>
  );
}

export default UserCard;
