import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgClass, TitleCasePipe } from '@angular/common';
import { Nota } from '../../models/nota.model';

@Component({
  selector: 'app-nota-card',
  standalone: true,
  imports: [NgClass, TitleCasePipe],
  templateUrl: './nota-card.component.html',
  styleUrl: './nota-card.component.css',
})
export class NotaCardComponent {
  @Input({ required: true }) nota!: Nota;
  @Output() eliminar = new EventEmitter<string | number>();
}
