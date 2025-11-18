import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Cupo } from '../models/cupo.model';

@Injectable({
  providedIn: 'root'
})
export class CuposService {

  constructor(
    private api: ApiService
  ) {}

  obtenerCupos(): Observable<Cupo[]> {
    // Ajusta el endpoint si tu MS de cupos usa algo como /listar
    // return this.api.http.get<Cupo[]>(`${this.api.cuposBaseUrl}/listar`);
    return this.api.http.get<Cupo[]>(this.api.cuposBaseUrl);
  }
}
