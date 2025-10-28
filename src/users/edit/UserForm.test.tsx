import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { UserForm } from './UserForm';

describe('UserForm', () => {
  it('submits form data correctly', () => {
    const handleSubmit = vi.fn();

    render(<UserForm onSubmit={handleSubmit} />);

    // Fill in form fields
    fireEvent.change(screen.getByPlaceholderText('Nombre'), {
      target: { value: 'Laura' },
    });
    fireEvent.change(screen.getByPlaceholderText('Apellidos'), {
      target: { value: 'Moñino' },
    });
    fireEvent.change(screen.getByPlaceholderText('Email'), {
      target: { value: 'laura@test.com' },
    });
    fireEvent.change(screen.getByPlaceholderText('https://...'), {
      target: { value: 'https://example.com/avatar.jpg' },
    });

    // Submit form
    fireEvent.submit(screen.getByRole('button', { name: /guardar cambios/i }));

    // Assert that form data is passed correctly
    expect(handleSubmit).toHaveBeenCalledTimes(1);
    expect(handleSubmit).toHaveBeenCalledWith({
      first_name: 'Laura',
      last_name: 'Moñino',
      email: 'laura@test.com',
      avatar: 'https://example.com/avatar.jpg',
    });
  });

  it('disables button and shows "Guardando..." when loading', () => {
    render(<UserForm onSubmit={vi.fn()} loading />);

    const button = screen.getByRole('button');
    expect(button).toHaveTextContent('Guardando...');
    expect(button).toBeDisabled();
  });
});
