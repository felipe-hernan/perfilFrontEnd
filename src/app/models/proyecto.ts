export interface Proyecto {
  id: number;
  nombre: string;
  descripcion: string | null;
  anio: number;
  imagenUrl: string | null;
  linkUrl: string | null;
  orden: number;
}