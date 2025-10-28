import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import UserDetailPage from './UserDetailPage';

const mockParams = { id: '1' };

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useParams: () => mockParams,
  };
});

describe('UserDetailPage', () => {
  it('muestra mensaje de carga cuando no hay usuario', () => {
    const client = new QueryClient({
      defaultOptions: { queries: { enabled: false } },
    });
    render(
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <UserDetailPage />
        </BrowserRouter>
      </QueryClientProvider>,
    );

    expect(screen.getByText('Cargando usuario...')).toBeInTheDocument();
  });
});
