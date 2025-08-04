import React, { useState, KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';

interface TagInputProps {
  value: string[];
  onChange: (tags: string[]) => void;
  placeholder: string;
  label: string;
  maxTags?: number;
}

export const TagInput: React.FC<TagInputProps> = ({
  value,
  onChange,
  placeholder,
  label,
  maxTags = 10
}) => {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const addTag = (tagText: string) => {
    const trimmedTag = tagText.trim();
    
    if (!trimmedTag) {
      return;
    }
    
    if (value.includes(trimmedTag)) {
      setError('Ce tag existe déjà');
      return;
    }
    
    if (value.length >= maxTags) {
      setError(`Maximum ${maxTags} tags autorisés`);
      return;
    }
    
    onChange([...value, trimmedTag]);
    setInputValue('');
    setError('');
  };

  const removeTag = (indexToRemove: number) => {
    onChange(value.filter((_, index) => index !== indexToRemove));
    setError('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTag(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && value.length > 0) {
      // Supprimer le dernier tag si l'input est vide et qu'on appuie sur Backspace
      removeTag(value.length - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
    if (error) {
      setError('');
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      {/* Container des tags et input */}
      <div className={`flex flex-wrap gap-2 p-3 border rounded-md focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-blue-500 ${
        error ? 'border-red-300' : 'border-gray-300'
      }`}>
        {/* Tags existants */}
        {value.map((tag, index) => (
          <span
            key={index}
            className="inline-flex items-center px-2 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
          >
            {tag}
            <button
              type="button"
              onClick={() => removeTag(index)}
              className="ml-1 p-0.5 hover:bg-blue-200 rounded-full transition-colors"
              title={`Supprimer ${tag}`}
            >
              <X size={12} />
            </button>
          </span>
        ))}
        
        {/* Input pour ajouter un nouveau tag */}
        {value.length < maxTags && (
          <div className="flex items-center space-x-1 flex-1 min-w-[120px]">
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder={value.length === 0 ? placeholder : 'Ajouter un tag...'}
              className="flex-1 outline-none border-none bg-transparent text-sm placeholder-gray-400"
            />
            {inputValue && (
              <button
                type="button"
                onClick={() => addTag(inputValue)}
                className="p-1 text-blue-600 hover:text-blue-800 transition-colors"
                title="Ajouter le tag"
              >
                <Plus size={14} />
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Message d'erreur */}
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      
      {/* Aide */}
      <p className="text-xs text-gray-500">
        Appuyez sur Entrée pour ajouter un tag. {value.length}/{maxTags} tags utilisés.
      </p>
    </div>
  );
};