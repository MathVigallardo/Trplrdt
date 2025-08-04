export interface Experiment {
  id: string;
  name: string;
  startDate: string; // Format ISO string
  endDate?: string; // Optionnel, format ISO string
  kpis: string[];
  description?: string;
  countries: string[];
  image?: string; // Base64 ou URL
  audience: string[]; // Tags d'audience
  contentType: string[]; // Types de contenu
  hasControlGroup: boolean;
  controlGroupDescription?: string;
  linkedExperiments?: string[]; // IDs des expériences liées
  linkContext?: string; // Contexte de la liaison
}

export interface Campaign {
  id: string;
  name: string;
  channel: Channel;
}

export interface Channel {
  id: string;
  name: string;
}

export interface Country {
  id: string;
  name: string;
  order: number;
}

export interface MatrixCell {
  campaignId: string;
  countryId: string;
  experiments: string[]; // IDs des expériences
}

export interface AppState {
  experiments: { [id: string]: Experiment };
  campaigns: { [id: string]: Campaign };
  channels: { [id: string]: Channel };
  countries: { [id: string]: Country };
  matrix: { [cellKey: string]: MatrixCell }; // key: "${campaignId}-${countryId}"
}

export type ExperimentStatus = 'available' | 'ongoing' | 'ending-soon' | 'ended' | 'no-end';

export interface ExperimentFormData {
  name: string;
  startDate: string;
  endDate?: string;
  kpis: string[];
  description?: string;
  countries: string[];
  image?: string;
  audience: string[];
  contentType: string[];
  hasControlGroup: boolean;
  controlGroupDescription?: string;
  linkedExperiments?: string[];
  linkContext?: string;
}

export interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder: string;
  label: string;
}

export interface NotificationProps {
  type: 'success' | 'error' | 'info' | 'warning';
  message: string;
  isVisible: boolean;
  onClose: () => void;
}