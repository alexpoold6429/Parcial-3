export type Categoria = 'trabajo' | 'personal' | 'ideas' | 'urgente';

export interface Nota {
  id: string | number;
  titulo: string;
  contenido: string;
  categoria: Categoria;
}
