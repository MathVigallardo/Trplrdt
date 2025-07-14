import React, { useState } from 'react';
import { Search, ExternalLink, Music2, CloudIcon } from 'lucide-react';
import { Song } from '../types';
import SongCard from './SongCard';
import { v4 as uuidv4 } from 'uuid';

interface APIIntegrationProps {
  onSongsImported: (songs: Song[]) => void;
}

// Mock Spotify search results
const mockSpotifyResults: Song[] = [
  {
    id: uuidv4(),
    title: "Levels",
    artist: "Avicii",
    bpm: 126,
    key: "F#m",
    duration: 203,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273e5e2b58c4c75b0e4b6c0b5e6"
  },
  {
    id: uuidv4(),
    title: "Titanium",
    artist: "David Guetta ft. Sia",
    bpm: 126,
    key: "Fm",
    duration: 245,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273c5d1b6b5e6b6c0b5e4b6c0b5"
  },
  {
    id: uuidv4(),
    title: "Animals",
    artist: "Martin Garrix",
    bpm: 128,
    key: "Gm",
    duration: 302,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273d6b6c0b5e4b6c0b5e6b6c0b5"
  },
];

// Mock SoundCloud search results
const mockSoundCloudResults: Song[] = [
  {
    id: uuidv4(),
    title: "Underground Mix 2024",
    artist: "DJ TechFlow",
    bpm: 130,
    key: "Am",
    duration: 1800,
    source: "soundcloud",
    artwork: "https://i1.sndcdn.com/artworks-000000000000-sample.jpg"
  },
  {
    id: uuidv4(),
    title: "Deep House Vibes",
    artist: "House Master",
    bpm: 122,
    key: "Em",
    duration: 420,
    source: "soundcloud",
    artwork: "https://i1.sndcdn.com/artworks-000000000001-sample.jpg"
  },
];

const APIIntegration: React.FC<APIIntegrationProps> = ({ onSongsImported }) => {
  const [activeTab, setActiveTab] = useState<'spotify' | 'soundcloud'>('spotify');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const results = activeTab === 'spotify' ? mockSpotifyResults : mockSoundCloudResults;
      const filteredResults = results.filter(song => 
        song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        song.artist.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSearchResults(filteredResults);
      setIsLoading(false);
    }, 1000);
  };

  const handleConnect = () => {
    // In a real implementation, this would handle OAuth flow
    setIsConnected(true);
  };

  const handleImportSongs = (selectedSongs: Song[]) => {
    onSongsImported(selectedSongs);
  };

  const platformConfig = {
    spotify: {
      name: 'Spotify',
      icon: Music2,
      color: 'text-green-400',
      bgColor: 'bg-green-600',
      description: 'Search and import tracks from Spotify',
    },
    soundcloud: {
      name: 'SoundCloud',
      icon: CloudIcon,
      color: 'text-orange-400',
      bgColor: 'bg-orange-600',
      description: 'Search and import tracks from SoundCloud',
    },
  };

  const config = platformConfig[activeTab];
  const Icon = config.icon;

  return (
    <div className="space-y-6">
      {/* Platform Tabs */}
      <div className="flex space-x-4">
        {Object.entries(platformConfig).map(([key, platform]) => {
          const PlatformIcon = platform.icon;
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key as 'spotify' | 'soundcloud')}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                activeTab === key
                  ? `${platform.bgColor} text-white`
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <PlatformIcon className="w-5 h-5" />
              <span>{platform.name}</span>
            </button>
          );
        })}
      </div>

      {/* Platform Integration */}
      <div className="bg-dark-200 rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <Icon className={`w-8 h-8 ${config.color}`} />
          <div>
            <h3 className="text-xl font-semibold text-white">{config.name} Integration</h3>
            <p className="text-gray-400">{config.description}</p>
          </div>
        </div>

        {!isConnected ? (
          <div className="text-center py-8">
            <Icon className={`w-16 h-16 ${config.color} mx-auto mb-4`} />
            <h4 className="text-lg font-semibold text-white mb-2">
              Connect to {config.name}
            </h4>
            <p className="text-gray-400 mb-6">
              Connect your {config.name} account to search and import your favorite tracks
            </p>
            <button onClick={handleConnect} className={`${config.bgColor} hover:opacity-90 text-white font-semibold py-3 px-6 rounded-lg transition-opacity`}>
              <ExternalLink className="w-5 h-5 inline mr-2" />
              Connect {config.name}
            </button>
            
            <div className="mt-6 p-4 bg-dark-300 rounded-lg">
              <h5 className="text-sm font-semibold text-gray-300 mb-2">Demo Mode:</h5>
              <p className="text-xs text-gray-400">
                This is a demo implementation. In production, you would integrate with the actual {config.name} Web API 
                using OAuth authentication and real search endpoints.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Search Interface */}
            <div className="flex space-x-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  placeholder={`Search ${config.name}...`}
                  className="w-full pl-10 pr-4 py-3 bg-dark-300 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="btn-primary px-6"
              >
                {isLoading ? 'Searching...' : 'Search'}
              </button>
            </div>

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div>
                <h4 className="text-lg font-semibold text-white mb-4">
                  Search Results ({searchResults.length})
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {searchResults.map(song => (
                    <SongCard
                      key={song.id}
                      song={song}
                      onAddToSetlist={(song) => handleImportSongs([song])}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {searchResults.length === 0 && searchQuery && !isLoading && (
              <div className="text-center py-8">
                <Search className="w-12 h-12 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400">No results found for "{searchQuery}"</p>
              </div>
            )}

            {/* Disconnect Button */}
            <div className="pt-4 border-t border-gray-700">
              <button
                onClick={() => setIsConnected(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Disconnect from {config.name}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default APIIntegration;