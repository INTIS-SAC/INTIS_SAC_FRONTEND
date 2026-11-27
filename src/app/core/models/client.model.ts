export interface Client {
  id: number;
  name: string;
  sector: string;
  areas?: string;
  active: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateClientDto {
  name: string;
  sector: string;
  areas?: string;
}