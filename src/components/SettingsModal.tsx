import { useState } from 'react';
import {
  ALL_APPLIANCES,
  ALL_RESTRICTIONS,
  NEIGHBORHOODS,
} from '../data/moodMealData';
import type {
  ApplianceId,
  DietaryRestriction,
  UserPreferences,
} from '../types/moodMeal';

interface SettingsModalProps {
  isOpen: boolean;
  isDark: boolean;
  preferences: UserPreferences;
  onToggleDark: () => void;
  onClose: () => void;
  onSave: (next: UserPreferences) => void;
  onReset: () => void;
}

export function SettingsModal({
  isOpen,
  isDark,
  preferences,
  onToggleDark,
  onClose,
  onSave,
  onReset,
}: SettingsModalProps) {
  const [applianceInput, setApplianceInput] = useState('');
  const [restrictionInput, setRestrictionInput] = useState('');
  const [neighborhoodInput, setNeighborhoodInput] = useState('');

  if (!isOpen) return null;

  const hasAnySelection =
    preferences.appliances.length > 0 ||
    preferences.restrictions.length > 0 ||
    preferences.neighborhood !== '' ||
    preferences.customAppliances.length > 0 ||
    preferences.customRestrictions.length > 0 ||
    preferences.customNeighborhoods.length > 0;

  const toggleAppliance = (appliance: ApplianceId) => {
    const exists = preferences.appliances.includes(appliance);
    const nextAppliances = exists
      ? preferences.appliances.filter((a) => a !== appliance)
      : [...preferences.appliances, appliance];
    onSave({ ...preferences, appliances: nextAppliances });
  };

  const addCustomAppliance = () => {
    const value = applianceInput.trim();
    if (!value) return;
    const isBuiltIn = ALL_APPLIANCES.includes(value);
    const nextCustom =
      isBuiltIn || preferences.customAppliances.includes(value)
        ? preferences.customAppliances
        : [...preferences.customAppliances, value];
    const nextSelected = preferences.appliances.includes(value)
      ? preferences.appliances
      : [...preferences.appliances, value];
    onSave({
      ...preferences,
      customAppliances: nextCustom,
      appliances: nextSelected,
    });
    setApplianceInput('');
  };

  const removeCustomAppliance = (value: string) => {
    onSave({
      ...preferences,
      customAppliances: preferences.customAppliances.filter((a) => a !== value),
      appliances: preferences.appliances.filter((a) => a !== value),
    });
  };

  const toggleRestriction = (restriction: DietaryRestriction) => {
    const exists = preferences.restrictions.includes(restriction);
    const nextRestrictions = exists
      ? preferences.restrictions.filter((r) => r !== restriction)
      : [...preferences.restrictions, restriction];
    onSave({ ...preferences, restrictions: nextRestrictions });
  };

  const addCustomRestriction = () => {
    const value = restrictionInput.trim();
    if (!value) return;
    const isBuiltIn = ALL_RESTRICTIONS.includes(value);
    const nextCustom =
      isBuiltIn || preferences.customRestrictions.includes(value)
        ? preferences.customRestrictions
        : [...preferences.customRestrictions, value];
    const nextSelected = preferences.restrictions.includes(value)
      ? preferences.restrictions
      : [...preferences.restrictions, value];
    onSave({
      ...preferences,
      customRestrictions: nextCustom,
      restrictions: nextSelected,
    });
    setRestrictionInput('');
  };

  const removeCustomRestriction = (value: string) => {
    onSave({
      ...preferences,
      customRestrictions: preferences.customRestrictions.filter((r) => r !== value),
      restrictions: preferences.restrictions.filter((r) => r !== value),
    });
  };

  const addCustomNeighborhood = () => {
    const value = neighborhoodInput.trim();
    if (!value) return;
    const isBuiltIn = NEIGHBORHOODS.includes(value);
    const nextCustom =
      isBuiltIn || preferences.customNeighborhoods.includes(value)
        ? preferences.customNeighborhoods
        : [...preferences.customNeighborhoods, value];
    onSave({
      ...preferences,
      customNeighborhoods: nextCustom,
      neighborhood: value,
    });
    setNeighborhoodInput('');
  };

  const removeCustomNeighborhood = (value: string) => {
    onSave({
      ...preferences,
      customNeighborhoods: preferences.customNeighborhoods.filter((n) => n !== value),
      neighborhood: preferences.neighborhood === value ? '' : preferences.neighborhood,
    });
  };

  const handleResetAll = () => {
    setApplianceInput('');
    setRestrictionInput('');
    setNeighborhoodInput('');
    onReset();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-2xl bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant p-gutter-lg shadow-xl flex flex-col gap-gutter-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="w-10 h-1.5 bg-light-outline-variant rounded-full mx-auto sm:hidden shrink-0"
          aria-hidden="true"
        />

        <div className="flex items-start justify-between gap-gutter-sm">
          <div>
            <h2 id="settings-modal-title" className="font-title text-title-lg text-light-on-surface">
              자취 환경 및 제외 설정
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              가진 조리도구와 못 먹는 재료, 동네를 직접 입력해 설정할 수 있어요.
            </p>
          </div>
          <div className="flex items-center gap-gutter-xs shrink-0">
            <button
              type="button"
              aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
              title={isDark ? '라이트 모드' : '다크 모드'}
              onClick={onToggleDark}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              <span
                className={`material-symbols-outlined text-title-md ${
                  isDark ? 'text-light-tertiary' : ''
                }`}
                aria-hidden="true"
              >
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <button
              type="button"
              aria-label="설정 닫기"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                close
              </span>
            </button>
          </div>
        </div>

        {/* 조리도구 */}
        <section className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            보유 조리도구
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {ALL_APPLIANCES.map((app) => {
              const active = preferences.appliances.includes(app);
              return (
                <button
                  key={app}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleAppliance(app)}
                  className={`rounded-full border px-gutter-md min-h-[38px] py-gutter-xs font-label text-label-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {app}
                </button>
              );
            })}
            {preferences.customAppliances.map((app) => {
              const active = preferences.appliances.includes(app);
              return (
                <span
                  key={app}
                  className={`inline-flex items-center rounded-full border min-h-[38px] pl-gutter-md pr-gutter-xs py-gutter-xs transition-colors ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleAppliance(app)}
                    className="font-label text-label-md whitespace-nowrap pr-1"
                  >
                    {app}
                  </button>
                  <button
                    type="button"
                    aria-label={`${app} 삭제`}
                    onClick={() => removeCustomAppliance(app)}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              );
            })}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustomAppliance();
            }}
            className="flex items-center gap-gutter-xs"
          >
            <input
              type="text"
              value={applianceInput}
              onChange={(e) => setApplianceInput(e.target.value)}
              placeholder="조리도구 직접 입력 (예: 인덕션, 전기포트)"
              aria-label="조리도구 직접 입력"
              className="flex-1 min-w-0 h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={!applianceInput.trim()}
              className="h-10 rounded-lg px-gutter-md font-label text-label-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-light-primary disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              추가
            </button>
          </form>
        </section>

        {/* 알레르기 / 제외 식재료 */}
        <section className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            제외 조건 · 알레르기
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {ALL_RESTRICTIONS.map((item) => {
              const active = preferences.restrictions.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleRestriction(item)}
                  className={`rounded-full border px-gutter-md min-h-[38px] py-gutter-xs font-label text-label-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {item}
                </button>
              );
            })}
            {preferences.customRestrictions.map((item) => {
              const active = preferences.restrictions.includes(item);
              return (
                <span
                  key={item}
                  className={`inline-flex items-center rounded-full border min-h-[38px] pl-gutter-md pr-gutter-xs py-gutter-xs transition-colors ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleRestriction(item)}
                    className="font-label text-label-md whitespace-nowrap pr-1"
                  >
                    {item}
                  </button>
                  <button
                    type="button"
                    aria-label={`${item} 삭제`}
                    onClick={() => removeCustomRestriction(item)}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              );
            })}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustomRestriction();
            }}
            className="flex items-center gap-gutter-xs"
          >
            <input
              type="text"
              value={restrictionInput}
              onChange={(e) => setRestrictionInput(e.target.value)}
              placeholder="제외 재료 직접 입력 (예: 계란 제외, 땅콩)"
              aria-label="제외 조건 및 알레르기 직접 입력"
              className="flex-1 min-w-0 h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={!restrictionInput.trim()}
              className="h-10 rounded-lg px-gutter-md font-label text-label-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-light-primary disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              추가
            </button>
          </form>
        </section>

        {/* 기본 동네 */}
        <section className="flex flex-col gap-gutter-sm">
          <span className="font-label text-label-md text-light-on-surface-variant">
            주변 가게 검색 동네
          </span>
          <div className="flex flex-wrap gap-gutter-xs">
            {NEIGHBORHOODS.map((hood) => {
              const active = preferences.neighborhood === hood;
              return (
                <button
                  key={hood}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onSave({
                      ...preferences,
                      neighborhood: preferences.neighborhood === hood ? '' : hood,
                    })
                  }
                  className={`rounded-full border px-gutter-md min-h-[38px] py-gutter-xs font-label text-label-md transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {hood}
                </button>
              );
            })}
            {preferences.customNeighborhoods.map((hood) => {
              const active = preferences.neighborhood === hood;
              return (
                <span
                  key={hood}
                  className={`inline-flex items-center rounded-full border min-h-[38px] pl-gutter-md pr-gutter-xs py-gutter-xs transition-colors ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container border-light-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant'
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      onSave({
                        ...preferences,
                        neighborhood: preferences.neighborhood === hood ? '' : hood,
                      })
                    }
                    className="font-label text-label-md whitespace-nowrap pr-1"
                  >
                    {hood}
                  </button>
                  <button
                    type="button"
                    aria-label={`${hood} 삭제`}
                    onClick={() => removeCustomNeighborhood(hood)}
                    className="inline-flex items-center justify-center w-6 h-6 rounded-full hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
                  >
                    <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </span>
              );
            })}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addCustomNeighborhood();
            }}
            className="flex items-center gap-gutter-xs"
          >
            <input
              type="text"
              value={neighborhoodInput}
              onChange={(e) => setNeighborhoodInput(e.target.value)}
              placeholder="동네 직접 입력 (예: 성수동, 건대입구)"
              aria-label="검색 동네 직접 입력"
              className="flex-1 min-w-0 h-10 rounded-lg border border-light-outline-variant bg-light-surface-container-low px-3 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:outline-none focus:border-light-primary"
            />
            <button
              type="submit"
              disabled={!neighborhoodInput.trim()}
              className="h-10 rounded-lg px-gutter-md font-label text-label-md bg-light-surface-container text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container hover:text-light-on-secondary-container hover:border-light-primary disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
            >
              설정
            </button>
          </form>
        </section>

        <div className="flex items-center gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            disabled={!hasAnySelection}
            onClick={handleResetAll}
            className={`inline-flex items-center justify-center gap-gutter-xs rounded-full border px-gutter-md min-h-[46px] py-gutter-sm font-label text-label-md transition-colors whitespace-nowrap shrink-0 ${
              hasAnySelection
                ? 'border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                : 'border-light-outline-variant/60 bg-light-surface-container-lowest text-light-on-surface-variant/50 cursor-not-allowed'
            }`}
          >
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              restart_alt
            </span>
            <span>초기화</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-full bg-light-primary text-light-on-primary min-h-[46px] py-gutter-sm font-label text-label-lg hover:bg-light-primary-container transition-colors whitespace-nowrap"
          >
            설정 적용하기
          </button>
        </div>
      </div>
    </div>
  );
}
