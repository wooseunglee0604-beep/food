import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { HabitsView } from './components/HabitsView';
import { MoodView } from './components/MoodView';
import { ResultsView } from './components/ResultsView';
import { SettingsModal } from './components/SettingsModal';
import { StoresView } from './components/StoresView';
import {
  DEFAULT_PREFERENCES,
  DISH_CATALOG,
  INITIAL_HABIT_LOGS,
  getRecommendedDishes,
} from './data/moodMealData';
import type {
  BudgetId,
  DishItem,
  ExcludeReason,
  HabitEntry,
  MethodId,
  MoodId,
  StoreItem,
  UserPreferences,
  ViewId,
} from './types/moodMeal';

const STORAGE_KEYS = {
  logs: 'moodmeal_habit_logs_v1',
  prefs: 'moodmeal_preferences_v2',
  dark: 'moodmeal_dark_mode_v1',
};

function getKoreanTimeContext() {
  const now = new Date();
  const hour = now.getHours();
  const minute = String(now.getMinutes()).padStart(2, '0');
  const hh = String(hour).padStart(2, '0');

  let period = '저녁';
  if (hour >= 5 && hour < 11) period = '아침';
  else if (hour >= 11 && hour < 17) period = '점심';
  else if (hour >= 17 && hour < 22) period = '저녁';
  else period = '밤';

  const month = now.getMonth() + 1;
  const day = now.getDate();

  return {
    timeLabel: `${period} ${hh}:${minute}`,
    dateLabel: `${month}월 ${day}일`,
  };
}

