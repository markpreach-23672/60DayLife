import { useGetProgress, useGetLessons, type LessonMeta } from "@workspace/api-client-react";
import { CheckCircle2, Lock } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "wouter";
import { PageEnter } from "@/components/motion";

export function ProgressView({
  lessons,
  completedDays,
}: {
  lessons: LessonMeta[];
  completedDays: Set<number>;
}) {
  const maxCompleted = Math.max(0, ...Array.from(completedDays));

  const phases = [1, 2, 3, 4].map(phaseNum => ({
    phaseNum,
    name: lessons.find(l => l.phase === phaseNum)?.phaseName || `Phase ${phaseNum}`,
    lessons: lessons.filter(l => l.phase === phaseNum)
  }));

  return (
    <PageEnter className="pb-10">
      <header className="mb-10">
        <h1 className="type-display text-4xl text-foreground">Journey Map</h1>
        <p className="lede mt-2 text-lg">
          Your path through the 60 days.
        </p>
      </header>

      <div className="space-y-16">
        {phases.map((phase) => (
          <section key={phase.phaseNum} aria-labelledby={`phase-${phase.phaseNum}`}>
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-secondary/15 text-secondary-ink font-semibold font-serif tracking-[-0.02em]">
                {phase.phaseNum}
              </div>
              <h2 id={`phase-${phase.phaseNum}`} className="type-title text-2xl">{phase.name}</h2>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
              {phase.lessons.map(lesson => {
                const isComplete = completedDays.has(lesson.day);
                const isAvailable = lesson.day <= maxCompleted + 1;

                if (isComplete) {
                  return (
                    <Link
                      key={lesson.day}
                      href={`/lesson/${lesson.day}`}
                      aria-label={`Day ${lesson.day}, completed`}
                      className="pressable day-tile bg-primary text-primary-foreground shadow-[var(--elevation-quiet)] border border-primary"
                    >
                      <CheckCircle2 className="w-6 h-6 mb-1" aria-hidden="true" />
                      <span className="font-semibold text-lg leading-none">{lesson.day}</span>
                    </Link>
                  );
                }

                if (isAvailable) {
                  return (
                    <Link
                      key={lesson.day}
                      href={`/lesson/${lesson.day}`}
                      aria-current="step"
                      aria-label={`Day ${lesson.day}, today`}
                      className="pressable day-tile bg-card border-2 border-primary/30 shadow-[var(--elevation-quiet)]"
                    >
                      <span className="font-semibold text-2xl text-primary leading-none mb-1 tracking-[-0.03em]">{lesson.day}</span>
                      <span className="meta-label">Today</span>
                    </Link>
                  );
                }

                return (
                  <div key={lesson.day} className="day-tile bg-muted/50 text-muted-foreground" aria-label={`Day ${lesson.day}, locked`}>
                    <Lock className="w-5 h-5 mb-1" aria-hidden="true" />
                    <span className="font-semibold text-lg leading-none">{lesson.day}</span>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </PageEnter>
  );
}

export default function Progress() {
  const { data: progress, isLoading: loadingProgress } = useGetProgress();
  const { data: lessons, isLoading: loadingLessons } = useGetLessons();

  if (loadingProgress || loadingLessons) {
    return (
      <div className="space-y-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading</span>
        <Skeleton className="h-10 w-48" />
        <div className="grid grid-cols-5 gap-4">
          {Array.from({length: 15}).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}
        </div>
      </div>
    );
  }

  if (!progress || !lessons) return null;

  const completedDays = new Set(progress.map(p => p.day));

  return <ProgressView lessons={lessons} completedDays={completedDays} />;
}
