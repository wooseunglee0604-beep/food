import { useState } from 'react';
import {
  NEIGHBORHOODS,
  getDishRecipe,
  getStoresForNeighborhood,
} from '../data/moodMealData';
import type { DishItem, MethodId, StoreItem } from '../types/moodMeal';
import { DishImage } from './DishImage';

interface StoresViewProps {
  selectedDish: DishItem;
  selectedMethod: MethodId;
  neighborhood: string;
  customNeighborhoods: string[];
  onChangeNeighborhood: (hood: string) => void;
  onBack: () => void;
  onCompleteStoreAction: (store: StoreItem, actionType: '길찾기' | '배달 연결') => void;
  onCompleteRecipe: (dish: DishItem) => void;
}

export function StoresView({
  selectedDish,
  selectedMethod,
  neighborhood,
  customNeighborhoods,
  onChangeNeighborhood,
  onBack,
  onCompleteStoreAction,
  onCompleteRecipe,
}: StoresViewProps) {
  const isSelfCookDefault = selectedMethod === '10분 자취요리';
  const [forceStoreMode, setForceStoreMode] = useState(false);
  const showRecipeMode = isSelfCookDefault && !forceStoreMode;

  const stores = getStoresForNeighborhood(neighborhood);
  const [selectedStoreId, setSelectedStoreId] = useState<string>(stores[0].id);
  const [showHoodMenu, setShowHoodMenu] = useState(false);
  const [isMapExpanded, setIsMapExpanded] = useState(false);
  const [mapZoom, setMapZoom] = useState(1);

  const [checkedIngredients, setCheckedIngredients] = useState<string[]>([]);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const activeStore = stores.find((s) => s.id === selectedStoreId) ?? stores[0];
  const allNeighborhoods = [...NEIGHBORHOODS, ...customNeighborhoods];
  const recipe = getDishRecipe(selectedDish);

  const toggleIngredient = (item: string) => {
    setCheckedIngredients((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) =>
      prev.includes(stepNum) ? prev.filter((s) => s !== stepNum) : [...prev, stepNum]
    );
  };

  if (showRecipeMode) {
    const prepTime = selectedDish.prepSummary.split(' · ')[0] || '10분';

    return (
      <div className="flex flex-col gap-gutter-md pb-gutter-lg">
        <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between">
          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              aria-label="추천 결과로 돌아가기"
              onClick={onBack}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <span className="font-title text-title-md text-light-on-surface">
              10분 자취 레시피
            </span>
          </div>

          <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-tertiary border border-light-outline-variant px-gutter-md min-h-[38px] py-gutter-xs whitespace-nowrap shrink-0">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              timer
            </span>
            <span className="font-label text-label-md tabular-nums">{prepTime}</span>
          </span>
        </header>

        <main className="px-page-margin flex flex-col gap-gutter-md">
          {/* Selected Dish Strip */}
          <section className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <DishImage
                src={selectedDish.img}
                alt={selectedDish.name}
                className="w-12 h-12 object-cover rounded-md shrink-0"
              />
              <div className="min-w-0">
                <span className="font-label text-label-sm text-light-primary block">
                  선택한 메뉴
                </span>
                <h1 className="font-title text-title-md text-light-on-surface truncate">
                  {selectedDish.name}
                </h1>
              </div>
            </div>
            <span className="inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
              {selectedDish.price}
            </span>
          </section>

          {/* Visual Recipe Photo Card (Replaces Map) */}
          <section
            aria-label={`${selectedDish.name} 레시피 사진`}
            className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden shadow-sm"
          >
            <div className="relative">
              <DishImage
                src={selectedDish.img}
                alt={`${selectedDish.name} 완성 예시 및 레시피`}
                className="w-full h-52 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center gap-gutter-xs">
                  <span className="inline-flex items-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-sm py-gutter-xs font-label text-label-sm">
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      menu_book
                    </span>
                    <span>완성 사진 · 자취 레시피</span>
                  </span>
                </div>
                <p className="font-title text-title-md text-white text-pretty">
                  {selectedDish.name} ({selectedDish.prepSummary})
                </p>
              </div>
            </div>

            {/* Ingredients Checklist inside Recipe Card */}
            <div className="p-gutter-md border-t border-light-outline-variant flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-on-surface">
                  준비 재료 (터치해서 체크)
                </span>
                <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                  {checkedIngredients.length}/{recipe.ingredients.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-gutter-xs">
                {recipe.ingredients.map((item) => {
                  const isChecked = checkedIngredients.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      aria-pressed={isChecked}
                      onClick={() => toggleIngredient(item)}
                      className={`inline-flex items-center gap-gutter-xs rounded-full border px-gutter-md min-h-[34px] py-gutter-xs font-label text-label-sm transition-colors ${
                        isChecked
                          ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary line-through'
                          : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container'
                      }`}
                    >
                      <span
                        className="material-symbols-outlined text-label-md"
                        aria-hidden="true"
                      >
                        {isChecked ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                      <span>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step-by-Step Visual Recipe Cards */}
          <section className="flex flex-col gap-gutter-sm" aria-label="단계별 조리 순서">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-light-on-surface">
                한눈에 보는 조리 순서
              </h2>
              <span className="font-mono text-label-sm text-light-tertiary tabular-nums">
                총 {recipe.steps.length}단계
              </span>
            </div>

            {recipe.steps.map((step) => {
              const isDone = completedSteps.includes(step.step);
              return (
                <button
                  key={step.step}
                  type="button"
                  onClick={() => toggleStep(step.step)}
                  className={`text-left w-full rounded-lg p-gutter-md shadow-sm flex items-start gap-gutter-md transition-all cursor-pointer ${
                    isDone
                      ? 'bg-light-surface-container-low border border-light-primary/60 opacity-85'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-lg flex flex-col items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-secondary-container text-light-on-secondary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {isDone ? 'check' : step.icon}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col gap-gutter-xs">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="font-title text-title-md text-light-on-surface">
                        {String(step.step).padStart(2, '0')}. {step.title}
                      </span>
                      <span className="font-mono text-label-sm text-light-tertiary tabular-nums shrink-0">
                        {step.duration}
                      </span>
                    </div>
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {step.detail}
                    </p>
                  </div>
                </button>
              );
            })}
          </section>

          {/* Actions */}
          <section className="flex flex-col gap-gutter-sm pt-gutter-xs">
            <button
              type="button"
              onClick={() => onCompleteRecipe(selectedDish)}
              className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-lg min-h-[46px] py-gutter-sm shadow-sm hover:bg-light-primary-container transition-colors active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                check_circle
              </span>
              <span className="font-label text-label-lg">
                요리 완료 · 식습관 노트에 저장
              </span>
            </button>

            <button
              type="button"
              onClick={() => setForceStoreMode(true)}
              className="w-full inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant px-gutter-md min-h-[42px] py-gutter-xs hover:bg-light-surface-container-low transition-colors whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
                storefront
              </span>
              <span className="font-label text-label-md">
                재료가 없다면? 주변 가게에서 사 먹기
              </span>
            </button>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-gutter-md pb-gutter-lg">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between">
        <div className="flex items-center gap-gutter-sm">
          <button
            type="button"
            aria-label={isSelfCookDefault ? '레시피로 돌아가기' : '추천 결과로 돌아가기'}
            onClick={() => {
              if (forceStoreMode) {
                setForceStoreMode(false);
              } else {
                onBack();
              }
            }}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <span className="font-title text-title-md text-light-on-surface">주변 가게 찾기</span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setShowHoodMenu((prev) => !prev)}
            aria-expanded={showHoodMenu}
            aria-label="동네 변경"
            className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant px-gutter-md min-h-[40px] py-gutter-xs hover:bg-light-surface-container-low transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="material-symbols-outlined text-label-lg text-light-primary" aria-hidden="true">
              my_location
            </span>
            <span className="font-label text-label-md">{neighborhood || '동네 선택'}</span>
            <span className="material-symbols-outlined text-label-md text-light-on-surface-variant" aria-hidden="true">
              expand_more
            </span>
          </button>

          {showHoodMenu && (
            <div
              role="menu"
              className="absolute right-0 mt-1 w-36 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-md py-1 z-20 max-h-60 overflow-y-auto"
            >
              {allNeighborhoods.map((hood) => (
                <button
                  key={hood}
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    onChangeNeighborhood(hood);
                    const nextStores = getStoresForNeighborhood(hood);
                    setSelectedStoreId(nextStores[0].id);
                    setShowHoodMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 font-label text-label-md transition-colors truncate ${
                    hood === neighborhood
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {hood}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-md">
        {/* Selected Dish Strip */}
        <section className="rounded-lg bg-light-surface-container-low border border-light-outline-variant p-gutter-sm flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <DishImage
              src={selectedDish.img}
              alt={selectedDish.name}
              className="w-12 h-12 object-cover rounded-md shrink-0"
            />
            <div className="min-w-0">
              <span className="font-label text-label-sm text-light-primary block">선택한 메뉴</span>
              <h1 className="font-title text-title-md text-light-on-surface truncate">
                {selectedDish.name}
              </h1>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-gutter-sm py-gutter-xs font-label text-label-sm text-light-on-surface-variant tabular-nums shrink-0">
            반경 600m
          </span>
        </section>

        {/* Vector Map Preview */}
        <section
          aria-label="주변 매장 지도"
          onClick={() => setIsMapExpanded(true)}
          className="relative rounded-lg bg-light-surface-container border border-light-outline-variant overflow-hidden h-44 cursor-pointer group"
        >
          <svg viewBox="0 0 350 176" className="w-full h-full" fill="none" aria-hidden="true">
            <rect width="350" height="176" fill="var(--color-light-surface-container)" />
            <path d="M0 54 H350 M0 124 H350 M88 0 V176 M228 0 V176" stroke="var(--color-light-surface-container-lowest)" strokeWidth="10" />
            <path d="M145 0 L185 176" stroke="var(--color-light-surface-container-lowest)" strokeWidth="6" />
            <circle
              cx="170"
              cy="92"
              r="56"
              fill="var(--color-light-primary)"
              fillOpacity="0.1"
              stroke="var(--color-light-primary)"
              strokeOpacity="0.35"
              strokeDasharray="4 4"
            />
            <circle cx="170" cy="92" r="7" fill="var(--color-light-primary)" stroke="var(--color-light-surface-container-lowest)" strokeWidth="2.5" />
          </svg>

          {stores.map((store) => {
            const isActive = store.id === activeStore.id;
            return (
              <button
                key={store.id}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedStoreId(store.id);
                }}
                style={store.pinPos}
                className={`absolute inline-flex items-center gap-gutter-xs rounded-full px-gutter-sm py-gutter-xs shadow-sm font-label text-label-sm transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary scale-105 z-10'
                    : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low'
                }`}
              >
                {store.pinLabel}
              </button>
            );
          })}

          <button
            type="button"
            aria-label="지도 크게 보기"
            onClick={(e) => {
              e.stopPropagation();
              setMapZoom(1);
              setIsMapExpanded(true);
            }}
            className="absolute bottom-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-full bg-light-surface-container-lowest/95 backdrop-blur-xs text-light-on-surface border border-light-outline-variant px-gutter-sm py-1.5 shadow-sm font-label text-label-sm hover:bg-light-surface-container transition-colors whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden="true">
              open_in_full
            </span>
            <span>크게 보기</span>
          </button>
        </section>

        {/* Store Cards */}
        <section className="flex flex-col gap-gutter-sm">
          {stores.map((store) => {
            const isSelected = store.id === activeStore.id;
            return (
              <article
                key={store.id}
                onClick={() => setSelectedStoreId(store.id)}
                className={`rounded-lg bg-light-surface-container-lowest text-light-on-surface p-gutter-md shadow-sm flex flex-col transition-all cursor-pointer ${
                  isSelected
                    ? 'border-2 border-light-primary gap-gutter-sm'
                    : 'border border-light-outline-variant gap-gutter-xs hover:bg-light-surface-container-low'
                }`}
              >
                <header className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <div className="flex items-center gap-gutter-xs mb-gutter-xs flex-wrap">
                      {store.badge && (
                        <span className="rounded-full bg-light-primary text-light-on-primary px-gutter-sm py-gutter-xs font-label text-label-sm">
                          {store.badge}
                        </span>
                      )}
                      <span className="font-mono text-label-md text-light-tertiary tabular-nums">
                        {store.distance} · {store.walkTime}
                      </span>
                    </div>
                    <h2 className="font-title text-title-lg text-light-on-surface">{store.name}</h2>
                  </div>
                  <div className="inline-flex items-center gap-gutter-xs text-light-primary shrink-0">
                    <span
                      className="material-symbols-outlined material-symbols-filled text-label-lg"
                      aria-hidden="true"
                    >
                      star
                    </span>
                    <span className="font-mono text-mono-md tabular-nums">{store.rating}</span>
                  </div>
                </header>

                <p className="font-body text-body-md text-light-on-surface-variant">
                  {store.description}
                </p>

                {isSelected && (
                  <>
                    <div className="text-label-sm text-light-on-surface-variant flex items-center gap-gutter-xs">
                      <span>{store.address}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{store.openHours}</span>
                    </div>
                    <footer className="grid grid-cols-2 gap-gutter-sm pt-gutter-xs">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCompleteStoreAction(store, '길찾기');
                        }}
                        className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-primary px-gutter-md min-h-[42px] py-gutter-sm hover:bg-light-surface-variant transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          directions_walk
                        </span>
                        <span className="font-label text-label-md">길찾기</span>
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onCompleteStoreAction(store, '배달 연결');
                        }}
                        className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-md min-h-[42px] py-gutter-sm shadow-sm hover:bg-light-primary-container transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          delivery_dining
                        </span>
                        <span className="font-label text-label-md">배달앱 열기</span>
                      </button>
                    </footer>
                  </>
                )}
              </article>
            );
          })}
        </section>
      </main>

      {/* Expanded Map Overlay */}
      {isMapExpanded && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="확대된 주변 매장 지도"
          className="fixed inset-0 z-50 w-full max-w-md mx-auto bg-light-surface md:border-x md:border-light-outline-variant flex flex-col shadow-2xl"
        >
          {/* Top Bar */}
          <header className="px-page-margin py-gutter-md bg-light-surface-container-lowest border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm shrink-0">
            <div className="flex items-center gap-gutter-sm min-w-0">
              <button
                type="button"
                aria-label="큰 지도 닫기"
                onClick={() => setIsMapExpanded(false)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
              <div className="min-w-0">
                <h2 className="font-title text-title-md text-light-on-surface truncate">
                  {neighborhood || '연남동'} 주변 지도
                </h2>
                <p className="font-label text-label-sm text-light-on-surface-variant truncate">
                  {selectedDish.name} · 반경 600m
                </p>
              </div>
            </div>

            <div className="inline-flex items-center rounded-full bg-light-surface-container-low border border-light-outline-variant p-0.5 shrink-0">
              <button
                type="button"
                aria-label="지도 축소"
                disabled={mapZoom <= 1}
                onClick={() => setMapZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  remove
                </span>
              </button>
              <span className="px-1.5 font-mono text-label-sm text-light-on-surface-variant tabular-nums">
                {Math.round(mapZoom * 100)}%
              </span>
              <button
                type="button"
                aria-label="지도 확대"
                disabled={mapZoom >= 1.75}
                onClick={() => setMapZoom((z) => Math.min(1.75, Number((z + 0.25).toFixed(2))))}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface hover:bg-light-surface-container disabled:opacity-40 transition-colors"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  add
                </span>
              </button>
            </div>
          </header>

          {/* Interactive Full Map Canvas */}
          <div className="relative flex-1 overflow-hidden bg-light-surface-container">
            <div
              className="relative w-full h-full transition-transform duration-200 ease-out origin-center"
              style={{ transform: `scale(${mapZoom})` }}
            >
              <svg
                viewBox="0 0 420 560"
                preserveAspectRatio="xMidYMid slice"
                className="w-full h-full"
                fill="none"
                aria-hidden="true"
              >
                <rect width="420" height="560" fill="var(--color-light-surface-container)" />
                {/* Park / Green Block */}
                <rect x="24" y="340" width="96" height="84" rx="12" className="fill-[#E3EDE5] dark:fill-[#1F3124]" />
                <text x="72" y="386" textAnchor="middle" fontSize="11" fontWeight="600" className="fill-[#4E6B55] dark:fill-[#8CC499]">
                  근린공원
                </text>

                {/* Secondary Alleys */}
                <path
                  d="M0 95 H420 M0 205 H420 M0 325 H420 M0 445 H420 M65 0 V560 M160 0 V560 M280 0 V560 M365 0 V560"
                  stroke="var(--color-light-surface-container-low)"
                  strokeWidth="6"
                />
                {/* Main Avenues */}
                <path
                  d="M0 150 H420 M0 390 H420 M112 0 V560 M240 0 V560"
                  stroke="var(--color-light-surface-container-lowest)"
                  strokeWidth="13"
                />
                <path d="M175 0 L228 560" stroke="var(--color-light-surface-container-lowest)" strokeWidth="9" />

                {/* 300m & 600m Radius Circles */}
                <circle
                  cx="210"
                  cy="275"
                  r="145"
                  fill="var(--color-light-primary)"
                  fillOpacity="0.08"
                  stroke="var(--color-light-primary)"
                  strokeOpacity="0.32"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                />
                <circle
                  cx="210"
                  cy="275"
                  r="78"
                  fill="var(--color-light-primary)"
                  fillOpacity="0.07"
                  stroke="var(--color-light-primary)"
                  strokeOpacity="0.24"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />

                {/* Walking Route to Selected Store */}
                <path
                  d={
                    activeStore.rank === 1
                      ? 'M210 275 L112 275 L112 150 L92 130'
                      : activeStore.rank === 2
                        ? 'M210 275 L240 275 L240 150 L320 150 L320 112'
                        : 'M210 275 L240 275 L240 390 L330 390'
                  }
                  stroke="var(--color-light-primary)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="7 6"
                />

                {/* User Location Marker */}
                <circle cx="210" cy="275" r="14" fill="var(--color-light-primary)" fillOpacity="0.2" />
                <circle cx="210" cy="275" r="8" fill="var(--color-light-primary)" stroke="var(--color-light-surface-container-lowest)" strokeWidth="3" />
              </svg>

              {/* Center User Label */}
              <div
                style={{ top: '52%', left: '50%', transform: 'translate(-50%, 0)' }}
                className="absolute pointer-events-none rounded-full bg-light-inverse-surface/90 text-light-inverse-on-surface px-2.5 py-0.5 font-label text-label-sm shadow-sm whitespace-nowrap"
              >
                내 위치
              </div>

              {/* Expanded Store Pins */}
              {stores.map((store) => {
                const isActive = store.id === activeStore.id;
                const expandedPos =
                  store.rank === 1
                    ? { top: '20%', left: '12%' }
                    : store.rank === 2
                      ? { top: '17%', right: '10%' }
                      : { bottom: '28%', right: '10%' };

                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setSelectedStoreId(store.id)}
                    style={expandedPos}
                    className={`absolute inline-flex items-center gap-gutter-xs rounded-full px-3 py-1.5 shadow-md font-label text-label-md transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-light-primary ${
                      isActive
                        ? 'bg-light-primary text-light-on-primary scale-110 z-20 ring-4 ring-light-primary/25'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low z-10'
                    }`}
                  >
                    <span>{store.pinLabel}</span>
                    <span className="font-mono text-label-sm opacity-85 tabular-nums">
                      {store.distance}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Reset Zoom Button */}
            {mapZoom !== 1 && (
              <button
                type="button"
                onClick={() => setMapZoom(1)}
                className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant px-3 py-1.5 shadow-sm font-label text-label-sm text-light-on-surface hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-label-md text-light-primary" aria-hidden="true">
                  my_location
                </span>
                <span>내 위치로</span>
              </button>
            )}
          </div>

          {/* Floating Bottom Active Store Card */}
          <div className="p-gutter-md bg-light-surface-container-lowest border-t border-light-outline-variant shadow-lg flex flex-col gap-gutter-sm shrink-0">
            <div className="flex items-center justify-between gap-gutter-xs">
              <div className="flex items-center gap-1.5 overflow-x-auto">
                {stores.map((store) => (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => setSelectedStoreId(store.id)}
                    className={`rounded-full px-2.5 py-1 font-label text-label-sm transition-colors whitespace-nowrap ${
                      store.id === activeStore.id
                        ? 'bg-light-secondary-container text-light-on-secondary-container border border-light-primary'
                        : 'bg-light-surface-container-low text-light-on-surface-variant border border-light-outline-variant'
                    }`}
                  >
                    {store.pinLabel}
                  </button>
                ))}
              </div>
              <div className="inline-flex items-center gap-1 text-light-primary shrink-0">
                <span
                  className="material-symbols-outlined material-symbols-filled text-label-lg"
                  aria-hidden="true"
                >
                  star
                </span>
                <span className="font-mono text-mono-md tabular-nums">{activeStore.rating}</span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-gutter-xs mb-0.5">
                {activeStore.badge && (
                  <span className="rounded-full bg-light-primary text-light-on-primary px-2 py-0.5 font-label text-label-sm">
                    {activeStore.badge}
                  </span>
                )}
                <span className="font-mono text-label-md text-light-tertiary tabular-nums">
                  {activeStore.distance} · {activeStore.walkTime}
                </span>
              </div>
              <h3 className="font-title text-title-lg text-light-on-surface">{activeStore.name}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant truncate">
                {activeStore.address} · {activeStore.openHours}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm">
              <button
                type="button"
                onClick={() => {
                  setIsMapExpanded(false);
                  onCompleteStoreAction(activeStore, '길찾기');
                }}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-surface-container text-light-primary px-gutter-md min-h-[42px] py-gutter-sm hover:bg-light-surface-variant transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  directions_walk
                </span>
                <span className="font-label text-label-md">길찾기</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsMapExpanded(false);
                  onCompleteStoreAction(activeStore, '배달 연결');
                }}
                className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-light-primary text-light-on-primary px-gutter-md min-h-[42px] py-gutter-sm shadow-sm hover:bg-light-primary-container transition-colors whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  delivery_dining
                </span>
                <span className="font-label text-label-md">배달앱 열기</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
