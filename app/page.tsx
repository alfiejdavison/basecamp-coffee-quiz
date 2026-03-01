"use client";

import { useState } from "react";

const personalities = {
  "Bold Adventurer": {
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "🏔️",
  },
  "Sweet Enthusiast": {
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter",
    emoji: "🍰",
  },
  "Health Nut": {
    coffee: "Oat Milk Americano",
    tagline: "Wellness in every sip",
    emoji: "🌿",
  },
  "Zen Minimalist": {
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    emoji: "☁️",
  },
};

const questions = [
  {
    text: "What does your ideal weekend morning look like?",
    options: [
      { emoji: "🏔️", text: "Out the door early for a hike or adventure", personality: "Bold Adventurer" },
      { emoji: "🍰", text: "Brunch with friends, something indulgent", personality: "Sweet Enthusiast" },
      { emoji: "🧘", text: "Yoga, farmers market, feeling fresh", personality: "Health Nut" },
      { emoji: "☁️", text: "Quiet, minimal, just me and my thoughts", personality: "Zen Minimalist" },
    ],
  },
  {
    text: "How do you take your holidays?",
    options: [
      { emoji: "🌋", text: "Last-minute trip somewhere intense", personality: "Bold Adventurer" },
      { emoji: "🏖️", text: "All-inclusive, cocktails, zero stress", personality: "Sweet Enthusiast" },
      { emoji: "🚴", text: "Active trip - cycling, hiking, wellness retreat", personality: "Health Nut" },
      { emoji: "🏯", text: "Slow travel, one place, going deep", personality: "Zen Minimalist" },
    ],
  },
  {
    text: "What's your relationship with your phone?",
    options: [
      { emoji: "📸", text: "Always out capturing the moment", personality: "Bold Adventurer" },
      { emoji: "💬", text: "Constantly texting, love staying connected", personality: "Sweet Enthusiast" },
      { emoji: "📵", text: "App limits set, trying to be intentional", personality: "Health Nut" },
      { emoji: "🔕", text: "On silent, check it when I want to", personality: "Zen Minimalist" },
    ],
  },
  {
    text: "Pick your ideal Friday night:",
    options: [
      { emoji: "🎤", text: "Spontaneous plans, wherever the night takes us", personality: "Bold Adventurer" },
      { emoji: "🍷", text: "Dinner party, good food, good people", personality: "Sweet Enthusiast" },
      { emoji: "🏃", text: "Early night so I can crush tomorrow's workout", personality: "Health Nut" },
      { emoji: "📖", text: "Home, candle lit, deeply unbothered", personality: "Zen Minimalist" },
    ],
  },
  {
    text: "What's your approach to trying new things?",
    options: [
      { emoji: "🚀", text: "First in line, always", personality: "Bold Adventurer" },
      { emoji: "🎁", text: "Yes if it sounds fun and rewarding", personality: "Sweet Enthusiast" },
      { emoji: "🔍", text: "Research it thoroughly first", personality: "Health Nut" },
      { emoji: "🌿", text: "Only if it genuinely resonates with me", personality: "Zen Minimalist" },
    ],
  },
];

