import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Nota } from '../models/nota.model';

@Injectable({ providedIn: 'root' })
export class NotaService {
  private http = inject(HttpClient);
  private url = 'http://localhost:3000/notas'; // db.json servido por json-server

  listar(): Observable<Nota[]> {
    return this.http.get<Nota[]>(this.url);
  }

  crear(nota: Omit<Nota, 'id'>): Observable<Nota> {
    return this.http.post<Nota>(this.url, nota);
  }

  eliminar(id: string | number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}
