// src/app/models/cupo.model.ts

export type EstadoCupo = 'DISPONIBLE' | 'OCUPADO' | 'RESERVADO';

export interface Cupo {
  id: number;
  numero: string;
  nivel: number;
  tipo: 'CARRO' | 'MOTO' | 'DISCAPACITADO';
  estado: EstadoCupo;
}
