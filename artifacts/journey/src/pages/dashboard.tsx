import { useGetProgressSummary, useGetNextLesson, type Lesson, type ProgressSummary } from "@workspace/api-client-react";
import { Link } from "wouter";
import { ArrowRight, Flame, Trophy, Calendar, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { PageEnter } from "@/components/motion";

export function DashboardView({
  summary,
  nextLesson,
}: {
  summary: ProgressSummary;
  nextLesson: Lesson;
}) {
  return (
    <PageEnter className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="type-display text-4xl text-foreground">Your Journey</h1>
          <p className="lede mt-2 text-lg">
            {summary.isComplete ? "You have completed the 60-day journey!" : "Continue building your foundation."}
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 surface p-6 sm:p-8 flex flex-col justify-center">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="eyebrow">
                {summary.isComplete ? "Journey Complete" : `Phase ${nextLesson.phase}: ${nextLesson.phaseName}`}
              </span>
              <h2 className="type-title text-2xl sm:text-3xl mt-2">
                {summary.isComplete ? "Congratulations!" : `Day ${nextLesson.day}: ${nextLesson.title}`}
              </h2>
            </div>
          </div>

          {!summary.isComplete && (
            <Button size="lg" className="w-full sm:w-auto self-start rounded-full h-14 px-8 text-lg" asChild>
              <Link href={`/lesson/${nextLesson.day}`}>
                Start Today's Lesson <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Link>
            </Button>
          )}
          {summary.isComplete && (
            <div className="flex items-center gap-3 text-primary">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              <span className="text-lg font-medium tracking-[-0.011em]">All 60 days completed</span>
            </div>
          )}
        </div>

        <div className="surface p-6 flex flex-col">
          <h3 className="type-title text-lg mb-6">Progress</h3>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm font-medium tracking-[-0.006em] mb-2">
                <span>{summary.totalCompleted} of 60 Days</span>
                <span className="text-primary">{Math.round(summary.percentComplete)}%</span>
              </div>
              <Progress value={summary.percentComplete} className="h-2.5" aria-label="Days completed" />
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border/70">
              <div className="flex flex-col items-center text-center p-3 surface-quiet">
                <Flame className="w-6 h-6 text-streak mb-2" aria-hidden="true" />
                <span className="text-2xl font-semibold tracking-[-0.03em]">{summary.currentStreak}</span>
                <span className="meta-label mt-1">Day Streak</span>
              </div>
              <div className="flex flex-col items-center text-center p-3 surface-quiet">
                <Trophy className="w-6 h-6 text-secondary-ink mb-2" aria-hidden="true" />
                <span className="text-2xl font-semibold tracking-[-0.03em]">{summary.longestStreak}</span>
                <span className="meta-label mt-1">Best Streak</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="type-title text-2xl mb-6">Phase Overview</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {summary.phaseBreakdown.map((phase) => (
            <article key={phase.phase} className="surface rounded-xl p-5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-muted" aria-hidden="true">
                <div className="h-full bg-primary" style={{ width: `${phase.percentComplete}%` }} />
              </div>
              <div className="eyebrow mb-1">Phase {phase.phase}</div>
              <h4 className="type-title text-lg mb-4">{phase.phaseName}</h4>
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" aria-hidden="true" /> {phase.completedDays}/{phase.totalDays}</span>
                <span>{Math.round(phase.percentComplete)}%</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </PageEnter>
  );
}

export default function Dashboard() {
  const { data: summary, isLoading: loadingSummary } = useGetProgressSummary();
  const { data: nextLesson, isLoading: loadingLesson } = useGetNextLesson();

  if (loadingSummary || loadingLesson) {
    return (
      <div className="space-y-8" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading</span>
        <Skeleton className="h-32 w-full rounded-2xl" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-48 rounded-2xl md:col-span-2" />
          <Skeleton className="h-48 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!summary || !nextLesson) return null;

  return <DashboardView summary={summary} nextLesson={nextLesson} />;
}
