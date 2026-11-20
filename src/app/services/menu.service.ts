import {HttpClient} from '@angular/common/http';
import {Injectable} from '@angular/core';
import {Observable, catchError, throwError} from 'rxjs';
import {environment} from '../../environments/environment';
import {MenuData} from '../models/producto.model';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  constructor(private http: HttpClient) { }

  obtenerMenu(): Observable<MenuData> {
    return this.http.get<MenuData>(environment.menuUrl).pipe(
      catchError(() => throwError(() => new Error('No se pudo cargar el menú.')))
    );
  }
}