import {
  BUDGET_OPTIONS,
  METHOD_OPTIONS,
  MOOD_OPTIONS,
} from '../data/moodMealData';
import type { BudgetId, MethodId, MoodId, UserPreferences } from '../types/moodMeal';

interface MoodViewProps {
  selectedMood: MoodId;
  selectedMethod: MethodId;
  selectedBudget: BudgetId;
  preferences: UserPreferences;
  currentTimeLabel: string;
  onSelectMood: (mood: MoodId) => void;
  onSelectMethod: (method: MethodId) => void;
  onSelectBudget: (budget: BudgetId) => void;
  onOpenSettings: () => void;
  onRecommend: () => void;
}

export function MoodView({
  selectedMood,
  selectedMethod,
  selectedBudget,
  preferences,
  currentTimeLabel,
  onSelectMood,
  onSelectMethod,
  onSelectBudget,
  onOpenSettings,
  onRecommend,
}: MoodViewProps) {
  const activeRestrictionsCount = preferences.restrictions.length;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              restaurant
            </span>
          </span>
          <div>
            <span className="font-headline text-title-lg text-light-on-surface block leading-none">
              MoodMeal
            </span>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              {currentTimeLabel} · 자취방
            </span>
          </div>
        </div>

        <button
          type="button"
          aria-label="자취 환경 및 알레르기 설정"
          onClick={onOpenSettings}
          className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 hover:bg-light-surface-container focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            tune
          </span>
          {activeRestrictionsCount > 0 && (
            <span className="sr-only">적용된 설정 {activeRestrictionsCount}개</span>
          )}
        </button>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        <section>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance mb-gutter-xs">
            오늘 기분이 어때요?
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            지금 기분과 상황을 고르면 딱 맞는 메뉴 3가지를 골라드릴게요.
          </p>
        </section>

        {/* 2x2 Mood Grid */}
        <section aria-label="오늘의 기분 선택">
          <div className="grid grid-cols-2 gap-gutter-sm items-stretch">
            {MOOD_OPTIONS.map((mood) => {
              const isSelected = selectedMood === mood.id;
              return (
                <button
                  key={mood.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectMood(mood.id)}
                  className={`text-left h-full rounded-lg p-gutter-md transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-gutter-sm focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-surface-container-low text-light-on-surface border-2 border-light-primary shadow-sm'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-colors ${
                        isSelected
                          ? 'bg-light-primary text-light-on-primary'
                          : `bg-light-surface-container ${mood.iconTintClass}`
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-title-lg ${
                          isSelected ? 'material-symbols-filled' : ''
                        }`}
                        aria-hidden="true"
                      >
                        {mood.icon}
                      </span>
                    </span>
                    {isSelected && (
                      <span className="font-label text-label-sm text-light-primary whitespace-nowrap shrink-0">
                        선택됨
                      </span>
                    )}
                  </div>
                  <div>
                    <h2
                      className={`font-title text-title-md mb-gutter-xs ${
                        isSelected ? 'text-light-primary' : 'text-light-on-surface'
                      }`}
                    >
                      {mood.id}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {mood.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Method Filter */}
        <section className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            해결 방식
          </span>
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="해결 방식">
            {METHOD_OPTIONS.map((method) => {
              const isSelected = selectedMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectMethod(method.id)}
                  className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md min-h-[40px] py-gutter-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-label-lg ${
                      isSelected ? '' : method.iconTintClass
                    }`}
                    aria-hidden="true"
                  >
                    {method.icon}
                  </span>
                  <span className="font-label text-label-md">{method.id}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Budget Filter */}
        <section className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            예산대
          </span>
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="예산대">
            {BUDGET_OPTIONS.map((budget) => {
              const isSelected = selectedBudget === budget;
              return (
                <button
                  key={budget}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onSelectBudget(budget)}
                  className={`inline-flex items-center justify-center rounded-full border px-gutter-md min-h-[40px] py-gutter-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isSelected
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <span className="font-label text-label-md tabular-nums">{budget}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Primary CTA */}
        <section className="pt-gutter-xs">
          <button
            type="button"
            onClick={onRecommend}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-light-primary text-light-on-primary px-gutter-lg min-h-[48px] py-gutter-md shadow-md transition-all duration-150 hover:bg-light-primary-container active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              auto_awesome
            </span>
            <span className="font-label text-label-lg">{selectedMood} 맞춤 메뉴 추천받기</span>
          </button>
        </section>
      </main>
    </div>
  );
}
