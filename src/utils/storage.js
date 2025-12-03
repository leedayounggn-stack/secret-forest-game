// 로컬스토리지를 사용한 게임 저장/불러오기

const STORAGE_KEY = 'choiceGameSaves';
const STATS_KEY = 'choiceGameStats';
const MAX_SAVES = 5;

// 모든 저장 파일 가져오기
export const getAllSaves = () => {
  try {
    const saves = localStorage.getItem(STORAGE_KEY);
    return saves ? JSON.parse(saves) : {};
  } catch (error) {
    console.error('저장 파일 불러오기 실패:', error);
    return {};
  }
};

// 특정 슬롯 저장 파일 가져오기
export const getSave = (slotId) => {
  const saves = getAllSaves();
  return saves[slotId] || null;
};

// 게임 상태 저장
export const saveGame = (slotId, gameState) => {
  try {
    if (slotId < 1 || slotId > MAX_SAVES) {
      throw new Error('유효하지 않은 슬롯 번호입니다');
    }

    const saves = getAllSaves();
    saves[slotId] = {
      ...gameState,
      savedAt: new Date().toISOString()
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
    return true;
  } catch (error) {
    console.error('게임 저장 실패:', error);
    return false;
  }
};

// 저장 파일 삭제
export const deleteSave = (slotId) => {
  try {
    const saves = getAllSaves();
    delete saves[slotId];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(saves));
    return true;
  } catch (error) {
    console.error('저장 파일 삭제 실패:', error);
    return false;
  }
};

// 게임 통계 저장
export const saveStatistics = (statistics) => {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(statistics));
    return true;
  } catch (error) {
    console.error('통계 저장 실패:', error);
    return false;
  }
};

// 게임 통계 불러오기
export const getStatistics = () => {
  try {
    const stats = localStorage.getItem(STATS_KEY);
    return stats ? JSON.parse(stats) : null;
  } catch (error) {
    console.error('통계 불러오기 실패:', error);
    return null;
  }
};

// 모든 데이터 초기화 (개발용)
export const clearAllData = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STATS_KEY);
    return true;
  } catch (error) {
    console.error('데이터 초기화 실패:', error);
    return false;
  }
};

// 저장 가능한 슬롯 목록 반환
export const getSaveSlots = () => {
  const saves = getAllSaves();
  const slots = [];
  for (let i = 1; i <= MAX_SAVES; i++) {
    slots.push({
      slotId: i,
      hasData: !!saves[i],
      data: saves[i] || null
    });
  }
  return slots;
};

export const MAX_SAVE_SLOTS = MAX_SAVES;
