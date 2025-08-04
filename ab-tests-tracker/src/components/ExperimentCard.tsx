import React from 'react';
import { Edit, Trash2, Users, Target, FileText, GripVertical } from 'lucide-react';
import { Experiment, AppState } from '../types';
import { 
  calculateExperimentStatus, 
  getStatusColor, 
  getStatusLabel,
  truncateArray 
} from '../utils/experimentUtils';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface ExperimentCardProps {
  experiment: Experiment;
  state: AppState;
  onEdit: () => void;
  onDelete: () => void;
}

export const ExperimentCard: React.FC<ExperimentCardProps> = ({
  experiment,
  state,
  onEdit,
  onDelete
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: experiment.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const status = calculateExperimentStatus(experiment);
  const statusColorClass = getStatusColor(status);
  const statusLabel = getStatusLabel(status);
  
  // Tronquer les arrays pour l'affichage
  const { visible: visibleKpis, count: kpisCount } = truncateArray(experiment.kpis, 2);
  const { visible: visibleAudience, count: audienceCount } = truncateArray(experiment.audience, 1);
  const { visible: visibleContentType, count: contentTypeCount } = truncateArray(experiment.contentType, 1);

  // Vérifier s'il y a des expériences liées
  const hasLinkedExperiments = experiment.linkedExperiments && experiment.linkedExperiments.length > 0;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 relative"
    >
      {/* Header avec titre et actions */}
      <div className="flex items-start justify-between p-3 pb-2">
        <div className="flex items-start space-x-2 flex-1">
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab hover:cursor-grabbing text-gray-400 hover:text-gray-600 mt-1"
          >
            <GripVertical size={14} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <FileText size={14} className="text-blue-600 flex-shrink-0" />
              <h3 className="text-sm font-semibold text-gray-900 truncate">
                {experiment.name}
              </h3>
            </div>
            
            {/* Statut avec badge coloré */}
            <div className="flex items-center space-x-2 mb-2">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColorClass}`}>
                {statusLabel}
              </span>
              {hasLinkedExperiments && (
                <span className="text-xs text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                  🔗 Liée
                </span>
              )}
            </div>
          </div>
        </div>
        
        {/* Actions */}
        <div className="flex space-x-1 flex-shrink-0">
          <button
            onClick={onEdit}
            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
            title="Modifier l'expérience"
          >
            <Edit size={14} />
          </button>
          <button
            onClick={onDelete}
            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
            title="Supprimer l'expérience"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Contenu de la carte */}
      <div className="px-3 pb-3 space-y-2">
        {/* Control Group */}
        {experiment.hasControlGroup && (
          <div className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-xs text-gray-600">Control Group</span>
          </div>
        )}

        {/* KPIs */}
        {experiment.kpis.length > 0 && (
          <div className="flex items-center space-x-1">
            <Target size={12} className="text-orange-500 flex-shrink-0" />
            <span className="text-xs text-gray-600">KPIs:</span>
            <div className="flex items-center space-x-1 flex-wrap">
              {visibleKpis.map((kpi, index) => (
                <span key={index} className="text-xs text-gray-800">
                  {kpi}{index < visibleKpis.length - 1 ? ',' : ''}
                </span>
              ))}
              {kpisCount > 0 && (
                <span className="text-xs text-gray-500 bg-gray-100 px-1 rounded">
                  +{kpisCount}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Audience */}
        {experiment.audience.length > 0 && (
          <div className="flex items-center space-x-1">
            <Users size={12} className="text-purple-500 flex-shrink-0" />
            <span className="text-xs text-gray-600">Audience:</span>
            <div className="flex items-center space-x-1 flex-wrap">
              {visibleAudience.map((aud, index) => (
                <span key={index} className="text-xs text-gray-800">
                  {aud}{index < visibleAudience.length - 1 ? ',' : ''}
                </span>
              ))}
              {audienceCount > 0 && (
                <span className="text-xs text-gray-500 bg-gray-100 px-1 rounded">
                  +{audienceCount}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Type de contenu */}
        {experiment.contentType.length > 0 && (
          <div className="flex items-center space-x-1">
            <FileText size={12} className="text-green-500 flex-shrink-0" />
            <span className="text-xs text-gray-600">Contenu:</span>
            <div className="flex items-center space-x-1 flex-wrap">
              {visibleContentType.map((type, index) => (
                <span key={index} className="text-xs text-gray-800">
                  {type}{index < visibleContentType.length - 1 ? ',' : ''}
                </span>
              ))}
              {contentTypeCount > 0 && (
                <span className="text-xs text-gray-500 bg-gray-100 px-1 rounded">
                  +{contentTypeCount}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Dates */}
        <div className="text-xs text-gray-500 pt-1 border-t border-gray-100">
          <div>Début: {new Date(experiment.startDate).toLocaleDateString('fr-FR')}</div>
          {experiment.endDate && (
            <div>Fin: {new Date(experiment.endDate).toLocaleDateString('fr-FR')}</div>
          )}
        </div>
      </div>

      {/* Indicateur de liaison avec d'autres expériences */}
      {hasLinkedExperiments && (
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-blue-500 rounded-full border-2 border-white"></div>
      )}
    </div>
  );
};