export interface Formation {
  id?: number;
  titre: string;
  dateDebut?: Date;
  dateFin?: Date;
  typeFormation?: string;
  niveau?: string;
  montant?: number;
  typeFinancement?: string;
  nombreFemmes?: number;
  nombreHommes?: number;
  responsableId?: number;
}