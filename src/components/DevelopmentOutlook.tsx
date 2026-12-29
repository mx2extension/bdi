"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ChartNoAxesCombined,
  TrendingUp,
} from "lucide-react";

// ======================================================
// TYPES
// ======================================================

export interface OutlookMetric {
  metric_key: string | null;
  value: string | number | null;
  prefix?: string | null;
  suffix?: string | null;
  label?: string | null;
}

// ======================================================
// DATA HELPERS
// ======================================================

function readMetric(
  metrics: OutlookMetric[],
  key: string
): number | null {
  const metric = metrics.find(
    (item) => item.metric_key === key
  );

  if (
    metric?.value === null ||
    metric?.value === undefined ||
    String(metric.value).trim() === ""
  ) {
    return null;
  }

  const value = Number(metric.value);

  return Number.isFinite(value) && value >= 0
    ? value
    : null;
}

function formatNumber(
  value: number,
  maximumFractionDigits = 0
) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits,
  }).format(value);
}

function formatInvestment(value: number | null) {
  if (value === null) {
    return "—";
  }

  if (value >= 1000) {
    return `$${formatNumber(value / 1000, 2)}B`;
  }

  return `$${formatNumber(value, 2)}M`;
}

function formatEmployment(value: number | null) {
  return value === null
    ? "—"
    : `${formatNumber(value)}+`;
}

// ======================================================
// SCROLL VISIBILITY
// ======================================================

function useScrollVisibility() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    if (
      typeof IntersectionObserver === "undefined"
    ) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

// ======================================================
// ANIMATED COUNTERS
// ======================================================

function AnimatedNumber({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const { ref, visible } = useScrollVisibility();

  const [displayValue, setDisplayValue] =
    useState(value);

  useEffect(() => {
    if (!visible) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    let animationFrame = 0;
    let startTime: number | null = null;

    const duration = 1100;

    function animate(timestamp: number) {
      if (startTime === null) {
        startTime = timestamp;
      }

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      setDisplayValue(
        value * easedProgress
      );

      if (progress < 1) {
        animationFrame =
          window.requestAnimationFrame(animate);
      }
    }

    setDisplayValue(0);

    animationFrame =
      window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationFrame);
    };
  }, [visible, value]);

  return (
    <div ref={ref}>
      <span aria-hidden="true">
        {prefix}
        {formatNumber(displayValue)}
        {suffix}
      </span>

      <span className="sr-only">
        {prefix}
        {formatNumber(value)}
        {suffix}
      </span>
    </div>
  );
}

// ======================================================
// HOMEPAGE DEVELOPMENT STATISTICS
// ======================================================

const headlineKeys = [
  "growth_ambition",
  "employment_stretch",
  "development_areas",
  "planning_horizon",
];

