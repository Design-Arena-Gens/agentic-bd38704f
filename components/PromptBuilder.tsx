"use client";

import { useMemo, useState } from "react";

type TradePhase =
  | "preparation"
  | "execution"
  | "postTrade"
  | "psychology"
  | "metrics"
  | "actionItems";

type PhaseConfig = {
  title: string;
  description: string;
  defaultEnabled: boolean;
  questions: string[];
};

const PHASES: Record<TradePhase, PhaseConfig> = {
  preparation: {
    title: "Pre-trade Preparation",
    description:
      "Clarify the market context, your edge, and the specific setup you intended to trade.",
    defaultEnabled: true,
    questions: [
      "What was the broader market narrative and key levels before entering this trade?",
      "Which playbook setup did you attempt, and did the market conditions genuinely match it?",
      "What objective criteria triggered your interest, and were they confirmed across your timeframe stack?",
      "What was the planned entry trigger, invalidation, and profit-taking logic?"
    ]
  },
  execution: {
    title: "Live Execution",
    description:
      "Assess how your actions during the trade aligned with your plan and risk parameters.",
    defaultEnabled: true,
    questions: [
      "Did you follow your entry plan precisely? If not, what influenced the deviation?",
      "How did you size the position relative to volatility and conviction? Was sizing justified?",
      "What data or price action developed after entry, and how did you respond?",
      "Were stop management and scale-in/out decisions rule-based or reactive?"
    ]
  },
  postTrade: {
    title: "Post-trade Assessment",
    description:
      "Measure the quality of the trade outcome versus the process and your statistical edge.",
    defaultEnabled: true,
    questions: [
      "Grade the trade's quality independent of P&L. Which process elements worked?",
      "Were there leading signals that suggested exiting earlier or holding longer?",
      "What did the market prove or disprove about your thesis?",
      "How does this trade impact your weekly/monthly performance metrics?"
    ]
  },
  psychology: {
    title: "Psychology & State",
    description:
      "Identify the emotional drivers at play and how they influenced decisions.",
    defaultEnabled: true,
    questions: [
      "What was your emotional state before, during, and after the trade?",
      "Which cognitive biases were most present, and how did they manifest in actions?",
      "What environmental factors (sleep, stressors, distractions) impacted execution?",
      "How aligned were your actions with your trading identity and core beliefs?"
    ]
  },
  metrics: {
    title: "Metrics & Tags",
    description:
      "Structure data points that reinforce accountability and future stats tracking.",
    defaultEnabled: true,
    questions: [
      "Tag this trade by setup, instrument, session, and volatility regime.",
      "Record R multiple, heat taken, MAE/MFE, and slippage versus plan.",
      "What screenshots or market replay timestamps should you archive?",
      "Which historical trades does this most resemble, and what were their outcomes?"
    ]
  },
  actionItems: {
    title: "Next Actions",
    description:
      "Convert observations into specific improvements for the next trading window.",
    defaultEnabled: true,
    questions: [
      "What is the single most important process tweak to implement immediately?",
      "Which checklist item must be tightened or automated?",
      "What deliberate practice or simulation will anchor the lesson?",
      "How will you measure whether the adjustment is working?"
    ]
  }
};

const tradingStyles = [
  "Day Trading",
  "Swing Trading",
  "Position Trading",
  "Options Strategies",
  "Futures Scalping",
  "Algorithmic/Quant"
] as const;

type TradingStyle = (typeof tradingStyles)[number];

const timeFrames = [
  "1-min to 15-min",
  "15-min to 1-hour",
  "1-hour to 4-hour",
  "4-hour to Daily",
  "Daily to Weekly"
] as const;

const reviewCadences = ["Daily", "Session-based", "Weekly", "Monthly"] as const;

