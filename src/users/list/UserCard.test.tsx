import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import UserCard from './UserCard';

describe('UserCard', () => {
  const mockUser = {
    id: '1',
    first_name: 'Laura',
    last_name: 'Moñino',
    email: 'laura@test.com',
    avatar: 'https://example.com/avatar.jpg',
  };

  it('renders user information correctly', () => {
    render(
      <MemoryRouter>
        <UserCard user={mockUser} />
      </MemoryRouter>,
    );

    expect(screen.getByText('Laura Moñino')).toBeInTheDocument();
    expect(screen.getByText('laura@test.com')).toBeInTheDocument();
    const img = screen.getByRole('img');
    expect(img).toHaveAttribute('src', mockUser.avatar);
    expect(img).toHaveAttribute('alt', 'Laura Moñino');
  });
});
