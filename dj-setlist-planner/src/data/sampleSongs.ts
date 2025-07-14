import { Song } from '../types';
import { v4 as uuidv4 } from 'uuid';

export const sampleSongs: Song[] = [
  // Electronic/EDM
  {
    id: uuidv4(),
    title: "Strobe",
    artist: "Deadmau5",
    bpm: 128,
    key: "F#m",
    duration: 645, // 10:45
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273c4f1b2b5e6b6c0b5e4b6c0b5"
  },
  {
    id: uuidv4(),
    title: "One More Time",
    artist: "Daft Punk",
    bpm: 123,
    key: "Em",
    duration: 320,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273d6b6c0b5e4b6c0b5e6b6c0b5"
  },
  {
    id: uuidv4(),
    title: "Bangarang",
    artist: "Skrillex",
    bpm: 110,
    key: "F#m",
    duration: 215,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273a5e2b58c4c75b0e4b6c0b5e6"
  },
  {
    id: uuidv4(),
    title: "Scary Monsters and Nice Sprites",
    artist: "Skrillex",
    bpm: 140,
    key: "G#m",
    duration: 297,
    source: "soundcloud",
    artwork: "https://i1.sndcdn.com/artworks-000000000002-sample.jpg"
  },
  
  // House
  {
    id: uuidv4(),
    title: "This Is What You Came For",
    artist: "Calvin Harris ft. Rihanna",
    bpm: 124,
    key: "Am",
    duration: 234,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273b5e6b6c0b5e4b6c0b5e6b6c0"
  },
  {
    id: uuidv4(),
    title: "Ghosts 'n' Stuff",
    artist: "Deadmau5",
    bpm: 128,
    key: "Fm",
    duration: 342,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273e4b6c0b5e6b6c0b5d6b6c0b5"
  },
  {
    id: uuidv4(),
    title: "Satisfaction",
    artist: "Benny Benassi",
    bpm: 130,
    key: "Bm",
    duration: 296,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273c0b5e4b6c0b5e6b6c0b5d6b6"
  },
  
  // Progressive House
  {
    id: uuidv4(),
    title: "Language",
    artist: "Porter Robinson",
    bpm: 128,
    key: "D",
    duration: 325,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273b6c0b5e4b6c0b5e6b6c0b5d6"
  },
  {
    id: uuidv4(),
    title: "Clarity",
    artist: "Zedd ft. Foxes",
    bpm: 128,
    key: "G",
    duration: 271,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273e6b6c0b5d6b6c0b5e4b6c0b5"
  },
  
  // Trance
  {
    id: uuidv4(),
    title: "Adagio for Strings",
    artist: "Tiësto",
    bpm: 136,
    key: "Cm",
    duration: 412,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273d6b6c0b5e6b6c0b5e4b6c0b5"
  },
  {
    id: uuidv4(),
    title: "Concrete Angel",
    artist: "Gareth Emery ft. Christina Novelli",
    bpm: 132,
    key: "Em",
    duration: 267,
    source: "soundcloud",
    artwork: "https://i1.sndcdn.com/artworks-000000000003-sample.jpg"
  },
  
  // Dubstep/Bass
  {
    id: uuidv4(),
    title: "Cinema",
    artist: "Skrillex (Benny Benassi Remix)",
    bpm: 128,
    key: "Am",
    duration: 319,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273c0b5e6b6c0b5d6b6c0b5e4b6"
  },
  {
    id: uuidv4(),
    title: "Bass Cannon",
    artist: "Flux Pavilion",
    bpm: 140,
    key: "F#m",
    duration: 245,
    source: "soundcloud",
    artwork: "https://i1.sndcdn.com/artworks-000000000004-sample.jpg"
  },
  
  // Tech House
  {
    id: uuidv4(),
    title: "Losing It",
    artist: "Fisher",
    bpm: 126,
    key: "Gm",
    duration: 213,
    source: "spotify",
    artwork: "https://i.scdn.co/image/ab67616d0000b273b5e4b6c0b5e6b6c0b5d6b6c0"
  },
  {
    id: uuidv4(),
    title: "Pumped Up Kicks",
    artist: "Butch (Remix)",
    bpm: 124,
    key: "F#m",
    duration: 367,
    source: "local",
    artwork: "https://i.scdn.co/image/ab67616d0000b273e6b6c0b5d6b6c0b5e4b6c0b5"
  },
];

// Helper function to get songs by BPM range
export const getSongsByBPMRange = (minBpm: number, maxBpm: number): Song[] => {
  return sampleSongs.filter(song => song.bpm >= minBpm && song.bpm <= maxBpm);
};

// Helper function to get songs by key
export const getSongsByKey = (key: string): Song[] => {
  return sampleSongs.filter(song => song.key === key);
};

// Helper function to get songs by source
export const getSongsBySource = (source: Song['source']): Song[] => {
  return sampleSongs.filter(song => song.source === source);
};