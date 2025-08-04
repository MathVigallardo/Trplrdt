import React, { useState, useEffect } from 'react';
import { X, Upload, Calendar, Globe } from 'lucide-react';
import { Experiment, AppState } from '../types';
import { TagInput } from './TagInput';
import { ImageUpload } from './ImageUpload';
import { formatDateForInput, parseDate } from '../utils/experimentUtils';

interface ExperimentModalProps {
  experiment?: Experiment | null;
  campaignId: string;
  countryId: string;
  state: AppState;
  onClose: () => void;
  onSave: (experimentData: any) => void;
}

interface FormData {
  name: string;
  startDate: string;
  endDate: string;
  kpis: string[];
  description: string;
  countries: string[];
  image: string;
  audience: string[];
  contentType: string[];
  hasControlGroup: boolean;
  controlGroupDescription: string;
  linkedExperiments: string[];
  linkContext: string;
}

export const ExperimentModal: React.FC<ExperimentModalProps> = ({
  experiment,
  campaignId,
  countryId,
  state,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    startDate: '',
    endDate: '',
    kpis: [],
    description: '',
    countries: [],
    image: '',
    audience: [],
    contentType: [],
    hasControlGroup: false,
    controlGroupDescription: '',
    linkedExperiments: [],
    linkContext: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isAllCountriesSelected, setIsAllCountriesSelected] = useState(false);

  const countries = Object.values(state.countries).sort((a, b) => a.order - a.order);
  const currentCountry = state.countries[countryId];
  const currentCampaign = state.campaigns[campaignId];

  // Expériences disponibles pour la liaison (exclut l'expérience actuelle)
  const availableExperiments = Object.values(state.experiments).filter(exp => 
    exp.id !== experiment?.id
  );

  useEffect(() => {
    if (experiment) {
      // Mode édition - pré-remplir le formulaire
      setFormData({
        name: experiment.name,
        startDate: formatDateForInput(experiment.startDate),
        endDate: experiment.endDate ? formatDateForInput(experiment.endDate) : '',
        kpis: experiment.kpis,
        description: experiment.description || '',
        countries: experiment.countries,
        image: experiment.image || '',
        audience: experiment.audience,
        contentType: experiment.contentType,
        hasControlGroup: experiment.hasControlGroup,
        controlGroupDescription: experiment.controlGroupDescription || '',
        linkedExperiments: experiment.linkedExperiments || [],
        linkContext: experiment.linkContext || ''
      });
      
      setIsAllCountriesSelected(experiment.countries.length === countries.length);
    } else {
      // Mode création - définir le pays actuel par défaut
      setFormData(prev => ({
        ...prev,
        countries: [currentCountry.name]
      }));
    }
  }, [experiment, currentCountry, countries.length]);

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Effacer l'erreur pour ce champ
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const handleSelectAllCountries = () => {
    if (isAllCountriesSelected) {
      setFormData(prev => ({
        ...prev,
        countries: [currentCountry.name]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        countries: countries.map(c => c.name)
      }));
    }
    setIsAllCountriesSelected(!isAllCountriesSelected);
  };

  const handleCountriesChange = (countriesText: string) => {
    const countryList = countriesText
      .split(',')
      .map(c => c.trim())
      .filter(c => c.length > 0);
    
    setFormData(prev => ({
      ...prev,
      countries: countryList
    }));
    
    setIsAllCountriesSelected(countryList.length === countries.length);
  };

  const validateForm = (): boolean => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Le nom de l\'expérience est requis';
    }

    if (!formData.startDate) {
      newErrors.startDate = 'La date de début est requise';
    }

    if (formData.countries.length === 0) {
      newErrors.countries = 'Au moins un pays doit être sélectionné';
    }

    // Validation des dates
    if (formData.startDate && formData.endDate) {
      const startDate = parseDate(formData.startDate);
      const endDate = parseDate(formData.endDate);
      
      if (new Date(endDate) <= new Date(startDate)) {
        newErrors.endDate = 'La date de fin doit être postérieure à la date de début';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Préparer les données pour la sauvegarde
    const experimentData = {
      name: formData.name.trim(),
      startDate: parseDate(formData.startDate),
      endDate: formData.endDate ? parseDate(formData.endDate) : undefined,
      kpis: formData.kpis,
      description: formData.description.trim() || undefined,
      countries: formData.countries,
      image: formData.image || undefined,
      audience: formData.audience,
      contentType: formData.contentType,
      hasControlGroup: formData.hasControlGroup,
      controlGroupDescription: formData.hasControlGroup ? formData.controlGroupDescription.trim() || undefined : undefined,
      linkedExperiments: formData.linkedExperiments.length > 0 ? formData.linkedExperiments : undefined,
      linkContext: formData.linkedExperiments.length > 0 && formData.linkContext.trim() ? formData.linkContext.trim() : undefined
    };

    onSave(experimentData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {experiment ? 'Modifier l\'expérience' : 'Nouvelle expérience'}
            </h2>
            <p className="text-sm text-gray-600 mt-1">
              Campagne: {currentCampaign.name} • Pays: {currentCountry.name}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content scrollable */}
        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Informations de base */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom de l'expérience */}
              <div className="md:col-span-2">
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Nom de l'expérience *
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.name ? 'border-red-300' : 'border-gray-300'
                  }`}
                  placeholder="Ex: Test bannière homepage"
                />
                {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
              </div>

              {/* Date de début */}
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Date de début *
                </label>
                <input
                  type="text"
                  id="startDate"
                  value={formData.startDate}
                  onChange={(e) => handleInputChange('startDate', e.target.value)}
                  placeholder="JJ/MM/AAAA"
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.startDate ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.startDate && <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>}
              </div>

              {/* Date de fin */}
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline w-4 h-4 mr-1" />
                  Date de fin (optionnel)
                </label>
                <input
                  type="text"
                  id="endDate"
                  value={formData.endDate}
                  onChange={(e) => handleInputChange('endDate', e.target.value)}
                  placeholder="JJ/MM/AAAA"
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.endDate ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.endDate && <p className="mt-1 text-sm text-red-600">{errors.endDate}</p>}
              </div>
            </div>

            {/* Pays */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Globe className="inline w-4 h-4 mr-1" />
                Pays ciblés *
              </label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={handleSelectAllCountries}
                    className="px-3 py-2 text-sm border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {isAllCountriesSelected ? 'Désélectionner tous' : 'Sélectionner tous'}
                  </button>
                  <span className="text-sm text-gray-500">
                    ({formData.countries.length} pays sélectionnés)
                  </span>
                </div>
                <textarea
                  value={formData.countries.join(', ')}
                  onChange={(e) => handleCountriesChange(e.target.value)}
                  placeholder="Saisir les pays séparés par des virgules"
                  rows={3}
                  className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    errors.countries ? 'border-red-300' : 'border-gray-300'
                  }`}
                />
                {errors.countries && <p className="mt-1 text-sm text-red-600">{errors.countries}</p>}
              </div>
            </div>

            {/* Tags */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <TagInput
                label="KPIs"
                value={formData.kpis}
                onChange={(kpis) => handleInputChange('kpis', kpis)}
                placeholder="Ex: CTR, Conversion"
                maxTags={5}
              />
              
              <TagInput
                label="Audience"
                value={formData.audience}
                onChange={(audience) => handleInputChange('audience', audience)}
                placeholder="Ex: Premium, Mobile"
                maxTags={5}
              />
              
              <TagInput
                label="Type de contenu"
                value={formData.contentType}
                onChange={(contentType) => handleInputChange('contentType', contentType)}
                placeholder="Ex: Banner, Email"
                maxTags={5}
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Description (optionnel)
              </label>
              <textarea
                id="description"
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Décrivez l'objectif et les détails de l'expérience"
              />
            </div>

            {/* Control Group */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="hasControlGroup"
                  checked={formData.hasControlGroup}
                  onChange={(e) => handleInputChange('hasControlGroup', e.target.checked)}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="hasControlGroup" className="text-sm font-medium text-gray-700">
                  Inclure un groupe de contrôle
                </label>
              </div>
              
              {formData.hasControlGroup && (
                <div>
                  <label htmlFor="controlGroupDescription" className="block text-sm font-medium text-gray-700 mb-2">
                    Description du groupe de contrôle
                  </label>
                  <textarea
                    id="controlGroupDescription"
                    value={formData.controlGroupDescription}
                    onChange={(e) => handleInputChange('controlGroupDescription', e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Décrivez le groupe de contrôle"
                  />
                </div>
              )}
            </div>

            {/* Liaison d'expériences */}
            {availableExperiments.length > 0 && (
              <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700">
                  Lier à d'autres expériences (optionnel)
                </label>
                
                <div className="space-y-2 max-h-32 overflow-y-auto border border-gray-200 rounded-md p-3">
                  {availableExperiments.map((exp) => (
                    <div key={exp.id} className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id={`link-${exp.id}`}
                        checked={formData.linkedExperiments.includes(exp.id)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            handleInputChange('linkedExperiments', [...formData.linkedExperiments, exp.id]);
                          } else {
                            handleInputChange('linkedExperiments', formData.linkedExperiments.filter(id => id !== exp.id));
                          }
                        }}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor={`link-${exp.id}`} className="text-sm text-gray-700 flex-1">
                        {exp.name}
                      </label>
                    </div>
                  ))}
                </div>
                
                {formData.linkedExperiments.length > 0 && (
                  <div>
                    <label htmlFor="linkContext" className="block text-sm font-medium text-gray-700 mb-2">
                      Contexte de la liaison
                    </label>
                    <input
                      type="text"
                      id="linkContext"
                      value={formData.linkContext}
                      onChange={(e) => handleInputChange('linkContext', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Ex: Tests complémentaires, même audience"
                    />
                  </div>
                )}
              </div>
            )}

            {/* Upload d'image */}
            <ImageUpload
              value={formData.image}
              onChange={(image) => handleInputChange('image', image)}
            />
          </form>
        </div>

        {/* Footer */}
        <div className="flex space-x-3 p-6 border-t border-gray-200 bg-gray-50">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Annuler
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            {experiment ? 'Modifier' : 'Créer'} l'expérience
          </button>
        </div>
      </div>
    </div>
  );
};