export function PromptBuilder() {
  const [style, setStyle] = useState<TradingStyle>("Day Trading");
  const [timeFrame, setTimeFrame] = useState<(typeof timeFrames)[number]>(
    "1-min to 15-min"
  );
  const [cadence, setCadence] =
    useState<(typeof reviewCadences)[number]>("Daily");
  const [customFocus, setCustomFocus] = useState("");
  const [phases, setPhases] = useState<Record<TradePhase, boolean>>(
    () =>
      Object.entries(PHASES).reduce(
        (acc, [key, value]) => ({ ...acc, [key]: value.defaultEnabled }),
        {} as Record<TradePhase, boolean>
      )
  );

  const prompt = useMemo(() => {
    const header = [
      `Trading Journal Prompt`,
      `Style: ${style}`,
      `Primary Timeframes: ${timeFrame}`,
      `Review Cadence: ${cadence}`,
      customFocus.trim()
        ? `Special Focus: ${customFocus.trim()}`
        : "Special Focus: Reinforce statistical edge and emotional alignment."
    ].join("\n");

    const sections = (Object.keys(PHASES) as TradePhase[])
      .filter((phase) => phases[phase])
      .map((phase) => {
        const config = PHASES[phase];
        const questions = config.questions
          .map((q, index) => `${index + 1}. ${q}`)
          .join("\n");

        return `${config.title}\n${config.description}\n${questions}`;
      });

    return [header, ...sections].join("\n\n");
  }, [cadence, customFocus, phases, style, timeFrame]);

  return (
    <div className="glass fade-in mx-auto mt-10 max-w-5xl rounded-3xl px-8 py-10">
      <header className="mb-10">
        <p className="text-primary-300 text-sm uppercase tracking-[0.35em]">
          Guided Trading Debrief
        </p>
        <h1 className="text-4xl font-semibold tracking-tight text-slate-50 md:text-5xl">
          Build a journal prompt that sharpens your edge.
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">
          Configure the dimensions of your trading review and generate a
          structured journal template to reinforce clarity, discipline, and
          continuous improvement.
        </p>
      </header>

      <section className="grid gap-8 lg:grid-cols-[2fr_3fr]">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Profile</h2>
            <div className="mt-4 space-y-6">
              <Field label="Trading Style">
                <Select
                  value={style}
                  options={tradingStyles}
                  onChange={setStyle}
                />
              </Field>
              <Field label="Primary Timeframes">
                <Select
                  value={timeFrame}
                  options={timeFrames}
                  onChange={setTimeFrame}
                />
              </Field>
              <Field label="Review Cadence">
                <Select
                  value={cadence}
                  options={reviewCadences}
                  onChange={setCadence}
                />
              </Field>
              <Field label="Special Focus (optional)">
                <textarea
                  value={customFocus}
                  onChange={(event) => setCustomFocus(event.target.value)}
                  placeholder="Examples: tighten risk, identify revenge trading, refine entry alignment, improve execution speed…"
                  rows={3}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-primary-400 focus:ring-2 focus:ring-primary-500/40"
                />
              </Field>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-slate-100">Dimensions</h2>
            <p className="mt-1 text-sm text-slate-400">
              Toggle the pillars to emphasize in this review.
            </p>
            <div className="mt-4 grid gap-3">
              {(Object.keys(PHASES) as TradePhase[]).map((phase) => {
                const config = PHASES[phase];
                const enabled = phases[phase];

                return (
                  <button
                    key={phase}
                    type="button"
                    onClick={() =>
                      setPhases((prev) => ({
                        ...prev,
                        [phase]: !prev[phase]
                      }))
                    }
                    className={`rounded-xl border px-4 py-3 text-left transition ${
                      enabled
                        ? "border-primary-500/60 bg-primary-500/10 text-slate-100 shadow-lg shadow-primary-500/20"
                        : "border-slate-700 bg-slate-900/60 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    <h3 className="text-sm font-semibold">{config.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {config.description}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="flex flex-col">
          <h2 className="text-lg font-semibold text-slate-100">
            Generated Prompt
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Copy this prompt into your journal, trading log, or debrief routine.
          </p>
          <pre className="mt-4 flex-1 overflow-auto whitespace-pre-wrap rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-sm leading-relaxed text-slate-200 shadow-inner shadow-slate-950/70">
{prompt}
          </pre>
          <CopyButton content={prompt} />
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex w-full flex-col gap-2 text-sm text-slate-200">
      <span className="font-medium text-slate-300">{label}</span>
      {children}
    </label>
  );
}

function Select<T extends string>({
  value,
  options,
  onChange
}: {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <select
      value={value}
      onChange={(event) => onChange(event.target.value as T)}
      className="w-full rounded-xl border border-slate-700 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 outline-none transition focus:border-primary-400 focus:ring-2 focus:ring-primary-500/40"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}

function CopyButton({ content }: { content: string }) {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <button
      type="button"
      className="mt-6 inline-flex items-center justify-center rounded-full border border-primary-400/60 bg-primary-500/20 px-6 py-2 text-sm font-semibold text-primary-100 transition hover:border-primary-300 hover:bg-primary-500/30 hover:text-white"
      onClick={handleClick}
    >
      {copied ? "Copied!" : "Copy Prompt"}
    </button>
  );
}
