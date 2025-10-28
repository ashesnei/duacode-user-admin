import type { ReactElement, ReactNode } from 'react';
import { Link, Outlet } from 'react-router-dom';

interface MainLayoutProps {
  children?: ReactNode;
}

export default function MainLayout({
  children,
}: MainLayoutProps): ReactElement {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-950 text-gray-100 font-sans">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-4 flex justify-between items-center">
        <Link
          to="/"
          className="flex items-center gap-3 text-lg font-semibold tracking-wide hover:text-emerald-400 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-10 text-lg font-semibold tracking-wide">
            <img src="/logo-neg.svg" alt="Duacode" className="w-20 h-20" />
            <span className="text-gray-100">User Admin</span>
          </div>
        </Link>

        <nav className="flex gap-6 text-gray-400 text-sm">
          <Link
            to="/"
            className="hover:text-gray-200 transition-colors cursor-pointer"
          >
            Usuarios
          </Link>
          <Link
            to="/users/new"
            className="hover:text-gray-200 transition-colors cursor-pointer"
          >
            Crear
          </Link>
        </nav>
      </header>

      {/* Contenido */}
      <main className="flex-1 px-6 py-8">{children ?? <Outlet />}</main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 text-sm text-gray-500 py-4 text-center">
        © {new Date().getFullYear()} — Mini CRUD by Laura
      </footer>
    </div>
  );
}