export default function App() {
  const [currentView, setCurrentView] = useState<ViewId>('view-mood');
  const [selectedMood, setSelectedMood] = useState<MoodId>('지침·피곤함');
  const [selectedMethod, setSelectedMethod] = useState<MethodId>('10분 자취요리');
  const [selectedBudget, setSelectedBudget] = useState<BudgetId>('1만원 이하');
  const [activeExclusions, setActiveExclusions] = useState<ExcludeReason[]>([]);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [selectedDish, setSelectedDish] = useState<DishItem>(DISH_CATALOG[0]);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.dark) === 'true';
    } catch {
      return false;
    }
  });

  const [preferences, setPreferences] = useState<UserPreferences>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.prefs);
      if (saved) {
        return {
          ...DEFAULT_PREFERENCES,
          ...(JSON.parse(saved) as Partial<UserPreferences>),
        };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PREFERENCES;
  });

  const [habitLogs, setHabitLogs] = useState<HabitEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.logs);
      if (saved) return JSON.parse(saved) as HabitEntry[];
    } catch {
      // ignore storage errors
    }
    return INITIAL_HABIT_LOGS;
  });

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastShowHabitAction, setToastShowHabitAction] = useState(true);
  const toastTimerRef = useRef<number | null>(null);

  const { timeLabel, dateLabel } = useMemo(() => getKoreanTimeContext(), []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify(preferences));
    } catch {
      // ignore storage errors
    }
  }, [preferences]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.logs, JSON.stringify(habitLogs));
    } catch {
      // ignore storage errors
    }
  }, [habitLogs]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_KEYS.dark, String(isDark));
    } catch {
      // ignore storage errors
    }
  }, [isDark]);

  const showToast = useCallback((message: string, showHabitAction = true) => {
    setToastMessage(message);
    setToastShowHabitAction(showHabitAction);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  const switchView = useCallback((nextView: ViewId) => {
    setCurrentView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const recommendedDishes = useMemo(
    () =>
      getRecommendedDishes(
        selectedMood,
        selectedMethod,
        selectedBudget,
        activeExclusions,
        preferences,
        rotationOffset
      ),
    [
      selectedMood,
      selectedMethod,
      selectedBudget,
      activeExclusions,
      preferences,
      rotationOffset,
    ]
  );

  const logMealToHabits = useCallback(
    (dish: DishItem, customNote?: string) => {
      setHabitLogs((prev) => {
        const filtered = prev.filter((item) => !item.isToday);
        const newEntry: HabitEntry = {
          id: `today-${Date.now()}`,
          dishId: dish.id,
          dishName: dish.name,
          dishImg: dish.img,
          mood: selectedMood,
          method: selectedMethod,
          dateLabel: `${dateLabel} (오늘) · 방금`,
          note: customNote ?? `${selectedMethod} · 자동 메모 완료`,
          isToday: true,
          flavorProfile: dish.flavorProfile,
        };
        return [newEntry, ...filtered];
      });
    },
    [dateLabel, selectedMethod, selectedMood]
  );

  const handleRecommend = () => {
    setRotationOffset(0);
    const freshDishes = getRecommendedDishes(
      selectedMood,
      selectedMethod,
      selectedBudget,
      activeExclusions,
      preferences,
      0
    );
    if (freshDishes[0]) {
      setSelectedDish(freshDishes[0]);
      logMealToHabits(freshDishes[0]);
    }
    switchView('view-results');
  };

  const handleRefreshRecommendations = () => {
    if (activeExclusions.includes('배달로 바꿀래요') && selectedMethod !== '배달·포장') {
      setSelectedMethod('배달·포장');
    }
    setRotationOffset((prev) => prev + 1);
    showToast('제외 조건을 반영해 새로운 메뉴를 추천했어요');
  };

  const handleToggleExclusion = (reason: ExcludeReason) => {
    setActiveExclusions((prev) =>
      prev.includes(reason) ? prev.filter((r) => r !== reason) : [...prev, reason]
    );
  };

  const handleSelectDish = (dish: DishItem) => {
    setSelectedDish(dish);
    logMealToHabits(dish);
    switchView('view-stores');
  };

  const handleCompleteStoreAction = (
    store: StoreItem,
    actionType: '길찾기' | '배달 연결'
  ) => {
    logMealToHabits(selectedDish, `${store.name} · ${actionType} 완료`);
    showToast(`${store.name} ${actionType} 완료 · 오늘 식습관 노트에 저장됨`);
  };

  const handleCompleteRecipe = (dish: DishItem) => {
    logMealToHabits(dish, `10분 자취요리 · 레시피 따라 요리 완료`);
    showToast(`${dish.name} 요리 완료 · 오늘 식습관 노트에 저장됨`);
  };

  const handleRemoveLog = (id: string) => {
    setHabitLogs((prev) => prev.filter((entry) => entry.id !== id));
    showToast('식사 메모를 삭제했어요', false);
  };

  const handleSaveSettings = (nextPrefs: UserPreferences) => {
    setPreferences(nextPrefs);
  };

  const handleResetSettings = () => {
    setPreferences(DEFAULT_PREFERENCES);
  };

  const handleCloseSettings = () => {
    setIsSettingsOpen(false);
    const parts = [
      ...(preferences.neighborhood ? [preferences.neighborhood] : []),
      ...preferences.appliances,
      ...preferences.restrictions,
    ];
    const summary =
      parts.length > 0
        ? `${parts.join(' · ')} 설정이 적용 중이에요`
        : '선택된 조건 없이 기본 추천으로 적용 중이에요';
    showToast(summary, false);
  };

  const showBottomNav = currentView === 'view-mood' || currentView === 'view-habits';

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-light-surface md:border-x md:border-light-outline-variant/60 md:shadow-sm flex flex-col justify-between">
      <div className="flex-1">
        {currentView === 'view-mood' && (
          <MoodView
            selectedMood={selectedMood}
            selectedMethod={selectedMethod}
            selectedBudget={selectedBudget}
            preferences={preferences}
            currentTimeLabel={timeLabel}
            onSelectMood={(mood) => {
              setSelectedMood(mood);
              setRotationOffset(0);
            }}
            onSelectMethod={(method) => {
              setSelectedMethod(method);
              setRotationOffset(0);
            }}
            onSelectBudget={(budget) => {
              setSelectedBudget(budget);
              setRotationOffset(0);
            }}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onRecommend={handleRecommend}
          />
        )}

        {currentView === 'view-results' && (
          <ResultsView
            selectedMood={selectedMood}
            selectedMethod={selectedMethod}
            selectedBudget={selectedBudget}
            dishes={recommendedDishes}
            activeExclusions={activeExclusions}
            onBack={() => switchView('view-mood')}
            onRefresh={handleRefreshRecommendations}
            onToggleExclusion={handleToggleExclusion}
            onSelectDish={handleSelectDish}
          />
        )}

        {currentView === 'view-stores' && (
          <StoresView
            selectedDish={selectedDish}
            selectedMethod={selectedMethod}
            neighborhood={preferences.neighborhood}
            customNeighborhoods={preferences.customNeighborhoods}
            onChangeNeighborhood={(hood) =>
              setPreferences((prev) => ({ ...prev, neighborhood: hood }))
            }
            onBack={() => switchView('view-results')}
            onCompleteStoreAction={handleCompleteStoreAction}
            onCompleteRecipe={handleCompleteRecipe}
          />
        )}

        {currentView === 'view-habits' && (
          <HabitsView
            logs={habitLogs}
            todayDateLabel={dateLabel}
            onRemoveLog={handleRemoveLog}
            onGoHome={() => switchView('view-mood')}
          />
        )}
      </div>

      {/* Interactive Toast Banner */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="mx-page-margin mt-gutter-md rounded-lg bg-light-inverse-surface text-light-inverse-on-surface px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm shadow-md"
        >
          <span className="font-label text-label-md">{toastMessage}</span>
          {toastShowHabitAction && currentView !== 'view-habits' && (
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                switchView('view-habits');
              }}
              className="font-label text-label-md text-light-inverse-primary shrink-0 whitespace-nowrap hover:underline"
            >
              기록 보기
            </button>
          )}
        </div>
      )}

      {/* Shared Bottom Navigation Bar (Visible on Home & Habits views) */}
      {showBottomNav && (
        <nav
          aria-label="하단 내비게이션"
          className="sticky bottom-0 z-30 mt-gutter-lg w-full bg-light-surface-container-lowest/95 backdrop-blur-sm border-t border-light-outline-variant px-gutter-sm pt-gutter-sm pb-gutter-md grid grid-cols-2 items-center"
        >
          <button
            type="button"
            onClick={() => switchView('view-mood')}
            className={`flex flex-col items-center gap-gutter-xs min-h-[44px] justify-center transition-colors ${
              currentView === 'view-mood'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span
              className={`material-symbols-outlined text-title-lg ${
                currentView === 'view-mood' ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              home
            </span>
            <span className="font-label text-label-sm">홈</span>
          </button>

          <button
            type="button"
            onClick={() => switchView('view-habits')}
            className={`flex flex-col items-center gap-gutter-xs min-h-[44px] justify-center transition-colors ${
              currentView === 'view-habits'
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            <span
              className={`material-symbols-outlined text-title-lg ${
                currentView === 'view-habits' ? 'material-symbols-filled' : ''
              }`}
              aria-hidden="true"
            >
              bookmark
            </span>
            <span className="font-label text-label-sm">식습관 노트</span>
          </button>
        </nav>
      )}

      <SettingsModal
        isOpen={isSettingsOpen}
        isDark={isDark}
        preferences={preferences}
        onToggleDark={() => setIsDark((prev) => !prev)}
        onClose={handleCloseSettings}
        onSave={handleSaveSettings}
        onReset={handleResetSettings}
      />
    </div>
  );
}
