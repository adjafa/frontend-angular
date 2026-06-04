import { User } from './user.model';

export interface Etudiant {
  id?: number;
  ine: string;
  utilisateur?: User;
  utilisateurId?: number;
  dateNaissance?: Date;
  formation: string;
  promo?: string;
  anneeDebut?: number;
  anneeSortie?: number;
  diplomes?: string;
  autresFormations?: string;
  registreContact?: string;
}