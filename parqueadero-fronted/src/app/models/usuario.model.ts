// src/app/models/usuario.model.ts

export interface UsuarioLoginRequest {
  correo: string;
  password: string;
}

export interface UsuarioRegisterRequest {
  correo: string;
  password: string;
  rol: 'ADMIN' | 'USUARIO';
}

export interface CambioPasswordRequest {
  passwordActual: string;
  nuevaPassword: string;
}

export interface UsuarioResponse {
  mensaje: string;
  rol?: 'ADMIN' | 'USUARIO';
  correo?: string;
  id?: number;
  fechaActualizacion?: string;
  exito: boolean;
}
