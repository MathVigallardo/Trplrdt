import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, Music, AlertCircle } from 'lucide-react';
import { Song } from '../types';
import { v4 as uuidv4 } from 'uuid';

interface FileUploadProps {
  onFilesUploaded: (songs: Song[]) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFilesUploaded, className }) => {
  const processAudioFile = useCallback(async (file: File): Promise<Song> => {
    // Create a basic song object with file metadata
    // In a real implementation, you'd extract BPM and key using audio analysis libraries
    const song: Song = {
      id: uuidv4(),
      title: file.name.replace(/\.[^/.]+$/, ''), // Remove file extension
      artist: 'Unknown Artist',
      bpm: 120, // Default BPM - would be detected in real implementation
      key: 'C', // Default key - would be detected in real implementation
      duration: 0, // Would be extracted from audio metadata
      source: 'local',
      sourceUrl: URL.createObjectURL(file),
    };

    // Extract basic metadata using HTML5 Audio API
    return new Promise((resolve) => {
      const audio = new Audio();
      audio.src = song.sourceUrl!;
      
      audio.addEventListener('loadedmetadata', () => {
        song.duration = Math.round(audio.duration);
        resolve(song);
      });
      
      audio.addEventListener('error', () => {
        // If metadata fails to load, still return the basic song object
        resolve(song);
      });
    });
  }, []);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const audioFiles = acceptedFiles.filter(file => 
      file.type.startsWith('audio/') || 
      /\.(mp3|wav|flac|aac|ogg|m4a)$/i.test(file.name)
    );

    if (audioFiles.length === 0) {
      alert('Please upload valid audio files (MP3, WAV, FLAC, AAC, OGG, M4A)');
      return;
    }

    try {
      const songs = await Promise.all(
        audioFiles.map(file => processAudioFile(file))
      );
      onFilesUploaded(songs);
    } catch (error) {
      console.error('Error processing audio files:', error);
      alert('Error processing some audio files');
    }
  }, [onFilesUploaded, processAudioFile]);

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      'audio/*': ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.m4a']
    },
    multiple: true,
    maxSize: 50 * 1024 * 1024, // 50MB max file size
  });

  return (
    <div className={className}>
      <div
        {...getRootProps()}
        className={`drop-zone cursor-pointer ${
          isDragActive ? 'border-primary-400 bg-primary-50 bg-opacity-10' : ''
        } ${
          isDragReject ? 'border-red-400 bg-red-50 bg-opacity-10' : ''
        }`}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center space-y-4">
          {isDragReject ? (
            <AlertCircle className="w-12 h-12 text-red-400" />
          ) : (
            <Upload className="w-12 h-12 text-gray-400" />
          )}
          
          <div className="text-center">
            {isDragActive ? (
              <p className="text-lg text-primary-400 font-medium">
                Drop your audio files here...
              </p>
            ) : isDragReject ? (
              <p className="text-lg text-red-400 font-medium">
                Invalid file type. Please upload audio files only.
              </p>
            ) : (
              <>
                <p className="text-lg text-gray-300 font-medium">
                  Drag & drop audio files here
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  or click to browse your computer
                </p>
              </>
            )}
          </div>
          
          <div className="flex items-center space-x-2 text-xs text-gray-500">
            <Music className="w-4 h-4" />
            <span>Supports MP3, WAV, FLAC, AAC, OGG, M4A</span>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 bg-dark-200 rounded-lg">
        <h4 className="text-sm font-semibold text-gray-300 mb-2">Note:</h4>
        <p className="text-xs text-gray-400">
          BPM and key detection are simulated for demo purposes. In a production environment, 
          you would integrate with audio analysis libraries like librosa or Essentia.js to 
          automatically detect these properties.
        </p>
      </div>
    </div>
  );
};

export default FileUpload;