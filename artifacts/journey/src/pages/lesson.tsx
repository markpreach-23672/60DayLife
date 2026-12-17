import { useGetLesson, useMarkDayComplete, useGetProgress, getGetProgressSummaryQueryKey, getGetProgressQueryKey, getGetNextLessonQueryKey, type Lesson } from "@workspace/api-client-react";
import { useRoute, useLocation, Link } from "wouter";
import { CheckCircle2, ChevronLeft, BookOpen, Brain, Target, HeartHandshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { PageEnter } from "@/components/motion";

export function LessonView({
  lesson,
  isCompleted,
  isPending,
  onComplete,
}: {
  lesson: Lesson;
  isCompleted: boolean;
  isPending: boolean;
  onComplete: () => void;
}) {
  return (
    <PageEnter>
      <article className="max-w-3xl mx-auto pb-20">
        <Link href="/dashboard" className="pressable inline-flex items-center min-h-11 text-sm font-medium tracking-[-0.006em] text-muted-foreground hover:text-foreground mb-8 rounded-lg">
          <ChevronLeft className="w-4 h-4 mr-1" aria-hidden="true" /> Back to Dashboard
        </Link>

        <header className="mb-12">
          <div className="eyebrow mb-3">
            Phase {lesson.phase}: {lesson.phaseName}
          </div>
          <h1 className="type-display text-4xl sm:text-5xl text-foreground mb-6">
            Day {lesson.day}: {lesson.title}
          </h1>

          <div className="scripture">
            <div className="flex items-center gap-2 text-primary font-semibold tracking-[-0.011em] mb-3">
              <BookOpen className="w-5 h-5" aria-hidden="true" />
              <span>{lesson.scriptureRef}</span>
            </div>
            <p className="type-reading text-xl text-foreground italic">
              "{lesson.scriptureText}"
            </p>
          </div>
        </header>

        <div className="prose prose-lg prose-slate max-w-none text-foreground mb-16">
          {lesson.lessonText.split('\n\n').map((paragraph, i) => (
            <p key={i} className="leading-[1.7] tracking-[-0.006em] mb-6">{paragraph}</p>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-16">
          <section className="surface p-6">
            <h2 className="type-title flex items-center gap-2 text-lg mb-3">
              <Brain className="w-5 h-5 text-secondary-ink" aria-hidden="true" /> Memory Hack
            </h2>
            <p className="lede">{lesson.memoryHack}</p>
          </section>
          <section className="surface p-6">
            <h2 className="type-title flex items-center gap-2 text-lg mb-3">
              <Target className="w-5 h-5 text-secondary-ink" aria-hidden="true" /> Today's Challenge
            </h2>
            <p className="lede">{lesson.challenge}</p>
          </section>
        </div>

        <section className="bg-primary text-primary-foreground rounded-2xl p-8 sm:p-10 text-center mb-12 shadow-[var(--elevation-float)]">
          <HeartHandshake className="w-10 h-10 mx-auto mb-4" aria-hidden="true" />
          <h2 className="type-title text-2xl mb-4 text-primary-foreground">Prayer Starter</h2>
          <p className="type-reading text-lg italic text-primary-foreground mb-0 max-w-xl mx-auto">
            "{lesson.prayerStarter}"
          </p>
        </section>

        <div className="flex justify-center border-t border-border/70 pt-10">
          {isCompleted ? (
            <div className="flex flex-col items-center text-primary">
              <CheckCircle2 className="w-12 h-12 mb-3" aria-hidden="true" />
              <span className="font-semibold text-lg tracking-[-0.015em]">You've completed this day</span>
              <Button variant="link" asChild className="mt-2 text-muted-foreground">
                <Link href="/dashboard">Return to Dashboard</Link>
              </Button>
            </div>
          ) : (
            <Button
              size="lg"
              className="rounded-full h-16 px-10 text-lg shadow-[var(--elevation-card)]"
              onClick={onComplete}
              disabled={isPending}
            >
              {isPending ? "Saving..." : "Mark Day Complete"}
            </Button>
          )}
        </div>
      </article>
    </PageEnter>
  );
}

export default function Lesson() {
  const [, params] = useRoute("/lesson/:day");
  const day = Number(params?.day);
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const { data: lesson, isLoading: loadingLesson } = useGetLesson(day, {
    query: { enabled: !!day, queryKey: [`/api/lessons/${day}`] }
  });

  const { data: progress } = useGetProgress();
  const isCompleted = progress?.some(p => p.day === day);

  const markComplete = useMarkDayComplete({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetProgressQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetProgressSummaryQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetNextLessonQueryKey() });
        toast({ title: "Day completed!", description: "Great job taking time for God today." });
        setLocation("/dashboard");
      }
    }
  });

  if (loadingLesson) {
    return (
      <div className="max-w-3xl mx-auto space-y-6" aria-busy="true" aria-live="polite">
        <span className="sr-only">Loading</span>
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-16 w-3/4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!lesson) return <div className="text-center py-20 text-muted-foreground">Lesson not found</div>;

  return (
    <LessonView
      lesson={lesson}
      isCompleted={!!isCompleted}
      isPending={markComplete.isPending}
      onComplete={() => markComplete.mutate({ data: { day } })}
    />
  );
}
