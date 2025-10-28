import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import { describe, it, expect } from 'vitest';
import MainLayout from './MainLayout';

describe('MainLayout', () => {
  it('renders header and footer', () => {
    render(
      <MemoryRouter>
        <MainLayout>
          <div>Contenido de prueba</div>
        </MainLayout>
      </MemoryRouter>,
    );

    // header
    expect(screen.getByText(/User Admin/i)).toBeInTheDocument();

    // contenido
    expect(screen.getByText(/Contenido de prueba/i)).toBeInTheDocument();

    // footer
    expect(screen.getByText(/Mini CRUD by Laura/i)).toBeInTheDocument();
  });
});
