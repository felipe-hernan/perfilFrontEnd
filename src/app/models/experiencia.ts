export interface Experiencia {
  id: number;
  cargo: string;
  anioInicio: number;
  anioFin: number | null;
  descripcion: string | null;
  logoUrl: string | null;
  orden: number;
}