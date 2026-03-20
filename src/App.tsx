/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { SplashScreen } from './screens/SplashScreen';
import { HomeScreen } from './screens/HomeScreen';
import { CitiesScreen } from './screens/CitiesScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { BottomNav } from './components/BottomNav';
import { mockWeatherData } from './mockData';

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentCity, setCurrentCity] = useState('San Francisco');
  const navigate = useNavigate();

  const handleCitySelect = (city: string) => {
    setCurrentCity(city);
    navigate('/');
  };

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="relative min-h-screen">
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomeScreen weather={mockWeatherData[currentCity]} />} />
          <Route path="/cities" element={<CitiesScreen onSelect={handleCitySelect} />} />
          <Route path="/settings" element={<SettingsScreen />} />
        </Routes>
      </AnimatePresence>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
