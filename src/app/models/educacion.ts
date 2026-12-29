export interface Educacion {
  id: number;
  titulo: string;
  institucion: string;
  anioInicio: number;
  anioFin: number | null;
  descripcion: string | null;
  orden: number;
}