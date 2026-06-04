export interface Courrier {
  id?: number;
  type: 'ARRIVE' | 'DEPART';
  numero?: string;
  objet: string;
  expediteur?: string;
  destinataire?: string;
  dateCourrier?: Date;
  statut?: string;
  priorite?: string;
  fichierPath?: string;
}