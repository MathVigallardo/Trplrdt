import React, { useState, useEffect } from 'react';
import { AppState } from './types';
import { MatrixTable } from './components/MatrixTable';
import { Notification } from './components/Notification';
import { initialState, saveToLocalStorage, loadFromLocalStorage } from './data/initialData';

function App() {
  const [state, setState] = useState<AppState>(initialState);
  const [notification, setNotification] = useState<{
    type: 'success' | 'error' | 'info' | 'warning';
    message: string;
    isVisible: boolean;
  }>({
    type: 'info',
    message: '',
    isVisible: false
  });

  // Charger les données depuis localStorage au démarrage
  useEffect(() => {
    const savedState = loadFromLocalStorage();
    if (savedState) {
      setState(savedState);
      showNotification('success', 'Données chargées avec succès');
    }
  }, []);

  // Sauvegarder automatiquement à chaque changement d'état
  useEffect(() => {
    saveToLocalStorage(state);
  }, [state]);

  const handleUpdateState = (newState: AppState) => {
    setState(newState);
  };

  const showNotification = (type: 'success' | 'error' | 'info' | 'warning', message: string) => {
    setNotification({
      type,
      message,
      isVisible: true
    });
  };

  const hideNotification = () => {
    setNotification(prev => ({
      ...prev,
      isVisible: false
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <MatrixTable 
        state={state} 
        onUpdateState={handleUpdateState}
      />
      
      <Notification
        type={notification.type}
        message={notification.message}
        isVisible={notification.isVisible}
        onClose={hideNotification}
      />
    </div>
  );
}

export default App;
