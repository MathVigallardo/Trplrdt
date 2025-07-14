import React, { useState, useRef } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { Song, SetlistItem, SongConnection } from '../types';
import SongCard from './SongCard';
import { Plus, ArrowRight, Save, Play, RotateCcw } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';

interface SetlistBuilderProps {
  songs: Song[];
  onSaveSetlist: (items: SetlistItem[]) => void;
}

const SetlistBuilder: React.FC<SetlistBuilderProps> = ({ songs, onSaveSetlist }) => {
  const [setlistItems, setSetlistItems] = useState<SetlistItem[]>([]);
  const [connections, setConnections] = useState<SongConnection[]>([]);
  const [selectedSongId, setSelectedSongId] = useState<string | null>(null);
  const [connectingMode, setConnectingMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const getSongById = (id: string): Song | undefined => {
    return songs.find(song => song.id === id);
  };

  const addSongToSetlist = (song: Song) => {
    const newItem: SetlistItem = {
      id: uuidv4(),
      songId: song.id,
      position: setlistItems.length,
      nextOptions: [],
    };
    setSetlistItems([...setlistItems, newItem]);
  };

  const removeSongFromSetlist = (itemId: string) => {
    setSetlistItems(setlistItems.filter(item => item.id !== itemId));
    // Remove any connections involving this song
    setConnections(connections.filter(conn => 
      conn.fromSongId !== itemId && conn.toSongId !== itemId
    ));
  };

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(setlistItems);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update positions
    const updatedItems = items.map((item, index) => ({
      ...item,
      position: index,
    }));

    setSetlistItems(updatedItems);
  };

  const handleSongClick = (itemId: string) => {
    if (connectingMode) {
      if (selectedSongId && selectedSongId !== itemId) {
        // Create connection
        const fromItem = setlistItems.find(item => item.id === selectedSongId);
        const toItem = setlistItems.find(item => item.id === itemId);
        
        if (fromItem && toItem) {
          // Update nextOptions for the source song
          const updatedItems = setlistItems.map(item => {
            if (item.id === selectedSongId) {
              return {
                ...item,
                nextOptions: [...(item.nextOptions || []), itemId],
              };
            }
            return item;
          });
          setSetlistItems(updatedItems);

          // Add visual connection
          const newConnection: SongConnection = {
            fromSongId: selectedSongId,
            toSongId: itemId,
            fromPoint: { x: 0, y: 0 }, // Will be calculated in real implementation
            toPoint: { x: 0, y: 0 },
          };
          setConnections([...connections, newConnection]);
        }
        setSelectedSongId(null);
        setConnectingMode(false);
      } else {
        setSelectedSongId(itemId);
      }
    }
  };

  const clearSetlist = () => {
    setSetlistItems([]);
    setConnections([]);
    setSelectedSongId(null);
    setConnectingMode(false);
  };

  const saveSetlist = () => {
    onSaveSetlist(setlistItems);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Setlist Builder</h2>
        <div className="flex space-x-3">
          <button
            onClick={() => setConnectingMode(!connectingMode)}
            className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
              connectingMode
                ? 'bg-green-600 hover:bg-green-700 text-white'
                : 'btn-secondary'
            }`}
          >
            <ArrowRight className="w-4 h-4 inline mr-2" />
            {connectingMode ? 'Connecting...' : 'Connect Songs'}
          </button>
          <button onClick={clearSetlist} className="btn-secondary">
            <RotateCcw className="w-4 h-4 inline mr-2" />
            Clear
          </button>
          <button onClick={saveSetlist} className="btn-primary">
            <Save className="w-4 h-4 inline mr-2" />
            Save Setlist
          </button>
        </div>
      </div>

      {/* Instructions */}
      {connectingMode && (
        <div className="bg-green-900 bg-opacity-20 border border-green-600 rounded-lg p-4">
          <p className="text-green-400 font-medium">
            Connection Mode Active: Click on songs to create flow connections between them.
            This allows you to define multiple possible paths through your setlist.
          </p>
        </div>
      )}

      {/* Setlist Area */}
      <div className="bg-dark-200 rounded-lg p-6" ref={containerRef}>
        {setlistItems.length === 0 ? (
          <div className="text-center py-12">
            <Plus className="w-16 h-16 text-gray-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              Start Building Your Setlist
            </h3>
            <p className="text-gray-500">
              Add songs from your library to create the perfect flow for your set
            </p>
          </div>
        ) : (
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="setlist">
              {(provided, snapshot) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className={`space-y-4 min-h-[200px] ${
                    snapshot.isDraggingOver ? 'bg-primary-900 bg-opacity-20 rounded-lg' : ''
                  }`}
                >
                  {setlistItems.map((item, index) => {
                    const song = getSongById(item.songId);
                    if (!song) return null;

                    return (
                      <Draggable key={item.id} draggableId={item.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            onClick={() => handleSongClick(item.id)}
                            className={`relative cursor-pointer ${
                              selectedSongId === item.id ? 'ring-2 ring-green-500' : ''
                            }`}
                          >
                            {/* Position indicator */}
                            <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center text-xs font-bold text-white">
                              {index + 1}
                            </div>
                            
                            <SongCard
                              song={song}
                              isDragging={snapshot.isDragging}
                              isInSetlist={true}
                              onRemoveFromSetlist={() => removeSongFromSetlist(item.id)}
                              showConnections={true}
                            />

                            {/* Show connections */}
                            {item.nextOptions && item.nextOptions.length > 0 && (
                              <div className="absolute right-0 top-1/2 transform translate-x-full -translate-y-1/2 flex items-center space-x-2 ml-4">
                                <ArrowRight className="w-4 h-4 text-primary-400" />
                                <div className="text-xs text-gray-400">
                                  {item.nextOptions.length} connection{item.nextOptions.length > 1 ? 's' : ''}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </Draggable>
                    );
                  })}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>

      {/* Setlist Actions */}
      {setlistItems.length > 0 && (
        <div className="flex justify-center space-x-4">
          <button className="btn-primary px-6 py-3">
            <Play className="w-5 h-5 inline mr-2" />
            Preview Setlist
          </button>
          <div className="text-sm text-gray-400 flex items-center">
            Total Duration: {
              setlistItems.reduce((total, item) => {
                const song = getSongById(item.songId);
                return total + (song?.duration || 0);
              }, 0)
            } minutes
          </div>
        </div>
      )}

      {/* Available Songs */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Available Songs</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {songs
            .filter(song => !setlistItems.some(item => item.songId === song.id))
            .map(song => (
              <SongCard
                key={song.id}
                song={song}
                onAddToSetlist={addSongToSetlist}
              />
            ))}
        </div>
      </div>
    </div>
  );
};

export default SetlistBuilder;