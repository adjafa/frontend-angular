export interface Budget {
  id?: number;
  annee: number;
  type: 'PROJET' | 'REALISE' | 'NOTE_ORIENTATION';
  montantPrevu?: number;
  montantRealise?: number;
  description?: string;
}