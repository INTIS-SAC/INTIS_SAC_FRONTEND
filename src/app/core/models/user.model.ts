export type UserRole = 'Administrador' | 'Técnico' | 'Auditor' | 'Solicitante';

export interface User {
  id: number;
  name: string;
  email: string;
  clientId?: number;
  clientName?: string;
  area: string;
  cargo: string;
  role: UserRole;
  date: string;
  active: boolean;
}