export function DevelopmentStats({
  metrics,
}: {
  metrics: OutlookMetric[];
}) {
  const headlineMetrics = headlineKeys
    .map((key) =>
      metrics.find(
        (metric) => metric.metric_key === key
      )
    )
    .filter(
      (metric): metric is OutlookMetric =>
        Boolean(metric)
    );

  if (headlineMetrics.length === 0) {
    return (
      <div className="border border-white/20 p-6">
        <p className="text-sm leading-relaxed text-white/75">
          Our development indicators are temporarily
          unavailable. Please explore the BDI
          development framework for further information.
        </p>
      </div>
    );
  }

  return (
    <dl className="grid grid-cols-1 gap-px border border-white/20 bg-white/15 min-[380px]:grid-cols-2 lg:grid-cols-4">
      {headlineMetrics.map((metric) => {
        const value = readMetric(
          metrics,
          metric.metric_key || ""
        );

        return (
          <div
            key={metric.metric_key}
            className="flex min-w-0 flex-col bg-[#092e22]/75 p-5 sm:p-7 lg:p-8"
          >
            <dt className="order-last mt-3 text-sm font-medium leading-relaxed text-white/75">
              {metric.label}
            </dt>

            <dd className="break-words text-[clamp(1.6rem,3vw,3rem)] font-semibold leading-tight tracking-tight text-[#F3E5AB] tabular-nums">
              {value !== null ? (
                <AnimatedNumber
                  value={value}
                  prefix={metric.prefix || ""}
                  suffix={metric.suffix || ""}
                />
              ) : (
                "—"
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

// ======================================================
// ECONOMIC GROWTH MODEL
// ======================================================

function calculateAnnualGrowth(
  cumulativeGrowth: number,
  years: number
) {
  if (years <= 0) return 0;

  return (
    Math.pow(
      1 + cumulativeGrowth / 100,
      1 / years
    ) - 1
  );
}

function calculateOutput(
  annualGrowth: number,
  year: number
) {
  return Math.pow(1 + annualGrowth, year);
}

// ======================================================
// INTERACTIVE GROWTH EXPLORER
// ======================================================

export function GrowthExplorer({
  metrics,
}: {
  metrics: OutlookMetric[];
}) {
  const { ref, visible } = useScrollVisibility();

  const horizonValue = readMetric(
    metrics,
    "planning_horizon"
  );

  const horizon =
    horizonValue !== null &&
    horizonValue >= 1 &&
    horizonValue <= 100
      ? Math.round(horizonValue)
      : null;

  const scenarioDefinitions = [
    {
      key: "growth_ambition",
      label: "Core ambition",
      color: "bg-[#7D9D86]",
    },
    {
      key: "growth_accelerated",
      label: "Accelerated scenario",
      color: "bg-[#0F4C3A]",
    },
    {
      key: "growth_transformational",
      label: "Upper stretch scenario",
      color: "bg-[#D4AF37]",
    },
  ];

  const scenarios = scenarioDefinitions
    .map((scenario) => ({
      ...scenario,
      target: readMetric(
        metrics,
        scenario.key
      ),
    }))
    .filter(
      (
        scenario
      ): scenario is typeof scenario & {
        target: number;
      } => scenario.target !== null
    );

  const [selectedScenario, setSelectedScenario] =
    useState("growth_ambition");

  const [selectedYear, setSelectedYear] =
    useState<number | null>(null);

  if (!horizon || scenarios.length === 0) {
    return (
      <div className="border border-gray-200 bg-[#EAF0E8] p-6">
        <p className="text-sm text-gray-600">
          The development outlook model is
          temporarily unavailable.
        </p>
      </div>
    );
  }

  const activeScenario =
    scenarios.find(
      (scenario) => scenario.key === selectedScenario
    ) || scenarios[0];

  const year = Math.min(
    Math.max(selectedYear ?? horizon, 0),
    horizon
  );

  const annualGrowth = calculateAnnualGrowth(
    activeScenario.target,
    horizon
  );

  const selectedOutput = calculateOutput(
    annualGrowth,
    year
  );

  const currentGrowth =
    (selectedOutput - 1) * 100;

  const maxOutput = Math.max(
    1,
    ...scenarios.map(
      (scenario) => 1 + scenario.target / 100
    )
  );

  return (
    <div
      ref={ref}
      className="border border-[#CCD6C9] bg-[#EAF0E8] p-5 sm:p-8 lg:p-10"
    >
      <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">

        {/* ===========================================
            INTERACTIVE SCENARIO
        =========================================== */}

        <div>
          <ChartNoAxesCombined
            className="mb-5 h-8 w-8 text-primary"
            strokeWidth={1.5}
          />

          <h3 className="font-serif text-2xl leading-tight text-primary-dark sm:text-3xl">
            Exploring Bauchi&apos;s economic potential
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            Explore the proposed development scenarios
            and see how sustained economic growth
            could compound across the planning period.
          </p>

          {/* SCENARIO SELECTION */}

          <div className="mt-6 space-y-2">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gray-600">
              Select a growth scenario
            </p>

            {scenarios.map((scenario) => (
              <button
                key={scenario.key}
                type="button"
                onClick={() =>
                  setSelectedScenario(scenario.key)
                }
                aria-pressed={
                  activeScenario.key === scenario.key
                }
                className={`flex w-full items-center justify-between gap-3 border px-4 py-3 text-left text-xs font-medium transition-colors sm:text-sm ${
                  activeScenario.key === scenario.key
                    ? "border-primary bg-primary text-white"
                    : "border-[#CCD6C9] bg-white/50 text-primary-dark hover:border-primary"
                }`}
              >
                <span>{scenario.label}</span>

                <span className="font-semibold tabular-nums">
                  {formatNumber(scenario.target)}%
                </span>
              </button>
            ))}
          </div>

          {/* YEAR CONTROL */}

          <div className="mt-7">
            <div className="mb-4 flex items-center justify-between gap-3">
              <label
                htmlFor="outlook-year"
                className="text-sm font-semibold text-primary-dark"
              >
                Development year
              </label>

              <span className="border border-primary/20 bg-white/70 px-3 py-1.5 text-xs font-semibold text-primary">
                Year {year} of {horizon}
              </span>
            </div>

            <input
              id="outlook-year"
              type="range"
              min={0}
              max={horizon}
              step={1}
              value={year}
              onChange={(event) =>
                setSelectedYear(
                  Number(event.target.value)
                )
              }
              className="w-full cursor-pointer accent-[#0F4C3A]"
            />

            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>Starting point</span>
              <span>{horizon} years</span>
            </div>
          </div>

          {/* LIVE RESULT */}

          <div className="mt-7 border-l-4 border-[#D4AF37] pl-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              Illustrative cumulative growth
            </p>

            <p className="mt-2 font-serif text-4xl font-semibold leading-tight text-primary-dark tabular-nums sm:text-5xl">
              {formatNumber(currentGrowth, 1)}%
            </p>

            <p className="mt-2 text-sm font-medium text-primary-dark">
              {formatNumber(selectedOutput, 2)} times
              the starting economic output
            </p>

            <p className="mt-3 text-xs leading-relaxed text-gray-600">
              This scenario requires an average
              annual real growth rate of{" "}
              <strong>
                {formatNumber(
                  annualGrowth * 100,
                  2
                )}
                %
              </strong>
              {" "}throughout the full planning horizon.
            </p>
          </div>
        </div>

        {/* ===========================================
            DYNAMIC COMPARISON MODEL
        =========================================== */}

        <div>
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h4 className="font-serif text-xl font-semibold text-primary-dark">
                Economic expansion scenarios
              </h4>

              <p className="mt-2 text-xs leading-relaxed text-gray-600">
                Comparative economic output in year {year}.
                The starting economy is represented as 1×.
              </p>
            </div>

            <TrendingUp
              className="h-6 w-6 shrink-0 text-primary"
              strokeWidth={1.5}
            />
          </div>

          <div className="space-y-7 border-t border-[#CCD6C9] pt-6">

            {/* STARTING ECONOMY */}

            <div>
              <div className="mb-2 flex justify-between gap-3">
                <span className="text-sm text-gray-600">
                  Starting economic output
                </span>

                <span className="text-sm font-semibold text-primary-dark">
                  1×
                </span>
              </div>

              <div className="h-4 bg-white/80">
                <div
                  aria-hidden="true"
                  className="h-full bg-[#A6B4A8] transition-[width] duration-700 motion-reduce:transition-none"
                  style={{
                    width: visible
                      ? `${100 / maxOutput}%`
                      : "0%",
                  }}
                />
              </div>
            </div>

            {/* DEVELOPMENT SCENARIOS */}

            {scenarios.map((scenario) => {
              const rate =
                calculateAnnualGrowth(
                  scenario.target,
                  horizon
                );

              const output =
                calculateOutput(rate, year);

              const growth =
                (output - 1) * 100;

              const barWidth = Math.min(
                (output / maxOutput) * 100,
                100
              );

              const isActive =
                activeScenario.key === scenario.key;

              return (
                <div
                  key={scenario.key}
                  className={
                    isActive
                      ? "border-l-2 border-primary pl-3"
                      : "pl-3"
                  }
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-primary-dark">
                      {scenario.label}
                    </p>

                    <span className="text-sm font-semibold text-primary-dark tabular-nums">
                      {formatNumber(output, 2)}×
                    </span>
                  </div>

                  <div className="h-4 bg-white/80">
                    <div
                      aria-hidden="true"
                      className={`h-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${scenario.color}`}
                      style={{
                        width: visible
                          ? `${barWidth}%`
                          : "0%",
                      }}
                    />
                  </div>

                  <div className="mt-2 flex flex-wrap justify-between gap-2 text-xs text-gray-600">
                    <span>
                      {formatNumber(growth, 1)}%
                      cumulative growth
                    </span>

                    <span>
                      {formatNumber(rate * 100, 2)}%
                      annual real growth
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* METHODOLOGY */}

          <details className="mt-8 border-t border-[#CCD6C9] pt-5">
            <summary className="cursor-pointer text-sm font-semibold text-primary">
              About these scenarios
            </summary>

            <div className="mt-4 space-y-3 text-xs leading-[1.85] text-gray-600">
              <p>
                The model assumes a constant compound
                annual real growth rate throughout the
                selected planning horizon.
              </p>

              <p>
                For each scenario, the required annual
                growth rate is calculated from the
                cumulative growth ambition and the
                number of development years.
              </p>

              <p>
                Economic output is then represented
                as a multiple of the starting economy,
                without assuming an unverified monetary
                GDP baseline.
              </p>

              <p>
                These are illustrative planning scenarios,
                not independently validated forecasts
                of Bauchi State GDP. The assumed growth
                rates are exceptionally ambitious and
                depend on conditions beyond the control
                of BDI alone.
              </p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}

// ======================================================
// INVESTMENT AND EMPLOYMENT TARGETS
// ======================================================

export function PlanningAmbitions({
  metrics,
}: {
  metrics: OutlookMetric[];
}) {
  const initialInvestment = readMetric(
    metrics,
    "investment_initial_millions"
  );

  const stretchInvestment = readMetric(
    metrics,
    "investment_stretch_millions"
  );

  const initialEmployment = readMetric(
    metrics,
    "employment_initial"
  );

  const stretchEmployment = readMetric(
    metrics,
    "employment_stretch"
  );

  const developmentAreas = readMetric(
    metrics,
    "development_areas"
  );

  const developmentPhases = readMetric(
    metrics,
    "development_phases"
  );

  const horizon = readMetric(
    metrics,
    "planning_horizon"
  );

  const rows = [
    {
      label: "Investment mobilisation",
      initial: formatInvestment(initialInvestment),
      stretch: formatInvestment(stretchInvestment),
    },
    {
      label: "Employment opportunities",
      initial: formatEmployment(initialEmployment),
      stretch: formatEmployment(stretchEmployment),
    },
    {
      label: "Strategic development areas",
      initial:
        developmentAreas === null
          ? "—"
          : formatNumber(developmentAreas),
      stretch:
        developmentAreas === null
          ? "—"
          : formatNumber(developmentAreas),
    },
    {
      label: "Development framework",
      initial:
        developmentPhases === null
          ? "—"
          : `${formatNumber(developmentPhases)} phases`,
      stretch:
        developmentPhases === null
          ? "—"
          : `${formatNumber(developmentPhases)} phases`,
    },
    {
      label: "Planning horizon",
      initial:
        horizon === null
          ? "—"
          : `${formatNumber(horizon)} years`,
      stretch:
        horizon === null
          ? "—"
          : `${formatNumber(horizon)} years`,
    },
  ];

  return (
    <div>
      <div className="overflow-x-auto border border-gray-200 bg-[#fdfbf6]">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-primary-dark text-white">
            <tr>
              <th className="p-4 font-medium">
                Development indicator
              </th>

              <th className="p-4 font-medium">
                Initial ambition
              </th>

              <th className="p-4 font-medium text-[#F3E5AB]">
                Stretch ambition
              </th>
            </tr>
          </thead>

          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-gray-200 last:border-b-0"
              >
                <th className="p-4 font-medium text-gray-700">
                  {row.label}
                </th>

                <td className="p-4 text-gray-600 tabular-nums">
                  {row.initial}
                </td>

                <td className="p-4 font-semibold text-primary tabular-nums">
                  {row.stretch}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-xs leading-relaxed text-gray-600">
        These are proposed development and investment
        mobilisation ambitions. They do not represent
        secured funding, confirmed investments or jobs
        already created.
      </p>
    </div>
  );
}