export interface Song {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  key: string;
  duration?: number; // in seconds
  source: 'spotify' | 'soundcloud' | 'local';
  sourceUrl?: string;
  artwork?: string;
  audioPreviewUrl?: string;
}

export interface SetlistItem {
  id: string;
  songId: string;
  position: number;
  nextOptions?: string[]; // Array of song IDs that can follow this song
  notes?: string;
}

export interface Setlist {
  id: string;
  name: string;
  description?: string;
  items: SetlistItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ConnectionPoint {
  x: number;
  y: number;
}

export interface SongConnection {
  fromSongId: string;
  toSongId: string;
  fromPoint: ConnectionPoint;
  toPoint: ConnectionPoint;
}