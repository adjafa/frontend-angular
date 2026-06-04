export interface Partenaire {
  id?: number;
  nom: string;
  type?: string;
  secteur?: string;
  contactNom?: string;
  contactEmail?: string;
  contactTelephone?: string;
  conventionPath?: string;
  datePartenariat?: Date;
  actif?: boolean;
}