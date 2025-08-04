import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Channel } from '../types';

interface AddCampaignModalProps {
  channels: Channel[];
  onClose: () => void;
  onAdd: (campaignData: { name: string; channel: Channel }) => void;
}

export const AddCampaignModal: React.FC<AddCampaignModalProps> = ({
  channels,
  onClose,
  onAdd
}) => {
  const [name, setName] = useState('');
  const [selectedChannelId, setSelectedChannelId] = useState(channels[0]?.id || '');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: { [key: string]: string } = {};
    
    if (!name.trim()) {
      newErrors.name = 'Le nom de la campagne est requis';
    }
    
    if (!selectedChannelId) {
      newErrors.channel = 'Veuillez sélectionner un canal';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    const selectedChannel = channels.find(c => c.id === selectedChannelId);
    if (!selectedChannel) return;
    
    onAdd({
      name: name.trim(),
      channel: selectedChannel
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">
            Ajouter une nouvelle campagne
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="campaignName" className="block text-sm font-medium text-gray-700 mb-1">
                Nom de la campagne *
              </label>
              <input
                type="text"
                id="campaignName"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) {
                    setErrors({ ...errors, name: '' });
                  }
                }}
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.name ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="Ex: HP 6.0"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600">{errors.name}</p>
              )}
            </div>
            
            <div>
              <label htmlFor="channelSelect" className="block text-sm font-medium text-gray-700 mb-1">
                Canal *
              </label>
              <select
                id="channelSelect"
                value={selectedChannelId}
                onChange={(e) => {
                  setSelectedChannelId(e.target.value);
                  if (errors.channel) {
                    setErrors({ ...errors, channel: '' });
                  }
                }}
                className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.channel ? 'border-red-300' : 'border-gray-300'
                }`}
              >
                <option value="">Sélectionner un canal</option>
                {channels.map((channel) => (
                  <option key={channel.id} value={channel.id}>
                    {channel.name}
                  </option>
                ))}
              </select>
              {errors.channel && (
                <p className="mt-1 text-sm text-red-600">{errors.channel}</p>
              )}
            </div>
          </div>
          
          <div className="flex space-x-3 mt-6 pt-4 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};