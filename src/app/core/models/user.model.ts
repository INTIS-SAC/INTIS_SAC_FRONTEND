export type UserRole = 'Administrador' | 'Técnico' | 'Auditor' | 'Solicitante';

export interface User {
  id: number;
  name: string;
  email: string;
  clientName?: string;
  area?: string;
  cargo?: string;
  role: UserRole;
  date: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateUserDto {
  name: string;
  email: string;
  password: string;
  clientName?: string;
  area?: string;
  cargo?: string;
  role: UserRole;
  date: string;
}