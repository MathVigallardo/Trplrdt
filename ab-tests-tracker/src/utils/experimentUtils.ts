import { Experiment, ExperimentStatus } from '../types';

export const calculateExperimentStatus = (experiment: Experiment): ExperimentStatus => {
  const now = new Date();
  const startDate = new Date(experiment.startDate);
  
  // Si l'expérience n'a pas encore commencé
  if (startDate > now) {
    return 'available';
  }
  
  // Si pas de date de fin
  if (!experiment.endDate) {
    return 'no-end';
  }
  
  const endDate = new Date(experiment.endDate);
  
  // Si l'expérience est terminée
  if (endDate < now) {
    return 'ended';
  }
  
  // Calculer les jours restants
  const daysRemaining = Math.ceil((endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  
  // Moins de 7 jours restants
  if (daysRemaining <= 7) {
    return 'ending-soon';
  }
  
  // Plus de 7 jours restants
  return 'ongoing';
};

export const getStatusColor = (status: ExperimentStatus): string => {
  switch (status) {
    case 'available':
      return 'bg-status-available text-white';
    case 'ongoing':
      return 'bg-status-ongoing text-white';
    case 'ending-soon':
      return 'bg-status-ending text-white';
    case 'ended':
      return 'bg-status-ended text-white';
    case 'no-end':
      return 'bg-status-no-end text-white';
    default:
      return 'bg-gray-500 text-white';
  }
};

export const getStatusLabel = (status: ExperimentStatus): string => {
  switch (status) {
    case 'available':
      return 'Disponible';
    case 'ongoing':
      return 'En cours';
    case 'ending-soon':
      return 'Bientôt terminé';
    case 'ended':
      return 'Terminé';
    case 'no-end':
      return 'Sans fin';
    default:
      return 'Inconnu';
  }
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};

export const parseDate = (dateString: string): string => {
  // Convertir DD/MM/YYYY vers ISO string
  const [day, month, year] = dateString.split('/');
  if (!day || !month || !year) return '';
  
  const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  return date.toISOString();
};

export const formatDateForInput = (isoString: string): string => {
  // Convertir ISO string vers DD/MM/YYYY pour l'affichage
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const truncateArray = (arr: string[], maxLength: number): { visible: string[], count: number } => {
  if (arr.length <= maxLength) {
    return { visible: arr, count: 0 };
  }
  
  return {
    visible: arr.slice(0, maxLength),
    count: arr.length - maxLength
  };
};