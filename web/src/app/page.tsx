import AgentBuilder from "@/components/AgentBuilder";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-50 pb-24 text-zinc-900 antialiased dark:bg-zinc-950 dark:text-zinc-100">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(20,20,20,0.7),_transparent_60%)] opacity-70 dark:bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_55%)]" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pt-12 sm:px-10 md:pt-16 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-[minmax(0,480px)_minmax(0,1fr)] md:items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-500 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Faceless Content Agent
            </div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              Generate faceless scripts, scenes, and assets in one click.
            </h1>
            <p className="text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg">
              Drop in your offer and let the agent map hooks, beats, voiceovers, captions, and
              b-roll that convert—without ever stepping in front of a camera.
            </p>
            <div className="flex flex-wrap gap-3 text-sm text-zinc-500 dark:text-zinc-400">
              <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Scene-by-scene prompts
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                <span className="h-2 w-2 rounded-full bg-sky-400" />
                Platform-rich CTA guidance
              </div>
              <div className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white/70 px-4 py-2 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60">
                <span className="h-2 w-2 rounded-full bg-purple-400" />
                Copy-ready captions + hashtags
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-900/20 transition hover:-translate-y-[1px] hover:shadow-zinc-900/30 dark:bg-white dark:text-zinc-900">
                Build my drop
              </button>
              <Link
                href="#agent"
                className="text-sm font-medium text-zinc-600 underline-offset-8 transition hover:underline dark:text-zinc-300"
              >
                See how it works
              </Link>
            </div>
          </div>

          <div className="relative rounded-[32px] border border-zinc-200 bg-white/40 p-6 shadow-lg shadow-zinc-900/10 backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-zinc-950/40">
            <div className="absolute inset-x-0 -top-10 mx-auto h-20 w-20 rounded-3xl bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-600 shadow-xl shadow-zinc-900/30 ring-8 ring-white ring-offset-4 ring-offset-zinc-50 dark:from-white dark:to-zinc-200 dark:shadow-zinc-950/30 dark:ring-zinc-950 dark:ring-offset-zinc-950" />
            <div className="mt-12 space-y-6 rounded-3xl border border-dashed border-zinc-300 bg-white/70 p-5 dark:border-zinc-700 dark:bg-zinc-950/50">
              <p className="text-[13px] uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                Automated blueprint
              </p>
              <ul className="space-y-4 text-sm text-zinc-700 dark:text-zinc-300">
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[12px] font-semibold text-white dark:bg-white dark:text-zinc-900">
                    1
                  </span>
                  Nail the hook + promise tuned to platform retention triggers.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[12px] font-semibold text-white dark:bg-white dark:text-zinc-900">
                    2
                  </span>
                  Auto-map faceless-friendly scenes with voiceover + visual pairings.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[12px] font-semibold text-white dark:bg-white dark:text-zinc-900">
                    3
                  </span>
                  Export captions, hashtags, and posting logistics ready for upload.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="text-xs uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
            Trusted by faceless creators shipping daily
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-400">
            <div className="rounded-full border border-zinc-200 px-4 py-2 dark:border-zinc-800">
              Swipable frameworks
            </div>
            <div className="rounded-full border border-zinc-200 px-4 py-2 dark:border-zinc-800">
              B-roll automation
            </div>
            <div className="rounded-full border border-zinc-200 px-4 py-2 dark:border-zinc-800">
              Viral retention recipes
            </div>
            <div className="rounded-full border border-zinc-200 px-4 py-2 dark:border-zinc-800">
              CTA engineering
            </div>
          </div>
        </div>

        <div
          id="agent"
          className="space-y-10 rounded-[36px] border border-zinc-200 bg-white/50 p-8 shadow-xl shadow-zinc-900/10 backdrop-blur lg:p-12 dark:border-zinc-800 dark:bg-zinc-900/60 dark:shadow-zinc-950/40"
        >
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.3em] text-zinc-400 dark:text-zinc-500">
              Build drop
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Your faceless creative director—always on.
            </h2>
            <p className="max-w-2xl text-base text-zinc-600 dark:text-zinc-400">
              Define the campaign once and instantly receive the script, visuals, captions, and
              delivery plan optimised for faceless content workflows.
            </p>
          </div>

          <AgentBuilder />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: "Creator OS ready",
              body: "Download the full package into Notion or your editing pipeline with copy-ready formatting.",
            },
            {
              title: "Algorithm aware",
              body: "Scene pacing, hook syntax, and CTA language adapt per-platform to maintain retention and action.",
            },
            {
              title: "Faceless first",
              body: "Every beat is designed for narration, TTS, and overlay workflows so you stay off-camera.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-zinc-200 bg-white/60 p-6 shadow-sm transition hover:-translate-y-[1px] hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/60"
            >
              <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">{item.title}</h3>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
