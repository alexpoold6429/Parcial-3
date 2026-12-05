import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor } from '@angular/common';
import { Categoria, Nota } from '../../models/nota.model';

@Component({
  selector: 'app-nota-form',
  standalone: true,
  imports: [FormsModule, NgFor],
  templateUrl: './nota-form.component.html',
  styleUrl: './nota-form.component.css',
})
export class NotaFormComponent {
  @Output() crear = new EventEmitter<Omit<Nota, 'id'>>();

  categorias: Categoria[] = ['trabajo', 'personal', 'ideas', 'urgente'];
  titulo = '';
  contenido = '';
  categoria: Categoria = 'personal';

  guardar(): void {
    if (!this.titulo.trim() || !this.contenido.trim()) return;
    this.crear.emit({
      titulo: this.titulo.trim(),
      contenido: this.contenido.trim(),
      categoria: this.categoria,
    });
    this.titulo = '';
    this.contenido = '';
  }
}
