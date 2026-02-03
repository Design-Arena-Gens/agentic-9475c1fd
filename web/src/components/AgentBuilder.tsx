"use client";

import { useEffect, useMemo, useState } from "react";
import {
  type AgentInput,
  type ContentPlan,
  type Platform,
  type Tone,
  generateContentPlan,
} from "@/lib/contentGenerator";

type FormState = AgentInput;

const defaultState: FormState = {
  niche: "AI productized services",
  audience: "busy founders who hate being on camera",
  goal: "convert viewers into booked strategy calls",
  platform: "TikTok",
  tone: "Bold",
  offer: "the Faceless Funnel Swipe File",
  length: 45,
  deliveryStyle: "Text-to-Speech",
  includeCTA: true,
};

const platformOptions: Platform[] = [
  "TikTok",
  "YouTube Shorts",
  "Instagram Reels",
  "YouTube",
  "LinkedIn",
];

const toneOptions: Tone[] = ["Bold", "Playful", "Educational", "Inspirational", "Analytical"];

const deliveryStyles: AgentInput["deliveryStyle"][] = [
  "Text-to-Speech",
  "Narrated",
  "On-screen captions",
];

function useContentPlan(input: FormState | null) {
  const [plan, setPlan] = useState<ContentPlan | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!input) return;
    setIsGenerating(true);
    const timeout = setTimeout(() => {
      setPlan(generateContentPlan(input));
      setIsGenerating(false);
    }, 240);
    return () => clearTimeout(timeout);
  }, [input]);

  return { plan, isGenerating, setPlan };
}

function copyToClipboard(text: string, onSuccess: () => void) {
  if (typeof navigator === "undefined" || !navigator.clipboard) return;
  navigator.clipboard.writeText(text).then(onSuccess).catch(() => undefined);
}

