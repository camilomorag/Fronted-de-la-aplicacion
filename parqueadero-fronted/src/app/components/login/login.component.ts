// src/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UsuarioLoginRequest, UsuarioRegisterRequest } from '../../models/usuario.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  loginForm: FormGroup;
  registroForm: FormGroup;
  mostrarRegistro = false;
  cargandoLogin = false;
  cargandoRegistro = false;
  mensajeLogin: string | null = null;
  mensajeRegistro: string | null = null;
  tipoMensajeLogin: 'exito' | 'error' | null = null;
  tipoMensajeRegistro: 'exito' | 'error' | null = null;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });

    this.registroForm = this.fb.group({
      correo: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rol: ['USUARIO', [Validators.required]]
    });
  }

  onLogin() {
    this.mensajeLogin = null;
    this.tipoMensajeLogin = null;

    if (this.loginForm.invalid) {
      this.mensajeLogin = 'Por favor completa todos los campos correctamente.';
      this.tipoMensajeLogin = 'error';
      return;
    }

    const data: UsuarioLoginRequest = this.loginForm.value;
    this.cargandoLogin = true;

    this.authService.login(data).subscribe({
      next: (resp) => {
        this.cargandoLogin = false;
        if (resp.exito) {
          this.tipoMensajeLogin = 'exito';
          this.mensajeLogin = resp.mensaje || 'Login exitoso.';
          this.router.navigate(['/cupos']);
        } else {
          this.tipoMensajeLogin = 'error';
          this.mensajeLogin = resp.mensaje || 'Credenciales incorrectas.';
        }
      },
      error: (err) => {
        this.cargandoLogin = false;
        console.error(err);
        this.tipoMensajeLogin = 'error';
        this.mensajeLogin = 'Error al intentar iniciar sesión.';
      }
    });
  }

  onRegistro() {
    this.mensajeRegistro = null;
    this.tipoMensajeRegistro = null;

    if (this.registroForm.invalid) {
      this.mensajeRegistro = 'Revisa los datos del formulario.';
      this.tipoMensajeRegistro = 'error';
      return;
    }

    const data: UsuarioRegisterRequest = this.registroForm.value;
    this.cargandoRegistro = true;

    this.authService.registrar(data).subscribe({
      next: (resp) => {
        this.cargandoRegistro = false;
        if (resp.exito) {
          this.tipoMensajeRegistro = 'exito';
          this.mensajeRegistro = resp.mensaje || 'Usuario registrado con éxito.';
        } else {
          this.tipoMensajeRegistro = 'error';
          this.mensajeRegistro = resp.mensaje || 'No se pudo registrar el usuario.';
        }
      },
      error: (err) => {
        this.cargandoRegistro = false;
        console.error(err);
        this.tipoMensajeRegistro = 'error';
        this.mensajeRegistro = 'Error al registrar usuario.';
      }
    });
  }

  toggleRegistro() {
    this.mostrarRegistro = !this.mostrarRegistro;
  }
}
