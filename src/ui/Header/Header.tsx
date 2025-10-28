import { type ReactElement } from 'react';

const Header = (): ReactElement => {
  return (
    <header className="bg-gray-900 text-white py-4 px-6 flex items-center justify-between">
      <h1 className="text-xl font-semibold">Duacode Users</h1>

      <nav className="space-x-4">
        <a href="/" className="hover:underline">
          Home
        </a>
      </nav>
    </header>
  );
};

export default Header;
