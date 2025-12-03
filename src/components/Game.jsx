import React, { useState, useEffect } from 'react';
import Scene from './Scene';
import { gameEngine } from '../utils/gameEngine';
import { gameData } from '../data/gameData';
import { saveGame, getSaveSlots } from '../utils/storage';

const Game = ({ onGameEnd, onBackToMenu }) => {
  const [currentScene, setCurrentScene] = useState(null);
  const [isEnding, setIsEnding] = useState(false);
  const [endingData, setEndingData] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [totalPoints, setTotalPoints] = useState(0);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [saveSlots, setSaveSlots] = useState(getSaveSlots());
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    // 게임 초기화
    gameEngine.reset();
    setTotalPoints(gameEngine.totalPoints);
    updateScene();
  }, []);

  const updateScene = () => {
    const scene = gameEngine.getCurrentScene();
    setCurrentScene(scene);
    setIsEnding(gameEngine.isEnding());

    if (gameEngine.isEnding()) {
      const ending = gameEngine.getEndingData();
      setEndingData(ending);
    }
  };

  const handleChoiceClick = (choiceId) => {
    if (isTransitioning) return;

    setIsTransitioning(true);

    // 선택 처리
    gameEngine.makeChoice(choiceId);

    // 포인트 상태 업데이트
    setTotalPoints(gameEngine.totalPoints);

    // 다음 장면 로드
    setTimeout(() => {
      updateScene();
      setTotalPoints(gameEngine.totalPoints);
      setIsTransitioning(false);
    }, 500);
  };

  const handleEndingChoice = () => {
    // 게임 완료 시 플레이 횟수 증가
    gameEngine.completeGame();

    const gameState = gameEngine.getState();
    const statistics = gameEngine.getStatistics();

    if (onGameEnd) {
      onGameEnd(gameState, statistics);
    }
  };

  const handleSaveGame = (slotId) => {
    const gameState = gameEngine.getState();
    const success = saveGame(slotId, gameState);

    if (success) {
      setSaveMessage(`슬롯 ${slotId}에 저장되었습니다!`);
      setSaveSlots(getSaveSlots());
      setTimeout(() => {
        setShowSaveModal(false);
        setSaveMessage('');
      }, 1500);
    } else {
      setSaveMessage('저장 실패!');
    }
  };

  if (isEnding && endingData) {
    return (
      <div className="ending-screen fade-in">
        <div className="ending-container">
          <h2 className="ending-title">🎬 {endingData.title}</h2>
          <p className="ending-description">{endingData.description}</p>
          <div className="ending-points-detail">
            <p className="ending-points">
              이번 선택지 포인트: <span className="points-value">{endingData.points}</span>
            </p>
            <p className="ending-points">
              총 획득 포인트: <span className="points-value">{totalPoints}</span>
            </p>
          </div>

          <div className="ending-actions">
            <button
              className="menu-button primary"
              onClick={handleEndingChoice}
            >
              메뉴로 돌아가기
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 저장 모달 렌더링
  const SaveModal = () => (
    <div className="modal-overlay" onClick={() => setShowSaveModal(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>게임 저장</h2>
          <button className="close-button" onClick={() => setShowSaveModal(false)}>✕</button>
        </div>

        <div className="modal-body">
          <p className="save-instruction">저장할 슬롯을 선택하세요:</p>
          <div className="save-slots">
            {saveSlots.map(slot => (
              <button
                key={slot.slotId}
                className="save-slot-button"
                onClick={() => handleSaveGame(slot.slotId)}
              >
                <span className="slot-number">슬롯 {slot.slotId}</span>
                {slot.hasData && (
                  <span className="slot-info">
                    (이전 저장: {new Date(slot.data.savedAt).toLocaleString('ko-KR')})
                  </span>
                )}
              </button>
            ))}
          </div>
          {saveMessage && (
            <p className="save-message">{saveMessage}</p>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="game-container">
      <div className="game-header">
        <div className="header-left">
          <button className="back-button" onClick={onBackToMenu}>
            ← 메뉴
          </button>
        </div>
        <div className="game-stats">
          <span className="points">포인트: {totalPoints}</span>
        </div>
        <div className="header-right">
          <button className="save-button" onClick={() => setShowSaveModal(true)}>
            💾 저장
          </button>
        </div>
      </div>

      {currentScene && (
        <div
          className={`scene-wrapper ${isTransitioning ? 'fade-out' : 'fade-in'}`}
          onClick={(e) => {
            // 선택지 버튼 클릭 이벤트 처리
            if (e.target.classList.contains('choice-button')) {
              const choiceId = e.target.dataset.choiceId;
              if (choiceId) {
                handleChoiceClick(choiceId);
              }
            }
          }}
        >
          <Scene scene={currentScene} />
        </div>
      )}

      {showSaveModal && <SaveModal />}
    </div>
  );
};

export default Game;
