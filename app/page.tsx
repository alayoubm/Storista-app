"use client";

import { useState } from "react";
import StarField from "@/components/StarField";
import Moon from "@/components/Moon";

const THEMES = [
  { id: "Horror", label: "Horror", emoji: "👻" },
  { id: "Comedy", label: "Comedy", emoji: "🤣" },
  { id: "Sci-Fi", label: "Sci-Fi", emoji: "🚀" },
  { id: "Fantasy", label: "Fantasy", emoji: "🧙" },
];

export default function Home() {
  const [childName, setChildName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [theme, setTheme] = useState("");
  const [events, setEvents] = useState("");
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!childName.trim() || !childAge || !theme || !events.trim()) {
      setError("Please fill in all fields and select a theme.");
      return;
    }
    setError("");
    setStory("");
    setLoading(true);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90_000);

    try {
      const res = await fetch("/api/generate-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ childName: childName.trim(), childAge, theme, events: events.trim() }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Something went wrong.");
      setStory(data.story);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("The model is taking too long to respond. The free tier can be slow — please try again in a moment.");
      } else {
        setError(err instanceof Error ? err.message : "Failed to generate story. Please try again.");
      }
    } finally {
      clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <main
      className="relative min-h-screen py-10 px-4"
      style={{
        background: "linear-gradient(170deg, #060b20 0%, #0b1340 30%, #0f1650 55%, #130d30 80%, #0b0818 100%)",
      }}
    >
      <StarField />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Header */}
        <header className="text-center mb-10">
          <Moon />
          <h1
            className="title-shimmer text-5xl font-bold mb-3"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Storista
          </h1>
          <p
            className="text-purple-200/70 text-lg tracking-wide"
            style={{ fontFamily: "var(--font-lato)", fontWeight: 300 }}
          >
            Transform your child&apos;s day into a magical bedtime story
          </p>
        </header>

        {/* Form Card */}
        <div className="card rounded-3xl p-8 mb-8">
          {/* Child Info */}
          <section className="mb-8">
            <h2
              className="text-purple-300 text-xs font-bold uppercase tracking-widest mb-4"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              ✦ Child Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="childName"
                  className="block text-purple-200/80 text-sm mb-2"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  Kid&apos;s Name
                </label>
                <input
                  id="childName"
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g. Emma"
                  className="input-field w-full rounded-xl px-4 py-3 text-sm"
                  style={{ fontFamily: "var(--font-lato)" }}
                />
              </div>
              <div>
                <label
                  htmlFor="childAge"
                  className="block text-purple-200/80 text-sm mb-2"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  Kid&apos;s Age
                </label>
                <select
                  id="childAge"
                  value={childAge}
                  onChange={(e) => setChildAge(e.target.value)}
                  className="input-field w-full rounded-xl px-4 py-3 text-sm appearance-none"
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  <option value="" disabled style={{ background: "#0b1340" }}>Select age</option>
                  {Array.from({ length: 12 }, (_, i) => i + 2).map((age) => (
                    <option key={age} value={age} style={{ background: "#0b1340" }}>
                      {age} years old
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Theme */}
          <section className="mb-8">
            <h2
              className="text-purple-300 text-xs font-bold uppercase tracking-widest mb-4"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              ✦ Story Theme
            </h2>
            <div className="grid grid-cols-4 gap-3">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`theme-btn rounded-xl py-4 flex flex-col items-center gap-2 text-sm font-medium ${
                    theme === t.id ? "selected" : ""
                  }`}
                  style={{ fontFamily: "var(--font-lato)" }}
                >
                  <span className="text-2xl">{t.emoji}</span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Events */}
          <section className="mb-8">
            <h2
              className="text-purple-300 text-xs font-bold uppercase tracking-widest mb-4"
              style={{ fontFamily: "var(--font-lato)" }}
            >
              ✦ Events of the Day
            </h2>
            <textarea
              value={events}
              onChange={(e) => setEvents(e.target.value)}
              placeholder={`Describe what happened today — visits, adventures, funny moments, meals, who they played with…\n\ne.g. "Emma went to the park and found a caterpillar, then we had ice cream, and she drew a rainbow picture."`}
              rows={5}
              className="input-field w-full rounded-xl px-4 py-3 text-sm resize-none"
              style={{ fontFamily: "var(--font-lato)" }}
            />
          </section>

          {/* Error */}
          {error && (
            <div
              className="mb-5 px-4 py-3 rounded-xl text-sm text-red-300"
              style={{
                background: "rgba(239, 68, 68, 0.12)",
                border: "1px solid rgba(239, 68, 68, 0.25)",
                fontFamily: "var(--font-lato)",
              }}
            >
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={loading}
            className="generate-btn w-full text-white font-semibold py-4 rounded-xl text-base disabled:opacity-60 disabled:cursor-not-allowed"
            style={{ fontFamily: "var(--font-lato)" }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Weaving your story…
              </span>
            ) : (
              "✨ Generate Story"
            )}
          </button>
        </div>

        {/* Story Output */}
        {story && (
          <div className="story-card card rounded-3xl p-8 mb-10">
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-8 h-px flex-1"
                style={{ background: "linear-gradient(to right, transparent, rgba(196,181,253,0.4))" }}
              />
              <span
                className="text-amber-300/90 text-sm font-semibold uppercase tracking-widest"
                style={{ fontFamily: "var(--font-lato)" }}
              >
                Your Story
              </span>
              <div
                className="w-8 h-px flex-1"
                style={{ background: "linear-gradient(to left, transparent, rgba(196,181,253,0.4))" }}
              />
            </div>
            <p
              className="story-text"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {story}
            </p>
            <div className="mt-8 text-center text-amber-300/50 text-xl">✦ ✦ ✦</div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center text-purple-200/30 text-xs pb-4" style={{ fontFamily: "var(--font-lato)" }}>
          Sweet dreams are made of stories ✨
        </footer>
      </div>
    </main>
  );
}
