import { AppState, Channel, Campaign, Country, Experiment } from '../types';
import { generateId } from '../utils/experimentUtils';

// Canaux selon la spécification
const channels: { [id: string]: Channel } = {
  'web': { id: 'web', name: 'WEB' },
  'app': { id: 'app', name: 'APP' },
  'email': { id: 'email', name: 'EMAIL' }
};

// Campagnes selon la hiérarchie spécifiée
const campaigns: { [id: string]: Campaign } = {
  'hp-5-1': { id: 'hp-5-1', name: 'HP 5.1', channel: channels.web },
  'loyalty-6-0': { id: 'loyalty-6-0', name: 'LOYALTY 6.0', channel: channels.web },
  'corner-page-9-1': { id: 'corner-page-9-1', name: 'Corner page 9.1', channel: channels.app },
  'rtg-funnel': { id: 'rtg-funnel', name: 'RTG Funnel', channel: channels.email },
  'rtg-basket': { id: 'rtg-basket', name: 'RTG Basket', channel: channels.email },
  'activation': { id: 'activation', name: 'Activation', channel: channels.email }
};

// 27 pays par défaut
const defaultCountries = [
  'France', 'Allemagne', 'Espagne', 'Italie', 'Royaume-Uni', 'Pays-Bas', 'Belgique',
  'Suisse', 'Autriche', 'Portugal', 'Suède', 'Norvège', 'Danemark', 'Finlande',
  'Pologne', 'République Tchèque', 'Hongrie', 'Slovaquie', 'Slovénie', 'Croatie',
  'Roumanie', 'Bulgarie', 'Grèce', 'Chypre', 'Malte', 'Luxembourg', 'Estonie'
];

const countries: { [id: string]: Country } = {};
defaultCountries.forEach((name, index) => {
  const id = generateId();
  countries[id] = {
    id,
    name,
    order: index
  };
});

// Expériences de démonstration
const experiments: { [id: string]: Experiment } = {
  'exp-demo-1': {
    id: 'exp-demo-1',
    name: 'Test Bannière Homepage',
    startDate: new Date(2024, 0, 15).toISOString(),
    endDate: new Date(2024, 2, 15).toISOString(),
    kpis: ['CTR', 'Conversion Rate'],
    description: 'Test de la nouvelle bannière sur la page d\'accueil pour améliorer le taux de clic',
    countries: ['France', 'Allemagne', 'Espagne'],
    audience: ['Premium'],
    contentType: ['Banner'],
    hasControlGroup: true,
    controlGroupDescription: 'Affichage de l\'ancienne bannière',
    linkedExperiments: [],
    linkContext: ''
  },
  'exp-demo-2': {
    id: 'exp-demo-2',
    name: 'Optimisation Email RTG',
    startDate: new Date(2024, 1, 1).toISOString(),
    endDate: undefined,
    kpis: ['Open Rate', 'Click Rate', 'Revenue'],
    description: 'Amélioration du template email de retargeting',
    countries: ['France'],
    audience: ['Lapsed Users', 'Mobile'],
    contentType: ['Email', 'Personalization'],
    hasControlGroup: false,
    controlGroupDescription: '',
    linkedExperiments: [],
    linkContext: ''
  },
  'exp-demo-3': {
    id: 'exp-demo-3',
    name: 'Recommandations App Mobile',
    startDate: new Date(2024, 1, 10).toISOString(),
    endDate: new Date(2024, 2, 10).toISOString(),
    kpis: ['CTR', 'Booking Rate'],
    description: 'Test du nouvel algorithme de recommandation sur l\'app mobile',
    countries: ['Royaume-Uni', 'Pays-Bas'],
    audience: ['Mobile Users'],
    contentType: ['Algorithm', 'Recommendations'],
    hasControlGroup: true,
    controlGroupDescription: 'Ancien algorithme de recommandation',
    linkedExperiments: ['exp-demo-1'],
    linkContext: 'Tests complémentaires sur la personnalisation'
  }
};

// Matrice avec quelques expériences placées
const matrix: { [cellKey: string]: any } = {};
Object.keys(campaigns).forEach(campaignId => {
  Object.keys(countries).forEach(countryId => {
    const cellKey = `${campaignId}-${countryId}`;
    matrix[cellKey] = {
      campaignId,
      countryId,
      experiments: []
    };
  });
});

// Placer les expériences de démonstration dans la matrice
const franceCountryId = Object.keys(countries).find(id => countries[id].name === 'France');
if (franceCountryId) {
  // Test Bannière Homepage sur HP 5.1 en France
  matrix[`hp-5-1-${franceCountryId}`] = {
    campaignId: 'hp-5-1',
    countryId: franceCountryId,
    experiments: ['exp-demo-1']
  };
  
  // Email RTG sur RTG Funnel en France
  matrix[`rtg-funnel-${franceCountryId}`] = {
    campaignId: 'rtg-funnel',
    countryId: franceCountryId,
    experiments: ['exp-demo-2']
  };
}

const ukCountryId = Object.keys(countries).find(id => countries[id].name === 'Royaume-Uni');
if (ukCountryId) {
  // Recommandations App sur Corner page au Royaume-Uni
  matrix[`corner-page-9-1-${ukCountryId}`] = {
    campaignId: 'corner-page-9-1',
    countryId: ukCountryId,
    experiments: ['exp-demo-3']
  };
}

export const initialState: AppState = {
  experiments,
  campaigns,
  channels,
  countries,
  matrix
};

export const saveToLocalStorage = (state: AppState): void => {
  try {
    localStorage.setItem('ab-tests-tracker-state', JSON.stringify(state));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const loadFromLocalStorage = (): AppState | null => {
  try {
    const savedState = localStorage.getItem('ab-tests-tracker-state');
    if (savedState) {
      return JSON.parse(savedState);
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return null;
};