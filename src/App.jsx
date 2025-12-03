import React, { useState, useEffect } from 'react';
import GameMenu from './components/GameMenu';
import Game from './components/Game';
import Statistics from './components/Statistics';
import { gameEngine } from './utils/gameEngine';
import { saveGame, getStatistics, saveStatistics, getSave } from './utils/storage';
import './index.css';

// 게임 통계 초기값
const initializeStatistics = () => {
  return {
    playCount: 0,
    completedEndings: [],
    totalEndings: 8,
    completionPercentage: 0
  };
};

function App() {
  const [currentScreen, setCurrentScreen] = useState('menu'); // menu, game, statistics
  const [statistics, setStatistics] = useState(() => {
    const stats = getStatistics();
    return stats || initializeStatistics();
  });
  const [currentSaveSlot, setCurrentSaveSlot] = useState(null);

  const handleNewGame = () => {
    gameEngine.reset();
    setCurrentSaveSlot(null);
    setCurrentScreen('game');
  };

  const handleLoadGame = (slotId) => {
    const savedData = getSave(slotId);
    if (savedData) {
      gameEngine.setState(savedData);
      setCurrentSaveSlot(slotId);
      setCurrentScreen('game');
    }
  };

  const handleGameEnd = (gameState, gameStatistics) => {
    // 게임 상태 저장
    if (currentSaveSlot) {
      saveGame(currentSaveSlot, gameState);
    }

    // 통계 저장
    saveStatistics(gameStatistics);
    setStatistics(gameStatistics);

    // 메뉴로 돌아가기
    setCurrentScreen('menu');
    setCurrentSaveSlot(null);
  };

  const handleBackToMenu = () => {
    if (window.confirm('게임을 종료하시겠습니까? 진행 중인 게임은 저장되지 않습니다.')) {
      setCurrentScreen('menu');
      setCurrentSaveSlot(null);
    }
  };

  const handleShowStatistics = () => {
    setCurrentScreen('statistics');
  };

  const handleCloseStatistics = () => {
    setCurrentScreen('menu');
  };

  return (
    <div className="app">
      {currentScreen === 'menu' && (
        <GameMenu
          onNewGame={handleNewGame}
          onLoadGame={handleLoadGame}
          onStatistics={handleShowStatistics}
        />
      )}

      {currentScreen === 'game' && (
        <Game
          onGameEnd={handleGameEnd}
          onBackToMenu={handleBackToMenu}
        />
      )}

      {currentScreen === 'statistics' && (
        <Statistics
          statistics={statistics}
          onClose={handleCloseStatistics}
        />
      )}
    </div>
  );
}

export default App;
