import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { AppState, MatrixCell as MatrixCellType, Experiment } from '../types';
import { ExperimentCard } from './ExperimentCard';
import { ExperimentModal } from './ExperimentModal';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';

interface MatrixCellProps {
  cell: MatrixCellType;
  state: AppState;
  onUpdateState: (state: AppState) => void;
}

export const MatrixCell: React.FC<MatrixCellProps> = ({ cell, state, onUpdateState }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExperiment, setEditingExperiment] = useState<Experiment | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const experiments = cell.experiments.map(id => state.experiments[id]).filter(Boolean);
  const isEmpty = experiments.length === 0;

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = cell.experiments.findIndex(id => id === active.id);
      const newIndex = cell.experiments.findIndex(id => id === over.id);
      
      if (oldIndex !== -1 && newIndex !== -1) {
        const newOrder = arrayMove(cell.experiments, oldIndex, newIndex);
        
        const updatedMatrix = {
          ...state.matrix,
          [`${cell.campaignId}-${cell.countryId}`]: {
            ...cell,
            experiments: newOrder
          }
        };

        onUpdateState({
          ...state,
          matrix: updatedMatrix
        });
      }
    }
  };

  const handleAddExperiment = () => {
    setEditingExperiment(null);
    setIsModalOpen(true);
  };

  const handleEditExperiment = (experiment: Experiment) => {
    setEditingExperiment(experiment);
    setIsModalOpen(true);
  };

  const handleDeleteExperiment = (experimentId: string) => {
    // Supprimer l'expérience de la cellule
    const updatedCell = {
      ...cell,
      experiments: cell.experiments.filter(id => id !== experimentId)
    };

    const updatedMatrix = {
      ...state.matrix,
      [`${cell.campaignId}-${cell.countryId}`]: updatedCell
    };

    // Supprimer l'expérience des données globales
    const updatedExperiments = { ...state.experiments };
    delete updatedExperiments[experimentId];

    onUpdateState({
      ...state,
      experiments: updatedExperiments,
      matrix: updatedMatrix
    });
  };

  const handleSaveExperiment = (experimentData: any) => {
    let experimentId: string;
    
    if (editingExperiment) {
      // Modification d'une expérience existante
      experimentId = editingExperiment.id;
    } else {
      // Création d'une nouvelle expérience
      experimentId = `exp-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }

    const experiment: Experiment = {
      id: experimentId,
      ...experimentData
    };

    const updatedExperiments = {
      ...state.experiments,
      [experimentId]: experiment
    };

    // Ajouter l'expérience à la cellule si c'est une nouvelle expérience
    let updatedMatrix = state.matrix;
    if (!editingExperiment) {
      const updatedCell = {
        ...cell,
        experiments: [...cell.experiments, experimentId]
      };

      updatedMatrix = {
        ...state.matrix,
        [`${cell.campaignId}-${cell.countryId}`]: updatedCell
      };
    }

    onUpdateState({
      ...state,
      experiments: updatedExperiments,
      matrix: updatedMatrix
    });

    setIsModalOpen(false);
    setEditingExperiment(null);
  };

  if (isEmpty) {
    return (
      <div className="min-h-[100px] flex items-center justify-center">
        <button
          onClick={handleAddExperiment}
          className="group flex flex-col items-center justify-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 w-full min-h-[80px]"
        >
          <Plus className="w-6 h-6 text-gray-400 group-hover:text-blue-500 mb-1" />
          <span className="text-sm text-gray-500 group-hover:text-blue-600 font-medium">
            Ajouter expérience
          </span>
        </button>
        
        {isModalOpen && (
          <ExperimentModal
            experiment={editingExperiment}
            campaignId={cell.campaignId}
            countryId={cell.countryId}
            state={state}
            onClose={() => {
              setIsModalOpen(false);
              setEditingExperiment(null);
            }}
            onSave={handleSaveExperiment}
          />
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2 min-h-[100px]">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext items={cell.experiments} strategy={verticalListSortingStrategy}>
          {experiments.map((experiment) => (
            <ExperimentCard
              key={experiment.id}
              experiment={experiment}
              state={state}
              onEdit={() => handleEditExperiment(experiment)}
              onDelete={() => handleDeleteExperiment(experiment.id)}
            />
          ))}
        </SortableContext>
      </DndContext>
      
      {/* Bouton d'ajout discret pour cellules occupées */}
      <button
        onClick={handleAddExperiment}
        className="group w-full flex items-center justify-center p-2 border border-dashed border-gray-200 rounded hover:border-blue-400 hover:bg-blue-50 transition-all duration-200"
      >
        <Plus className="w-4 h-4 text-gray-300 group-hover:text-blue-500" />
        <span className="ml-1 text-xs text-gray-400 group-hover:text-blue-600">
          Ajouter
        </span>
      </button>

      {isModalOpen && (
        <ExperimentModal
          experiment={editingExperiment}
          campaignId={cell.campaignId}
          countryId={cell.countryId}
          state={state}
          onClose={() => {
            setIsModalOpen(false);
            setEditingExperiment(null);
          }}
          onSave={handleSaveExperiment}
        />
      )}
    </div>
  );
};