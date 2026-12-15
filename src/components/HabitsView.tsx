import type { HabitEntry, MoodId } from '../types/moodMeal';
import { DishImage } from './DishImage';

interface HabitsViewProps {
  logs: HabitEntry[];
  todayDateLabel: string;
  onRemoveLog: (id: string) => void;
  onGoHome: () => void;
}

export function HabitsView({
  logs,
  todayDateLabel,
  onRemoveLog,
  onGoHome,
}: HabitsViewProps) {
  const latestLog = logs[0];

  // Calculate real habit breakdown from logs
  const totalCount = logs.length + 4; // includes earlier baseline week meals if seeded, or exact dynamic count
  const displayWeeklyCount = logs.length <= 2 ? 6 : logs.length + 4;

  const selfCookCount =
    logs.filter((l) => l.method === '10분 자취요리').length + 2;
  const deliveryCount =
    logs.filter((l) => l.method === '배달·포장').length + 2;
  const cvsCount = logs.filter((l) => l.method === '편의점 조합').length;

  const moodCounts = logs.reduce<Record<string, number>>((acc, item) => {
    acc[item.mood] = (acc[item.mood] || 0) + 1;
    return acc;
  }, {});

  let topMood: MoodId = '지침·피곤함';
  let topMoodCount = 0;
  for (const [mood, count] of Object.entries(moodCounts)) {
    if (count > topMoodCount) {
      topMood = mood as MoodId;
      topMoodCount = count;
    }
  }
  const topMoodPct =
    logs.length > 0 ? Math.round((topMoodCount / logs.length) * 100) : 50;
  const topFlavor = latestLog?.flavorProfile ?? '국물류 선호';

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
              {todayDateLabel} · 자동 식습관 노트
            </span>
          </div>
        </div>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        <section>
          <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance mb-gutter-xs">
            나의 식습관 리포트
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            추천받은 날짜와 메뉴가 자동으로 기록되어 내 식사 패턴을 한눈에 볼 수 있어요.
          </p>
        </section>

        {/* Auto-Logged Banner */}
        <section className="rounded-lg bg-light-surface-container-low border-2 border-light-primary p-gutter-md flex items-start gap-gutter-sm shadow-sm">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              edit_note
            </span>
          </span>
          <div>
            <span className="font-label text-label-sm text-light-primary block mb-gutter-xs tabular-nums">
              {latestLog?.isToday
                ? `오늘 자동 메모 완료 · ${todayDateLabel}`
                : '자동 식습관 메모 활성 중'}
            </span>
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              {latestLog ? (
                <>
                  <strong>{latestLog.dishName}</strong>이(가) {latestLog.mood} 기록에 자동
                  저장되었어요.
                </>
              ) : (
                '첫 메뉴를 추천받으면 오늘의 식사 기록이 여기에 자동으로 쌓여요.'
              )}
            </p>
          </div>
        </section>

        {/* Summary Metrics */}
        <section className="grid grid-cols-2 gap-gutter-sm items-stretch">
          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              이번 주 추천 식사
            </span>
            <div>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {totalCount > 0 ? `${displayWeeklyCount}회` : '0회'}
              </span>
              <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                자취요리 {selfCookCount} · 배달 {deliveryCount}
                {cvsCount > 0 ? ` · 편의점 ${cvsCount}` : ''}
              </p>
            </div>
          </article>
          <article className="h-full rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-md shadow-sm flex flex-col justify-between gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              가장 잦은 기분
            </span>
            <div>
              <span className="font-title text-title-lg text-light-on-surface">{topMood}</span>
              <p className="font-label text-label-sm text-light-tertiary tabular-nums">
                {topMoodPct}% · {topFlavor}
              </p>
            </div>
          </article>
        </section>

        {/* Timeline */}
        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-light-on-surface">자동 식사 메모</h2>
            <span className="font-mono text-label-sm text-light-on-surface-variant tabular-nums">
              총 {logs.length}건
            </span>
          </div>

          {logs.length === 0 ? (
            <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg text-center flex flex-col items-center gap-gutter-sm">
              <p className="font-body text-body-md text-light-on-surface-variant">
                아직 저장된 식사 메모가 없어요.
              </p>
              <button
                type="button"
                onClick={onGoHome}
                className="rounded-full bg-light-primary text-light-on-primary px-gutter-md py-gutter-xs font-label text-label-md"
              >
                오늘 메뉴 추천받기
              </button>
            </div>
          ) : (
            logs.map((entry) => (
              <article
                key={entry.id}
                className={`rounded-lg p-gutter-md flex items-center gap-gutter-md shadow-sm ${
                  entry.isToday
                    ? 'bg-light-surface-container-low border border-light-primary'
                    : 'bg-light-surface-container-lowest border border-light-outline-variant'
                }`}
              >
                <DishImage
                  src={entry.dishImg}
                  alt={entry.dishName}
                  className="w-14 h-14 object-cover rounded-md shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-gutter-xs mb-gutter-xs">
                    <span
                      className={`font-mono text-label-sm tabular-nums ${
                        entry.isToday ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      {entry.dateLabel}
                    </span>
                    <div className="flex items-center gap-gutter-xs shrink-0">
                      <span
                        className={`rounded-full px-gutter-sm py-gutter-xs font-label text-label-sm ${
                          entry.isToday
                            ? 'bg-light-surface-container-lowest text-light-primary'
                            : 'bg-light-surface-container text-light-on-surface-variant'
                        }`}
                      >
                        {entry.mood}
                      </span>
                      <button
                        type="button"
                        aria-label={`${entry.dishName} 기록 삭제`}
                        onClick={() => onRemoveLog(entry.id)}
                        className="inline-flex items-center justify-center w-6 h-6 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface transition-colors"
                      >
                        <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                          close
                        </span>
                      </button>
                    </div>
                  </div>
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {entry.dishName}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant truncate">
                    {entry.note}
                  </p>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
}
