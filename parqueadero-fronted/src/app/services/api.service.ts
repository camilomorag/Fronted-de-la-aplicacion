// src/app/services/api.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  // Aquí puedes centralizar las URLs de los microservicios
  readonly loginBaseUrl = 'http://localhost:8082/api/usuarios';
  readonly cuposBaseUrl = 'http://localhost:8081/api/parqueaderos'; // AJÚSTALO a tu MSCUPOS

  constructor(public http: HttpClient) { }

  buildParams(paramsObj: Record<string, any>): HttpParams {
    let params = new HttpParams();
    Object.entries(paramsObj).forEach(([key, value]) => {
      if (value !== null && value !== undefined) {
        params = params.set(key, String(value));
      }
    });
    return params;
  }
}
