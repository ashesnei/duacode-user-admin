import type { User } from '../types/Users';

const API_BASE_URL = 'https://reqres.in/api';
const API_KEY = import.meta.env.VITE_REQRES_API_KEY ?? 'reqres-free-v1';
const API_HEADERS: HeadersInit = { 'x-api-key': API_KEY };

// ✅ GET /users
export async function getUsers(): Promise<User[]> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    headers: API_HEADERS,
  });
  if (!response.ok) throw new Error(`GET /users ${response.status}`);

  const { data } = await response.json();
  return data; // --> User[]
}

// ✅ GET /users/:id
export async function getUserById(id: string): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    headers: API_HEADERS,
  });
  if (!response.ok) throw new Error(`GET /users/${id} ${response.status}`);

  const { data } = await response.json();
  return data;
}

// ✅ POST /users
export async function createUser(newUser: Partial<User>): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { ...API_HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify(newUser),
  });

  if (!response.ok) throw new Error(`POST /users ${response.status}`);
  const { data } = await response.json();
  return data;
}

// ✅ PUT /users/:id
export async function updateUser(
  id: number,
  updatedUser: Partial<User>,
): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { ...API_HEADERS, 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedUser),
  });

  if (!response.ok) throw new Error(`PUT /users/${id} ${response.status}`);

  const { data } = await response.json();
  return data;
}

// ✅ DELETE /users/:id
export async function deleteUser(id: number) {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE',
    headers: API_HEADERS,
  });

  if (!response.ok) throw new Error(`DELETE /users/${id} ${response.status}`);
  return true;
}
