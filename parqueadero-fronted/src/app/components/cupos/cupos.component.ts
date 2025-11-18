// src/app/components/cupos/cupos.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CuposService } from '../../services/cupos.service';
import { Cupo, EstadoCupo } from '../../models/cupo.model';

@Component({
  selector: 'app-cupos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cupos.component.html',
  styleUrl: './cupos.component.css'
})
export class CuposComponent implements OnInit {

  cupos: Cupo[] = [];
  cargando = false;
  errorMsg: string | null = null;
  filtroEstado: EstadoCupo | 'TODOS' = 'TODOS';

  constructor(private cuposService: CuposService) { }

  ngOnInit(): void {
    this.cargarCupos();
  }

  cargarCupos(): void {
    this.cargando = true;
    this.errorMsg = null;

    this.cuposService.obtenerCupos().subscribe({
      next: data => {
        this.cupos = data;
        this.cargando = false;
      },
      error: err => {
        console.error(err);
        this.errorMsg = 'Error al cargar los cupos.';
        this.cargando = false;
      }
    });
  }

  filtrarCupos(): Cupo[] {
    if (this.filtroEstado === 'TODOS') {
      return this.cupos;
    }
    return this.cupos.filter(c => c.estado === this.filtroEstado);
  }

  getClaseEstado(cupo: Cupo): string {
    switch (cupo.estado) {
      case 'DISPONIBLE': return 'cupo-disponible';
      case 'OCUPADO': return 'cupo-ocupado';
      case 'RESERVADO': return 'cupo-reservado';
      default: return '';
    }
  }
}
