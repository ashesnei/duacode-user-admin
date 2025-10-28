import type { ReactElement } from 'react';

function Footer(): ReactElement {
  return (
    <footer className="bg-gray-100 text-gray-600 text-center py-4 mt-auto">
      <p className="text-sm">&copy; {new Date().getFullYear()} Duacode Test</p>
    </footer>
  );
}

export default Footer;
