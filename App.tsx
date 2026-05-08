import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import LevelSelectScreen from './components/LevelSelectScreen';
import BattleScreen from './components/BattleScreen';
import VictoryScreen from './components/VictoryScreen';
import DefeatScreen from './components/DefeatScreen';

export type ScreenType = 'home' | 'level-select' | 'battle' | 'victory' | 'defeat';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('home');

  return (
    <div className="w-full h-screen overflow-hidden bg-black flex justify-center font-sans">
      <div className="w-full max-w-md h-full relative bg-white overflow-hidden shadow-2xl">
        {currentScreen === 'home' && <HomeScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'level-select' && <LevelSelectScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'battle' && <BattleScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'victory' && <VictoryScreen onNavigate={setCurrentScreen} />}
        {currentScreen === 'defeat' && <DefeatScreen onNavigate={setCurrentScreen} />}
      </div>
    </div>
  );
}