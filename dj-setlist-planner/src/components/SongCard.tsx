import React from 'react';
import { Song } from '../types';
import { Music, Clock, Key } from 'lucide-react';

interface SongCardProps {
  song: Song;
  isDragging?: boolean;
  isInSetlist?: boolean;
  onAddToSetlist?: (song: Song) => void;
  onRemoveFromSetlist?: (songId: string) => void;
  showConnections?: boolean;
}

const SongCard: React.FC<SongCardProps> = ({
  song,
  isDragging = false,
  isInSetlist = false,
  onAddToSetlist,
  onRemoveFromSetlist,
  showConnections = false,
}) => {
  const formatDuration = (seconds?: number) => {
    if (!seconds) return '--:--';
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getSourceColor = (source: Song['source']) => {
    switch (source) {
      case 'spotify':
        return 'text-green-400';
      case 'soundcloud':
        return 'text-orange-400';
      case 'local':
        return 'text-blue-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div
      className={`song-card relative group ${
        isDragging ? 'opacity-50 scale-95' : ''
      } ${isInSetlist ? 'ring-2 ring-primary-500' : ''}`}
    >
      {/* Song artwork or placeholder */}
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {song.artwork ? (
            <img
              src={song.artwork}
              alt={`${song.title} artwork`}
              className="w-16 h-16 rounded-lg object-cover"
            />
          ) : (
            <div className="w-16 h-16 bg-dark-400 rounded-lg flex items-center justify-center">
              <Music className="w-8 h-8 text-gray-500" />
            </div>
          )}
        </div>

        {/* Song info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-white truncate">
            {song.title}
          </h3>
          <p className="text-gray-300 truncate">{song.artist}</p>
          
          {/* Song metadata */}
          <div className="flex items-center space-x-4 mt-2">
            <div className="flex items-center space-x-1">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-sm text-gray-400">{song.bpm} BPM</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Key className="w-3 h-3 text-gray-400" />
              <span className="text-sm text-gray-400">{song.key}</span>
            </div>
            
            {song.duration && (
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3 text-gray-400" />
                <span className="text-sm text-gray-400">
                  {formatDuration(song.duration)}
                </span>
              </div>
            )}
            
            <div className={`text-xs font-semibold ${getSourceColor(song.source)}`}>
              {song.source.toUpperCase()}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col space-y-2">
          {!isInSetlist && onAddToSetlist && (
            <button
              onClick={() => onAddToSetlist(song)}
              className="btn-primary text-xs px-3 py-1"
            >
              Add
            </button>
          )}
          
          {isInSetlist && onRemoveFromSetlist && (
            <button
              onClick={() => onRemoveFromSetlist(song.id)}
              className="bg-red-600 hover:bg-red-700 text-white text-xs px-3 py-1 rounded transition-colors"
            >
              Remove
            </button>
          )}
        </div>
      </div>

      {/* Connection points for flow visualization */}
      {showConnections && (
        <>
          <div className="absolute -left-2 top-1/2 w-4 h-4 bg-primary-500 rounded-full transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
          <div className="absolute -right-2 top-1/2 w-4 h-4 bg-primary-500 rounded-full transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-2 h-2 bg-white rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
          </div>
        </>
      )}
    </div>
  );
};

export default SongCard;