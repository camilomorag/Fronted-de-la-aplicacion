// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { CuposComponent } from './components/cupos/cupos.component';
// cuando crees estos componentes los agregas
// import { TicketsComponent } from './components/tickets/tickets.component';
// import { AgenteIaComponent } from './components/agente-ia/agente-ia.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },

  { path: 'cupos', component: CuposComponent },

  // { path: 'tickets', component: TicketsComponent },
  // { path: 'agente-ia', component: AgenteIaComponent },

  { path: '**', redirectTo: 'login' }
];
