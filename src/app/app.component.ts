import { Component, OnInit, inject } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { NotaFormComponent } from './components/nota-form/nota-form.component';
import { NotaCardComponent } from './components/nota-card/nota-card.component';
import { Nota } from './models/nota.model';
import { NotaService } from './services/nota.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, NgIf, NotaFormComponent, NotaCardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private servicio = inject(NotaService);

  notas: Nota[] = [];
  error = '';

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.servicio.listar().subscribe({
      next: (datos) => { this.notas = datos.reverse(); this.error = ''; },
      error: () => (this.error = 'No se pudo leer db.json. ¿Está corriendo json-server en el puerto 3000?'),
    });
  }

  agregar(datos: Omit<Nota, 'id'>): void {
    this.servicio.crear(datos).subscribe({
      next: (nueva) => (this.notas = [nueva, ...this.notas]),
      error: () => (this.error = 'No se pudo guardar la nota.'),
    });
  }

  eliminar(id: string | number): void {
    this.servicio.eliminar(id).subscribe({
      next: () => (this.notas = this.notas.filter((n) => n.id !== id)),
      error: () => (this.error = 'No se pudo eliminar la nota.'),
    });
  }

  trackPorId(_: number, n: Nota): string | number {
    return n.id;
  }
}
