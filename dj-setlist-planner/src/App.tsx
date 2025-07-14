import React, { useState } from 'react';
import { Song, SetlistItem } from './types';
import SongCard from './components/SongCard';
import SetlistBuilder from './components/SetlistBuilder';
import FileUpload from './components/FileUpload';
import APIIntegration from './components/APIIntegration';
import { sampleSongs } from './data/sampleSongs';
import { 
  Music, 
  Upload, 
  Link2, 
  ListMusic, 
  Disc3,
  Plus,
  Settings,
  PlayCircle 
} from 'lucide-react';

function App() {
  const [songs, setSongs] = useState<Song[]>(sampleSongs);
  const [activeTab, setActiveTab] = useState<'library' | 'setlist' | 'upload' | 'connect'>('library');
  const [savedSetlists, setSavedSetlists] = useState<SetlistItem[][]>([]);

  const handleFilesUploaded = (newSongs: Song[]) => {
    setSongs([...songs, ...newSongs]);
    setActiveTab('library');
  };

  const handleSongsImported = (importedSongs: Song[]) => {
    setSongs([...songs, ...importedSongs]);
    setActiveTab('library');
  };

  const handleSaveSetlist = (setlistItems: SetlistItem[]) => {
    setSavedSetlists([...savedSetlists, setlistItems]);
    alert('Setlist saved successfully!');
  };

  const tabs = [
    {
      id: 'library' as const,
      name: 'Song Library',
      icon: Music,
      description: 'Browse and manage your music collection',
    },
    {
      id: 'setlist' as const,
      name: 'Setlist Builder',
      icon: ListMusic,
      description: 'Create and organize your DJ sets',
    },
    {
      id: 'upload' as const,
      name: 'Upload Files',
      icon: Upload,
      description: 'Upload local audio files',
    },
    {
      id: 'connect' as const,
      name: 'Connect Platforms',
      icon: Link2,
      description: 'Import from Spotify & SoundCloud',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="bg-dark-100 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Disc3 className="w-8 h-8 text-primary-500" />
              <h1 className="text-xl font-bold text-white">DJ Setlist Planner</h1>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-400">
                {songs.length} songs • {savedSetlists.length} saved setlists
              </div>
              <button className="p-2 text-gray-400 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-dark-200 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-400'
                      : 'border-transparent text-gray-400 hover:text-gray-300 hover:border-gray-600'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Description */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-2">
            {tabs.find(tab => tab.id === activeTab)?.name}
          </h2>
          <p className="text-gray-400">
            {tabs.find(tab => tab.id === activeTab)?.description}
          </p>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'library' && (
            <div className="space-y-6">
              {/* Library Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-dark-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white">{songs.length}</div>
                  <div className="text-sm text-gray-400">Total Songs</div>
                </div>
                <div className="bg-dark-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white">
                    {songs.filter(s => s.source === 'spotify').length}
                  </div>
                  <div className="text-sm text-gray-400">Spotify</div>
                </div>
                <div className="bg-dark-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white">
                    {songs.filter(s => s.source === 'soundcloud').length}
                  </div>
                  <div className="text-sm text-gray-400">SoundCloud</div>
                </div>
                <div className="bg-dark-200 rounded-lg p-4">
                  <div className="text-2xl font-bold text-white">
                    {songs.filter(s => s.source === 'local').length}
                  </div>
                  <div className="text-sm text-gray-400">Local Files</div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="flex space-x-4">
                <button
                  onClick={() => setActiveTab('upload')}
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 inline mr-2" />
                  Add Songs
                </button>
                <button
                  onClick={() => setActiveTab('setlist')}
                  className="btn-secondary"
                >
                  <PlayCircle className="w-4 h-4 inline mr-2" />
                  Create Setlist
                </button>
              </div>

              {/* Song Grid */}
              {songs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {songs.map(song => (
                    <SongCard
                      key={song.id}
                      song={song}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Music className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-400 mb-2">
                    No songs in your library
                  </h3>
                  <p className="text-gray-500 mb-6">
                    Get started by uploading local files or connecting to streaming platforms
                  </p>
                  <div className="flex justify-center space-x-4">
                    <button
                      onClick={() => setActiveTab('upload')}
                      className="btn-primary"
                    >
                      Upload Files
                    </button>
                    <button
                      onClick={() => setActiveTab('connect')}
                      className="btn-secondary"
                    >
                      Connect Platforms
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'setlist' && (
            <SetlistBuilder 
              songs={songs} 
              onSaveSetlist={handleSaveSetlist}
            />
          )}

          {activeTab === 'upload' && (
            <FileUpload onFilesUploaded={handleFilesUploaded} />
          )}

          {activeTab === 'connect' && (
            <APIIntegration onSongsImported={handleSongsImported} />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-dark-100 border-t border-gray-700 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">DJ Setlist Planner - Create the perfect flow for your sets</p>
            <p className="text-sm">
              Built with React, TypeScript, and Tailwind CSS. 
              Features drag & drop, API integrations, and scenario planning.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
