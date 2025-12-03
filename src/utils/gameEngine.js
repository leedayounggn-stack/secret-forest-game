import { gameData } from '../data/gameData';

// 게임 상태를 관리하는 엔진
export class GameEngine {
  constructor() {
    this.currentSceneId = 'scene1';
    this.totalPoints = 0;
    this.completedEndings = new Set();
    this.playCount = 0;
    this.choices = [];
  }

  // 현재 장면 데이터 가져오기
  getCurrentScene() {
    return gameData.scenes[this.currentSceneId];
  }

  // 선택 처리 및 다음 장면으로 이동
  makeChoice(choiceId) {
    const currentScene = this.getCurrentScene();
    if (!currentScene) return null;

    const choice = currentScene.choices.find(c => c.id === choiceId);
    if (!choice) return null;

    // 포인트 추가 (포인트가 정의되어 있으면 추가)
    if (choice.points !== undefined && choice.points !== null) {
      this.totalPoints += choice.points;
    }

    // 다음 장면으로 이동
    this.currentSceneId = choice.nextScene;
    this.choices.push({
      sceneId: currentScene.id,
      choiceId: choiceId,
      choiceText: choice.text,
      pointsGained: choice.points || 0,
      timestamp: new Date().toISOString()
    });

    // 엔딩에 도달했는지 확인
    if (this.isEnding()) {
      this.recordEnding();
      // 엔딩 포인트 추가
      const ending = this.getEndingData();
      if (ending && ending.points !== undefined && ending.points !== null) {
        this.totalPoints += ending.points;
      }
    }

    return choice.nextScene;
  }

  // 엔딩에 도달했는지 확인
  isEnding() {
    return this.currentSceneId.startsWith('ending');
  }

  // 엔딩 데이터 가져오기
  getEndingData() {
    if (!this.isEnding()) return null;
    return gameData.endings[this.currentSceneId];
  }

  // 엔딩 기록
  recordEnding() {
    const ending = this.getEndingData();
    if (ending) {
      this.completedEndings.add(ending.id);
    }
  }

  // 게임 리셋 (새 게임 시작)
  reset() {
    this.currentSceneId = 'scene1';
    this.totalPoints = 0;
    this.choices = [];
  }

  // 게임 완료 (플레이 횟수 증가)
  completeGame() {
    this.playCount++;
  }

  // 게임 상태 저장용 객체 반환
  getState() {
    return {
      currentSceneId: this.currentSceneId,
      totalPoints: this.totalPoints,
      completedEndings: Array.from(this.completedEndings),
      playCount: this.playCount,
      choices: this.choices
    };
  }

  // 게임 상태 복원
  setState(state) {
    this.currentSceneId = state.currentSceneId;
    this.totalPoints = state.totalPoints;
    this.completedEndings = new Set(state.completedEndings);
    this.playCount = state.playCount;
    this.choices = state.choices;
  }

  // 게임 통계 정보 반환
  getStatistics() {
    return {
      playCount: this.playCount,
      completedEndings: Array.from(this.completedEndings),
      totalEndings: Object.keys(gameData.endings).length,
      completionPercentage: Math.round(
        (this.completedEndings.size / Object.keys(gameData.endings).length) * 100
      )
    };
  }
}

// 싱글톤 인스턴스
export const gameEngine = new GameEngine();
