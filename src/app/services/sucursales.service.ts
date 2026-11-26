import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { Sucursal } from '../models/sucursal.model';

@Injectable({ providedIn: 'root' })
export class SucursalesService {
  constructor(private http: HttpClient) {}
  
  obtenerSucursales(): Observable<Sucursal[]> {
    return this.http.get<Sucursal[]>(environment.sucursalesUrl).pipe(
      catchError(() => throwError(() => new Error('No se pudieron cargar las sucursales.')))
    );
  }
}
