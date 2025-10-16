
import React, { useState } from 'react';
import HomePage from './components/HomePage';
import VerificationPage from './components/VerificationPage';

type ActiveTab = 'home' | 'verify';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage setActiveTab={setActiveTab} />;
      case 'verify':
        return <VerificationPage setActiveTab={setActiveTab} />;
      default:
        return <HomePage setActiveTab={setActiveTab} />;
    }
  };

  return <>{renderContent()}</>;
};

export default App;
