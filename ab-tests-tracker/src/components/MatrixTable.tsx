import React, { useState } from 'react';
import { AppState, Campaign, Country } from '../types';
import { MatrixCell } from './MatrixCell';
import { EditableText } from './EditableText';
import { AddCampaignModal } from './AddCampaignModal';
import { Plus, GripVertical } from 'lucide-react';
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
import {
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface MatrixTableProps {
  state: AppState;
  onUpdateState: (state: AppState) => void;
}

interface SortableCountryRowProps {
  country: Country;
  campaigns: Campaign[];
  state: AppState;
  onUpdateState: (state: AppState) => void;
  onUpdateCountryName: (countryId: string, newName: string) => void;
}

const SortableCountryRow: React.FC<SortableCountryRowProps> = ({
  country,
  campaigns,
  state,
  onUpdateState,
  onUpdateCountryName,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: country.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <tr ref={setNodeRef} style={style} className="border-b border-gray-200 hover:bg-gray-50">
      <td className="px-4 py-3 bg-gray-50 border-r border-gray-200 sticky left-0 z-10">
        <div className="flex items-center space-x-2">
          <div
            {...attributes}
            {...listeners}
            className="cursor-grab hover:cursor-grabbing text-gray-400 hover:text-gray-600"
          >
            <GripVertical size={16} />
          </div>
          <EditableText
            value={country.name}
            onSave={(newName) => onUpdateCountryName(country.id, newName)}
            className="font-medium text-gray-900 min-w-0 flex-1"
          />
        </div>
      </td>
      {campaigns.map((campaign) => {
        const cellKey = `${campaign.id}-${country.id}`;
        const cell = state.matrix[cellKey];
        return (
          <td key={campaign.id} className="px-2 py-2 border-r border-gray-200 align-top">
            <MatrixCell
              cell={cell}
              state={state}
              onUpdateState={onUpdateState}
            />
          </td>
        );
      })}
    </tr>
  );
};

export const MatrixTable: React.FC<MatrixTableProps> = ({ state, onUpdateState }) => {
  const [isAddCampaignModalOpen, setIsAddCampaignModalOpen] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Trier les pays par ordre
  const sortedCountries = Object.values(state.countries).sort((a, b) => a.order - b.order);
  
  // Trier les campagnes par canal
  const sortedCampaigns = Object.values(state.campaigns).sort((a, b) => {
    if (a.channel.name !== b.channel.name) {
      return a.channel.name.localeCompare(b.channel.name);
    }
    return a.name.localeCompare(b.name);
  });

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = sortedCountries.findIndex(country => country.id === active.id);
      const newIndex = sortedCountries.findIndex(country => country.id === over.id);
      
      const newOrder = arrayMove(sortedCountries, oldIndex, newIndex);
      
      const updatedCountries = { ...state.countries };
      newOrder.forEach((country, index) => {
        updatedCountries[country.id] = { ...country, order: index };
      });

      onUpdateState({
        ...state,
        countries: updatedCountries
      });
    }
  };

  const handleUpdateCampaignName = (campaignId: string, newName: string) => {
    const updatedCampaigns = {
      ...state.campaigns,
      [campaignId]: {
        ...state.campaigns[campaignId],
        name: newName
      }
    };

    onUpdateState({
      ...state,
      campaigns: updatedCampaigns
    });
  };

  const handleUpdateCountryName = (countryId: string, newName: string) => {
    const updatedCountries = {
      ...state.countries,
      [countryId]: {
        ...state.countries[countryId],
        name: newName
      }
    };

    onUpdateState({
      ...state,
      countries: updatedCountries
    });
  };

  const handleAddCountry = () => {
    const newCountryId = `country-${Date.now()}`;
    const maxOrder = Math.max(...Object.values(state.countries).map(c => c.order), -1);
    
    const newCountry: Country = {
      id: newCountryId,
      name: 'Nouveau Pays',
      order: maxOrder + 1
    };

    const updatedCountries = {
      ...state.countries,
      [newCountryId]: newCountry
    };

    // Créer les cellules de matrice pour ce nouveau pays
    const updatedMatrix = { ...state.matrix };
    Object.keys(state.campaigns).forEach(campaignId => {
      const cellKey = `${campaignId}-${newCountryId}`;
      updatedMatrix[cellKey] = {
        campaignId,
        countryId: newCountryId,
        experiments: []
      };
    });

    onUpdateState({
      ...state,
      countries: updatedCountries,
      matrix: updatedMatrix
    });
  };

  const handleDeleteCountry = (countryId: string) => {
    const updatedCountries = { ...state.countries };
    delete updatedCountries[countryId];

    // Supprimer les cellules de matrice pour ce pays
    const updatedMatrix = { ...state.matrix };
    Object.keys(state.campaigns).forEach(campaignId => {
      const cellKey = `${campaignId}-${countryId}`;
      delete updatedMatrix[cellKey];
    });

    onUpdateState({
      ...state,
      countries: updatedCountries,
      matrix: updatedMatrix
    });
  };

  // Grouper les campagnes par canal
  const campaignsByChannel = sortedCampaigns.reduce((acc, campaign) => {
    const channelName = campaign.channel.name;
    if (!acc[channelName]) {
      acc[channelName] = [];
    }
    acc[channelName].push(campaign);
    return acc;
  }, {} as { [channelName: string]: Campaign[] });

  return (
    <div className="flex flex-col h-full">
      {/* En-tête */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">
            Outil de Suivi des AB Tests - Recommandations Hôtelières
          </h1>
          <button
            onClick={() => setIsAddCampaignModalOpen(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Plus className="w-4 h-4 mr-2" />
            Ajouter Campagne
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="flex-1 overflow-auto">
        <table className="w-full border-collapse bg-white">
          {/* En-têtes avec canaux et campagnes */}
          <thead>
            {/* Ligne des canaux */}
            <tr className="bg-gray-100">
              <th className="px-4 py-3 text-left font-semibold text-gray-900 border-r border-gray-300 sticky left-0 z-20 bg-gray-100">
                Pays
              </th>
              {Object.entries(campaignsByChannel).map(([channelName, campaigns]) => (
                <th
                  key={channelName}
                  colSpan={campaigns.length}
                  className="px-4 py-3 text-center font-semibold text-gray-900 border-r border-gray-300 bg-blue-50"
                >
                  {channelName}
                </th>
              ))}
            </tr>
            {/* Ligne des campagnes */}
            <tr className="bg-gray-50">
              <th className="px-4 py-2 border-r border-gray-300 sticky left-0 z-20 bg-gray-50"></th>
              {sortedCampaigns.map((campaign) => (
                <th key={campaign.id} className="px-2 py-2 border-r border-gray-300 min-w-[200px]">
                  <EditableText
                    value={campaign.name}
                    onSave={(newName) => handleUpdateCampaignName(campaign.id, newName)}
                    className="text-sm font-medium text-gray-700 text-center w-full"
                  />
                </th>
              ))}
            </tr>
          </thead>

          {/* Corps du tableau */}
          <tbody>
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext items={sortedCountries.map(c => c.id)} strategy={verticalListSortingStrategy}>
                {sortedCountries.map((country) => (
                  <SortableCountryRow
                    key={country.id}
                    country={country}
                    campaigns={sortedCampaigns}
                    state={state}
                    onUpdateState={onUpdateState}
                    onUpdateCountryName={handleUpdateCountryName}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </tbody>
        </table>
      </div>

      {/* Bouton pour ajouter un pays */}
      <div className="bg-white border-t border-gray-200 p-4">
        <button
          onClick={handleAddCountry}
          className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          <Plus className="w-4 h-4 mr-2" />
          Ajouter Pays
        </button>
      </div>

      {/* Modal d'ajout de campagne */}
      {isAddCampaignModalOpen && (
        <AddCampaignModal
          channels={Object.values(state.channels)}
          onClose={() => setIsAddCampaignModalOpen(false)}
          onAdd={(campaignData) => {
            const newCampaignId = `campaign-${Date.now()}`;
            const newCampaign: Campaign = {
              id: newCampaignId,
              name: campaignData.name,
              channel: campaignData.channel
            };

            const updatedCampaigns = {
              ...state.campaigns,
              [newCampaignId]: newCampaign
            };

            // Créer les cellules de matrice pour cette nouvelle campagne
            const updatedMatrix = { ...state.matrix };
            Object.keys(state.countries).forEach(countryId => {
              const cellKey = `${newCampaignId}-${countryId}`;
              updatedMatrix[cellKey] = {
                campaignId: newCampaignId,
                countryId,
                experiments: []
              };
            });

            onUpdateState({
              ...state,
              campaigns: updatedCampaigns,
              matrix: updatedMatrix
            });

            setIsAddCampaignModalOpen(false);
          }}
        />
      )}
    </div>
  );
};