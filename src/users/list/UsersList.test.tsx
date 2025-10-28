import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter } from 'react-router-dom';
import * as usersApi from '../services/usersApi';
import UsersListPage from './UsersListPage';
import { beforeEach } from 'vitest';

const queryClient = new QueryClient();

describe('UsersListPage', () => {
  beforeEach(() => {
    queryClient.clear();
  });

  it('renders list of users from API', async () => {
    const queryClient = new QueryClient(); //
    // API mock
    vi.spyOn(usersApi, 'getUsers').mockResolvedValueOnce([
      {
        id: '1',
        first_name: 'Laura',
        last_name: 'Moñino',
        email: 'laura@test.com',
        avatar: 'https://example.com/avatar.jpg',
      },
      {
        id: '2',
        first_name: 'Alex',
        last_name: 'Doe',
        email: 'alex@test.com',
        avatar: 'https://example.com/avatar2.jpg',
      },
    ]);

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <UsersListPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByText('Laura Moñino')).toBeInTheDocument();
    expect(await screen.findByText('Alex Doe')).toBeInTheDocument();
  });

  it('renders "loading" message while fetching', async () => {
    const queryClient = new QueryClient(); //

    vi.spyOn(usersApi, 'getUsers').mockImplementation(
      () => new Promise(() => {}), // never resolves
    );

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <UsersListPage />
        </MemoryRouter>
      </QueryClientProvider>,
    );

    expect(await screen.findByText('Cargando usuarios...')).toBeInTheDocument();
  });
});
