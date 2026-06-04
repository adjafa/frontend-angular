export interface User {
  id?: number;
  email: string;
  nom: string;
  prenom: string;
  telephone?: string;
  role: string;
  actif?: boolean;
  dateCreation?: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  type: string;
  email: string;
  role: string;
  nom: string;
  prenom: string;
}