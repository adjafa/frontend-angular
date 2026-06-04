export interface CompteRendu {
  id?: number;
  type: 'REUNION' | 'RENCONTRE' | 'SEMINAIRE' | 'WEBINAIRE' | 'CONSEIL';
  titre: string;
  dateEvenement?: Date;
  lieu?: string;
  participants?: string;
  contenu?: string;
  fichierPath?: string;
}