function calculateResult(answers: string[]): string {
  const tally: Record<string, number> = {};
  for (const a of answers) {
    tally[a] = (tally[a] ?? 0) + 1;
  }
  const max = Math.max(...Object.values(tally));
  const winners = Object.keys(tally)
    .filter((k) => tally[k] === max)
    .sort();
  return winners[0];
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  function handleAnswer(personality: string) {
    const newAnswers = [...answers, personality];
    if (currentQuestion === questions.length - 1) {
      setAnswers(newAnswers);
      setResult(calculateResult(newAnswers));
    } else {
      setAnswers(newAnswers);
      setCurrentQuestion(currentQuestion + 1);
    }
  }

  function reset() {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
    setResult(null);
  }

  // Intro screen
  if (!started) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "var(--bg)" }}
      >
        <div
          className="w-full max-w-lg p-10 text-center"
          style={{
            background: "var(--card)",
            borderRadius: "20px",
            boxShadow: "0 4px 24px rgba(176, 125, 74, 0.12)",
          }}
        >
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "var(--accent)" }}
          >
            Basecamp Coffee
          </p>
          <h1
            className="text-4xl font-bold mb-4 leading-tight"
            style={{ fontFamily: "Lora, serif", color: "var(--text)" }}
          >
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-lg mb-8" style={{ color: "var(--muted)" }}>
            Answer 5 quick questions and discover your perfect Basecamp Coffee match.
          </p>
          <button
            onClick={() => setStarted(true)}
            className="px-8 py-3 text-white font-semibold transition-opacity hover:opacity-90"
            style={{ background: "var(--accent)", borderRadius: "999px" }}
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Result screen
  if (result) {
    const p = personalities[result as keyof typeof personalities];
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ background: "var(--bg)" }}
      >
        <div
          className="w-full max-w-lg p-10 text-center"
          style={{
            background: "var(--card)",
            borderRadius: "20px",
            boxShadow: "0 4px 24px rgba(176, 125, 74, 0.12)",
          }}
        >
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "var(--accent)" }}
          >
            Your Result
          </p>
          <div className="text-5xl mb-4">{p.emoji}</div>
          <h2
            className="text-3xl font-bold mb-2"
            style={{ fontFamily: "Lora, serif", color: "var(--text)" }}
          >
            {result}
          </h2>
          <p className="text-lg italic mb-6" style={{ color: "var(--muted)" }}>
            &ldquo;{p.tagline}&rdquo;
          </p>
          <div
            className="py-4 px-6 my-4 rounded-[12px]"
            style={{ background: "#f0e6d6", border: "1.5px solid var(--border)" }}
          >
            <p
              className="text-xs uppercase tracking-widest font-semibold mb-1"
              style={{ color: "var(--muted)" }}
            >
              Your Coffee
            </p>
            <p
              className="text-2xl font-bold"
              style={{ fontFamily: "Lora, serif", color: "var(--accent)" }}
            >
              {p.coffee}
            </p>
          </div>
          <p className="mb-8 mt-4" style={{ color: "var(--muted)" }}>
            Ask your barista for this one next time you&apos;re in. ☕
          </p>
          <button
            onClick={reset}
            className="px-6 py-2.5 font-semibold rounded-full border-2 transition-opacity hover:opacity-70"
            style={{
              borderColor: "var(--accent)",
              color: "var(--accent)",
              background: "transparent",
            }}
          >
            Take it again
          </button>
        </div>
      </div>
    );
  }

  // Question screen
  const q = questions[currentQuestion];
  const progress = (currentQuestion / questions.length) * 100;

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "var(--bg)" }}
    >
      <div
        className="w-full max-w-lg p-8"
        style={{
          background: "var(--card)",
          borderRadius: "20px",
          boxShadow: "0 4px 24px rgba(176, 125, 74, 0.12)",
        }}
      >
        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm mb-2" style={{ color: "var(--muted)" }}>
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>
          <div className="h-2 rounded-full" style={{ background: "var(--border)" }}>
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%`, background: "var(--accent)" }}
            />
          </div>
        </div>

        {/* Question */}
        <h2
          className="text-2xl font-bold mb-6"
          style={{ fontFamily: "Lora, serif", color: "var(--text)" }}
        >
          {q.text}
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {q.options.map((option) => (
            <button
              key={option.personality}
              onClick={() => handleAnswer(option.personality)}
              className="flex items-center gap-3 text-left px-5 py-4 border-2 rounded-[12px] transition-all duration-150 font-medium"
              style={{
                borderColor: "var(--border)",
                color: "var(--text)",
                background: "var(--card)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--accent)";
                (e.currentTarget as HTMLButtonElement).style.background = "#fdf5ec";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                (e.currentTarget as HTMLButtonElement).style.background = "var(--card)";
              }}
            >
              <span className="text-2xl">{option.emoji}</span>
              <span>{option.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
