import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { ApiService } from './api.service';

import {
  UsuarioLoginRequest,
  UsuarioRegisterRequest,
  CambioPasswordRequest,
  UsuarioResponse
} from '../models/usuario.model';

export interface SesionUsuario {
  correo: string;
  rol: 'ADMIN' | 'USUARIO';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly STORAGE_KEY = 'usuario_sesion';

  constructor(
    private api: ApiService
  ) {}

  // POST /api/usuarios/login?correo=...&password=...
  login(data: UsuarioLoginRequest): Observable<UsuarioResponse> {
    const params = this.api.buildParams({
      correo: data.correo,
      password: data.password
    });

    return this.api.http.post<UsuarioResponse>(
      `${this.api.loginBaseUrl}/login`,
      {},
      { params }
    ).pipe(
      tap(resp => {
        if (resp.exito && resp.correo && resp.rol) {
          const sesion: SesionUsuario = {
            correo: resp.correo,
            rol: resp.rol as 'ADMIN' | 'USUARIO'
          };
          this.setSesionUsuario(sesion);
        }
      })
    );
  }

  // POST /api/usuarios/registro
  registrar(data: UsuarioRegisterRequest): Observable<UsuarioResponse> {
    return this.api.http.post<UsuarioResponse>(
      `${this.api.loginBaseUrl}/registro`,
      data
    );
  }

  // (si quieres, luego llamamos también a /logout del backend)
  logout(): void {
    this.clearSesionUsuario();
  }

  verificarSesionBackend(correo: string): Observable<boolean> {
    return this.api.http.get<boolean>(
      `${this.api.loginBaseUrl}/sesion/${correo}`
    );
  }

  obtenerPerfil(correo: string) {
    return this.api.http.get<UsuarioResponse>(
      `${this.api.loginBaseUrl}/perfil/${correo}`
    );
  }

  cambiarPassword(correo: string, data: CambioPasswordRequest) {
    const params = this.api.buildParams({ correo });
    return this.api.http.put<UsuarioResponse>(
      `${this.api.loginBaseUrl}/cambiar-password`,
      data,
      { params }
    );
  }

  // ========= Manejo de sesión en LocalStorage =========

  setSesionUsuario(sesion: SesionUsuario) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sesion));
  }

  getSesionUsuario(): SesionUsuario | null {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (!raw) { return null; }
    try {
      return JSON.parse(raw) as SesionUsuario;
    } catch {
      return null;
    }
  }

  clearSesionUsuario() {
    localStorage.removeItem(this.STORAGE_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getSesionUsuario();
  }

  isAdmin(): boolean {
    const s = this.getSesionUsuario();
    return !!s && s.rol === 'ADMIN';
  }
}