export default function AgentBuilder() {
  const [form, setForm] = useState<FormState>(defaultState);
  const [submittedInput, setSubmittedInput] = useState<FormState | null>(defaultState);
  const { plan, isGenerating, setPlan } = useContentPlan(submittedInput);
  const [copyState, setCopyState] = useState<string | null>(null);

  const combinedOutput = useMemo(() => {
    if (!plan) return "";

    const scenes = plan.scenes
      .map(
        (scene) =>
          `Scene ${scene.id}\nBeat: ${scene.beat}\nVoiceover: ${scene.voiceover}\nVisual: ${scene.visualIdea}\nOn-screen text: ${scene.onScreenText}`,
      )
      .join("\n\n");

    return [
      `HOOK: ${plan.hook}`,
      `PROMISE: ${plan.promise}`,
      scenes,
      `CTA: ${plan.callToAction}`,
      `Captions: ${plan.captions.join(" | ")}`,
      `Hashtags: ${plan.hashtags.join("  ")}`,
      `B-Roll: ${plan.brollIdeas.join(" | ")}`,
      `Posting Notes: ${plan.postingNotes.join(" | ")}`,
    ].join("\n\n");
  }, [plan]);

  const handleGenerate = () => {
    setCopyState(null);
    setSubmittedInput({ ...form });
  };

  const handleReset = () => {
    setCopyState(null);
    setForm(defaultState);
    setSubmittedInput(defaultState);
    setPlan(generateContentPlan(defaultState));
  };

  return (
    <section className="grid gap-10 md:grid-cols-[minmax(0,420px)_minmax(0,1fr)]">
      <div className="rounded-3xl border border-zinc-200 bg-white/80 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Faceless Brief</h2>
          <button
            onClick={handleReset}
            type="button"
            className="text-sm font-medium text-zinc-400 transition hover:text-zinc-500 dark:hover:text-zinc-300"
          >
            Reset
          </button>
        </div>

        <form className="mt-6 space-y-6" onSubmit={(event) => event.preventDefault()}>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Niche / offer
            </label>
            <input
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:focus:border-zinc-200 dark:focus:ring-zinc-200/20"
              value={form.niche}
              onChange={(event) => setForm((prev) => ({ ...prev, niche: event.target.value }))}
              placeholder="e.g. faceless finance education"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Audience snapshot
            </label>
            <input
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              value={form.audience}
              onChange={(event) => setForm((prev) => ({ ...prev, audience: event.target.value }))}
              placeholder="Who are we talking to?"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Campaign goal
            </label>
            <textarea
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              rows={2}
              value={form.goal}
              onChange={(event) => setForm((prev) => ({ ...prev, goal: event.target.value }))}
              placeholder="What does success look like?"
            />
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Platform
            </label>
            <div className="flex flex-wrap gap-2">
              {platformOptions.map((platform) => {
                const isActive = form.platform === platform;
                return (
                  <button
                    key={platform}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, platform }))}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? "bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900"
                        : "border border-zinc-200 text-zinc-600 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700"
                    }`}
                  >
                    {platform}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Tone
            </label>
            <div className="grid grid-cols-2 gap-2">
              {toneOptions.map((tone) => {
                const isActive = form.tone === tone;
                return (
                  <button
                    type="button"
                    key={tone}
                    onClick={() => setForm((prev) => ({ ...prev, tone }))}
                    className={`rounded-2xl border px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "border-transparent bg-zinc-900 text-white shadow-md dark:bg-zinc-100 dark:text-zinc-900"
                        : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {tone}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Offer or lead magnet
            </label>
            <input
              className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 shadow-sm outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-900/20 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100"
              value={form.offer}
              onChange={(event) => setForm((prev) => ({ ...prev, offer: event.target.value }))}
              placeholder="e.g. swipe file, template, product link"
            />
          </div>

          <div className="space-y-3">
            <label className="flex items-center justify-between text-sm font-medium text-zinc-500 dark:text-zinc-400">
              <span>Runtime target</span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">{form.length}s</span>
            </label>
            <input
              type="range"
              min={30}
              max={180}
              value={form.length}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, length: Number(event.target.value) }))
              }
              className="w-full accent-zinc-900 dark:accent-zinc-100"
            />
            <p className="text-xs text-zinc-400 dark:text-zinc-500">
              Agent adapts beats to fit pacing at your target runtime.
            </p>
          </div>

          <div className="space-y-3">
            <label className="block text-sm font-medium text-zinc-500 dark:text-zinc-400">
              Delivery style
            </label>
            <div className="grid gap-2 sm:grid-cols-3">
              {deliveryStyles.map((style) => {
                const isActive = form.deliveryStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, deliveryStyle: style }))}
                    className={`rounded-2xl border px-3 py-2 text-sm font-medium transition ${
                      isActive
                        ? "border-transparent bg-zinc-900 text-white shadow-md dark:bg-zinc-100 dark:text-zinc-900"
                        : "border-zinc-200 text-zinc-500 hover:border-zinc-300 dark:border-zinc-800 dark:text-zinc-400"
                    }`}
                  >
                    {style}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-zinc-50/60 px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900/70">
            <div>
              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Add call-to-action
              </p>
              <p className="text-xs text-zinc-400 dark:text-zinc-500">
                Agent tailors CTA to platform patterns.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setForm((prev) => ({ ...prev, includeCTA: !prev.includeCTA }))}
              className={`flex h-6 w-11 items-center rounded-full transition ${
                form.includeCTA ? "bg-zinc-900 justify-end" : "justify-start bg-zinc-200"
              }`}
            >
              <span className="mx-1 h-4 w-4 rounded-full bg-white shadow-sm" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleGenerate}
            className="flex w-full items-center justify-center rounded-2xl bg-zinc-900 py-3 text-sm font-semibold text-white shadow-lg shadow-zinc-900/20 transition hover:translate-y-[1px] hover:shadow-zinc-900/30 dark:bg-zinc-100 dark:text-zinc-900 dark:shadow-zinc-100/20"
          >
            {isGenerating ? "Optimising..." : "Generate faceless plan"}
          </button>
        </form>
      </div>

      <div className="space-y-6">
        <div className="rounded-3xl border border-zinc-200 bg-white/70 p-6 shadow-sm backdrop-blur dark:border-zinc-800 dark:bg-zinc-900/70">
          <header className="flex items-center justify-between gap-2">
            <div>
              <p className="text-xs uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                Agent output
              </p>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                Ready-to-post storyline
              </h3>
            </div>
            <button
              type="button"
              onClick={() =>
                copyToClipboard(combinedOutput, () => {
                  setCopyState("All content copied");
                  setTimeout(() => setCopyState(null), 2200);
                })
              }
              className="rounded-full border border-zinc-200 px-4 py-2 text-xs font-medium text-zinc-600 transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-700"
            >
              Copy package
            </button>
          </header>

          <div className="mt-6 space-y-6 text-sm text-zinc-700 dark:text-zinc-200">
            {isGenerating && (
              <div className="rounded-2xl border border-dashed border-zinc-300 bg-zinc-50/70 p-6 text-center text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900/50 dark:text-zinc-500">
                Brewing beats...
              </div>
            )}

            {!isGenerating && plan && (
              <>
                <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Hook
                  </h4>
                  <p className="mt-2 text-base font-medium text-zinc-900 dark:text-zinc-100">
                    {plan.hook}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-500">{plan.promise}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Scene map
                  </h4>
                  <div className="space-y-3">
                    {plan.scenes.map((scene) => (
                      <div
                        key={scene.id}
                        className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/50"
                      >
                        <div className="flex items-center justify-between">
                          <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400 dark:text-zinc-500">
                            Scene {scene.id}
                          </p>
                          <span className="text-xs text-zinc-400 dark:text-zinc-500">
                            {scene.onScreenText}
                          </span>
                        </div>
                        <p className="mt-2 text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {scene.beat}
                        </p>
                        <div className="mt-2 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                          <p>
                            <span className="font-semibold text-zinc-600 dark:text-zinc-300">
                              Voiceover:
                            </span>{" "}
                            {scene.voiceover}
                          </p>
                          <p>
                            <span className="font-semibold text-zinc-600 dark:text-zinc-300">
                              Visual:
                            </span>{" "}
                            {scene.visualIdea}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
                  <h4 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    CTA
                  </h4>
                  <p className="mt-2 text-sm">{plan.callToAction}</p>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Captions
                    </h4>
                    <ul className="mt-2 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {plan.captions.map((line, index) => (
                        <li key={line}>
                          <span className="font-semibold text-zinc-600 dark:text-zinc-300">
                            {index + 1}.
                          </span>{" "}
                          {line}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Hashtags
                    </h4>
                    <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">
                      {plan.hashtags.join("  ")}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    B-roll queue
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {plan.brollIdeas.map((idea) => (
                      <li key={idea}>{idea}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950/50">
                  <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                    Posting logistics
                  </h4>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-500 dark:text-zinc-400">
                    {plan.postingNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>

          {copyState && (
            <p className="mt-4 rounded-full bg-zinc-900/90 px-3 py-1 text-center text-xs font-medium text-white dark:bg-zinc-100/90 dark:text-zinc-900">
              {copyState}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
