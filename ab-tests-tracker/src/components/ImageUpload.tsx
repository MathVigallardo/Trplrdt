import React, { useState, useRef, DragEvent } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

interface ImageUploadProps {
  value: string;
  onChange: (image: string) => void;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ value, onChange }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
  const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  const validateFile = (file: File): boolean => {
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Type de fichier non supporté. Utilisez JPG, PNG ou WebP.');
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('Le fichier est trop volumineux. Maximum 5MB.');
      return false;
    }

    setError('');
    return true;
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        resolve(result);
      };
      reader.onerror = () => {
        reject(new Error('Erreur lors de la lecture du fichier'));
      };
      reader.readAsDataURL(file);
    });
  };

  const handleFileUpload = async (file: File) => {
    if (!validateFile(file)) {
      return;
    }

    try {
      const base64 = await convertToBase64(file);
      onChange(base64);
    } catch (err) {
      setError('Erreur lors du traitement de l\'image');
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileUpload(files[0]);
    }
  };

  const handleRemoveImage = () => {
    onChange('');
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleBrowseClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        Image (optionnel)
      </label>

      {value ? (
        /* Aperçu de l'image */
        <div className="relative group">
          <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <img
                  src={value}
                  alt="Aperçu de l'expérience"
                  className="w-32 h-24 object-cover rounded-md border border-gray-200"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <ImageIcon size={16} className="text-green-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Image ajoutée
                  </span>
                </div>
                <p className="text-xs text-gray-500">
                  L'image sera affichée dans les détails de l'expérience.
                </p>
                <div className="mt-2 flex space-x-2">
                  <button
                    type="button"
                    onClick={handleBrowseClick}
                    className="text-xs text-blue-600 hover:text-blue-800 underline"
                  >
                    Remplacer
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="text-xs text-red-600 hover:text-red-800 underline"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Zone de drop */
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
            isDragging
              ? 'border-blue-400 bg-blue-50'
              : error
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <div className="space-y-4">
            <div className="flex justify-center">
              <Upload
                size={32}
                className={`${
                  isDragging
                    ? 'text-blue-500'
                    : error
                    ? 'text-red-400'
                    : 'text-gray-400'
                }`}
              />
            </div>
            
            <div>
              <p className="text-sm font-medium text-gray-900">
                Glissez une image ici ou{' '}
                <button
                  type="button"
                  onClick={handleBrowseClick}
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  parcourez vos fichiers
                </button>
              </p>
              <p className="text-xs text-gray-500 mt-1">
                JPG, PNG, WebP • Maximum 5MB
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Input file caché */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Message d'erreur */}
      {error && (
        <p className="text-sm text-red-600 flex items-center space-x-1">
          <X size={14} />
          <span>{error}</span>
        </p>
      )}

      {/* Information */}
      <p className="text-xs text-gray-500">
        L'image sera stockée localement et affichée uniquement dans les détails de l'expérience.
      </p>
    </div>
  );
};