import { useState } from 'react';
import { EXCLUDE_REASONS, MOOD_OPTIONS } from '../data/moodMealData';
import type { BudgetId, DishItem, ExcludeReason, MethodId, MoodId } from '../types/moodMeal';
import { DishImage } from './DishImage';

interface ResultsViewProps {
  selectedMood: MoodId;
  selectedMethod: MethodId;
  selectedBudget: BudgetId;
  dishes: DishItem[];
  activeExclusions: ExcludeReason[];
  onBack: () => void;
  onRefresh: () => void;
  onToggleExclusion: (reason: ExcludeReason) => void;
  onSelectDish: (dish: DishItem) => void;
}

export function ResultsView({
  selectedMood,
  selectedMethod,
  selectedBudget,
  dishes,
  activeExclusions,
  onBack,
  onRefresh,
  onToggleExclusion,
  onSelectDish,
}: ResultsViewProps) {
  const [expandedTipId, setExpandedTipId] = useState<string | null>(null);
  const moodOption = MOOD_OPTIONS.find((m) => m.id === selectedMood) ?? MOOD_OPTIONS[0];
  const topDish = dishes[0];
  const secondaryDishes = dishes.slice(1, 3);

  return (
    <div className="flex flex-col gap-gutter-md pb-gutter-lg">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label="기분 선택으로 돌아가기"
            onClick={onBack}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <span className="font-title text-title-md text-light-on-surface">맞춤 추천 결과</span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-md min-h-[40px] py-gutter-xs hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
        >
          <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
            refresh
          </span>
          <span className="font-label text-label-md">다시 추천</span>
        </button>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex flex-wrap items-center gap-gutter-xs">
            <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container px-gutter-sm py-gutter-xs">
              <span
                className="material-symbols-outlined material-symbols-filled text-label-md"
                aria-hidden="true"
              >
                {moodOption.icon}
              </span>
              <span className="font-label text-label-sm">{selectedMood}</span>
            </span>
            <span className="inline-flex items-center rounded-full bg-light-surface-container text-light-on-surface-variant px-gutter-sm py-gutter-xs">
              <span className="font-label text-label-sm tabular-nums">
                {selectedMethod} · {selectedBudget}
              </span>
            </span>
          </div>

          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance break-keep">
            {moodOption.headline}
          </h1>
        </section>

        {/* 3 Recommended Menu Cards */}
        <section className="flex flex-col gap-gutter-md">
          {topDish && (
            <article className="rounded-lg bg-light-surface-container-lowest text-light-on-surface border-2 border-light-primary p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
              <div className="relative">
                <DishImage
                  src={topDish.img}
                  alt={topDish.name}
                  className="w-full h-40 object-cover rounded-md"
                />
                <span className="absolute top-gutter-sm left-gutter-sm inline-flex items-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-sm py-gutter-xs shadow-sm">
                  <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                    auto_awesome
                  </span>
                  <span className="font-label text-label-sm">기분 딱 맞는 1순위</span>
                </span>
              </div>

              <header className="flex items-center justify-between gap-gutter-sm">
                <h2 className="font-title text-title-lg text-light-on-surface">{topDish.name}</h2>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                  {topDish.price}
                </span>
              </header>

              <div className="flex items-center justify-between text-label-sm text-light-on-surface-variant">
                <span className="font-label text-label-md text-light-tertiary tabular-nums">
                  {topDish.prepSummary}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setExpandedTipId(expandedTipId === topDish.id ? null : topDish.id)
                  }
                  className="font-label text-label-md text-light-primary hover:underline py-1 whitespace-nowrap"
                >
                  {expandedTipId === topDish.id ? '꿀팁 접기' : '간편 팁 보기'}
                </button>
              </div>

              {expandedTipId === topDish.id && (
                <p className="rounded-md bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant text-pretty">
                  {topDish.tip}
                </p>
              )}

              <footer className="pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => onSelectDish(topDish)}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg min-h-[44px] py-gutter-sm shadow-sm hover:bg-light-primary-container transition-colors active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
                >
                  <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                    {selectedMethod === '10분 자취요리' ? 'menu_book' : 'near_me'}
                  </span>
                  <span className="font-label text-label-lg">
                    {selectedMethod === '10분 자취요리'
                      ? '이 메뉴로 요리하기 (레시피 보기)'
                      : '이 메뉴로 먹기 (주변 가게 찾기)'}
                  </span>
                </button>
              </footer>
            </article>
          )}

          {secondaryDishes.map((dish) => (
            <article
              key={dish.id}
              className="rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-md shadow-sm flex flex-col gap-gutter-sm"
            >
              <div className="grid grid-cols-3 gap-gutter-md items-center">
                <DishImage
                  src={dish.img}
                  alt={dish.name}
                  className="col-span-1 w-full h-24 object-cover rounded-md"
                />
                <div className="col-span-2 flex flex-col gap-gutter-xs">
                  <div className="flex items-start justify-between gap-gutter-xs">
                    <h2 className="font-title text-title-md text-light-on-surface">{dish.name}</h2>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums shrink-0">
                      {dish.price}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-gutter-xs gap-gutter-xs">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTipId(expandedTipId === dish.id ? null : dish.id)
                      }
                      className="font-label text-label-md text-light-tertiary tabular-nums hover:underline text-left truncate"
                    >
                      {dish.prepSummary}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectDish(dish)}
                      className="rounded-full bg-light-surface-container text-light-primary px-gutter-md min-h-[36px] py-gutter-xs hover:bg-light-surface-variant transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
                    >
                      <span className="font-label text-label-md">선택하기</span>
                    </button>
                  </div>
                </div>
              </div>
              {expandedTipId === dish.id && (
                <p className="rounded-md bg-light-surface-container-low px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant text-pretty">
                  {dish.tip}
                </p>
              )}
            </article>
          ))}
        </section>

        {/* Re-recommend Box */}
        <section className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
          <div>
            <h3 className="font-title text-title-md text-light-on-surface">
              마음에 드는 메뉴가 없나요?
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              제외할 이유를 고르면 바로 새로 골라드릴게요.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-xs" role="group" aria-label="제외 이유">
            {EXCLUDE_REASONS.map((reason) => {
              const isPressed = activeExclusions.includes(reason);
              return (
                <button
                  key={reason}
                  type="button"
                  aria-pressed={isPressed}
                  onClick={() => onToggleExclusion(reason)}
                  className={`rounded-full border px-gutter-md min-h-[36px] py-gutter-xs font-label text-label-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isPressed
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container'
                  }`}
                >
                  {reason}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={onRefresh}
            className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-primary border border-light-primary px-gutter-md min-h-[44px] py-gutter-sm hover:bg-light-surface-container transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              refresh
            </span>
            <span className="font-label text-label-lg">새로운 3종 다시 추천받기</span>
          </button>
        </section>
      </main>
    </div>
  );
}
