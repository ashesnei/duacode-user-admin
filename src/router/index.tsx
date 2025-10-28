import type { ReactNode } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import { MainLayout } from '@/ui';
import { UsersListPage, UserDetailPage } from '@/users';
import { UserEditPage } from '@/users';

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <UsersListPage /> },
      { path: '/users/:id', element: <UserDetailPage /> },
      { path: '/users/new', element: <UserEditPage /> },
      { path: '/users/:id/edit', element: <UserEditPage /> },
    ],
  },
]);

export function AppRouter(): ReactNode {
  return <RouterProvider router={router} />;
}
