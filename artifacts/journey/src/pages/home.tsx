import { Link } from "wouter";
import { ArrowRight, BookOpen, Compass, Heart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageEnter } from "@/components/motion";

const logoSrc = `${import.meta.env.BASE_URL.replace(/\/$/, "")}/logo.svg`;

export default function Home() {
  const phases = [
    { title: "Who Is God?", days: "Days 1-15", icon: <Compass className="w-6 h-6 text-secondary-ink" aria-hidden="true" />, desc: "Discover the character, love, and power of God." },
    { title: "The Bible", days: "Days 16-30", icon: <BookOpen className="w-6 h-6 text-secondary-ink" aria-hidden="true" />, desc: "Learn how to read, understand, and apply Scripture." },
    { title: "Living It Out", days: "Days 31-45", icon: <Heart className="w-6 h-6 text-secondary-ink" aria-hidden="true" />, desc: "Put your faith into practice in your daily life." },
    { title: "Growing Forward", days: "Days 46-60", icon: <TrendingUp className="w-6 h-6 text-secondary-ink" aria-hidden="true" />, desc: "Build habits for a lifetime of spiritual growth." },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col bg-transparent">
      <a href="#content" className="skip-link">Skip to content</a>
      <header className="material-bar">
        <div className="px-6 h-16 flex justify-between items-center max-w-6xl mx-auto w-full">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={logoSrc} alt="Elkhart Life" className="h-10 w-10 shrink-0" />
            <span className="font-serif font-semibold text-primary text-lg sm:text-xl tracking-[-0.02em] truncate">Elkhart Life Church</span>
          </div>
          <nav aria-label="Account" className="flex items-center gap-2">
            <Link href="/sign-in" className="pressable nav-link">
              Sign In
            </Link>
            <Button asChild className="hidden sm:inline-flex rounded-full">
              <Link href="/sign-up">Start the Journey</Link>
            </Button>
          </nav>
        </div>
      </header>

      <main id="content" className="flex-1">
        <section className="py-16 md:py-28 px-6 text-center max-w-4xl mx-auto flex flex-col items-center">
          <PageEnter className="flex flex-col items-center">
            <div className="inline-flex items-center rounded-full border border-primary/15 bg-card/80 px-3 py-1 text-sm font-medium tracking-[-0.006em] text-primary mb-8 shadow-[var(--elevation-quiet)]">
              A 60-Day Devotional Experience
            </div>
            <h1 className="type-display text-[2.75rem] sm:text-6xl md:text-7xl text-foreground mb-6">
              Grow deeper in <br/>
              <span className="text-primary italic font-normal tracking-[-0.02em]">your faith.</span>
            </h1>
            <p className="lede text-xl mb-10 max-w-2xl">
              Join the Elkhart Life Church family for a 60-day guided journey. Ten minutes a day to discover God, understand the Bible, and build a foundation that lasts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button size="lg" className="text-lg px-8 rounded-full h-14" asChild>
                <Link href="/sign-up">
                  Begin Your Journey <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </PageEnter>
        </section>

        <section className="bg-card/90 py-20 md:py-24 px-6 border-t border-border/60" aria-labelledby="phases-heading">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-14">
              <h2 id="phases-heading" className="type-title text-3xl md:text-4xl text-foreground mb-4">Four Phases of Growth</h2>
              <p className="lede text-lg max-w-2xl mx-auto">
                A structured path designed specifically for new and growing believers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
              {phases.map((phase, i) => (
                <PageEnter key={phase.title} delay={0.05 * i} className="h-full">
                  <article className="surface h-full p-8 flex flex-col items-center text-center">
                    <div className="h-14 w-14 bg-background rounded-full flex items-center justify-center mb-6 border border-border/70 shadow-[var(--elevation-quiet)]">
                      {phase.icon}
                    </div>
                    <div className="eyebrow mb-2">{phase.days}</div>
                    <h3 className="type-title text-xl text-foreground mb-3">{phase.title}</h3>
                    <p className="lede leading-relaxed">{phase.desc}</p>
                  </article>
                </PageEnter>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-border/70 bg-background text-center text-muted-foreground">
        <div className="max-w-6xl mx-auto flex flex-col items-center">
          <img src={logoSrc} alt="" className="h-8 w-8 mb-6 opacity-70" />
          <p>© {new Date().getFullYear()} Elkhart Life Church. All rights reserved.</p>
          <p className="text-sm mt-2 tracking-[0.01em]">1135 Middlebury St, Elkhart, IN 46516</p>
        </div>
      </footer>
    </div>
  );
}
