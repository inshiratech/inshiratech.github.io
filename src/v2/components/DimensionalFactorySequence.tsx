import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export interface FactoryStation {
  id: string;
  label: string;
  insight: string;
  recordSource: string;
  floorAction: string;
  x: number;
  y: number;
  height: number;
}

const STATIONS: FactoryStation[] = [
  {
    id: 'job',
    label: 'Job',
    insight: 'Start with a job record and its planned start time.',
    recordSource: 'Works order, planned schedule, job card',
    floorAction: 'Anchor the timeline to when the line was expected to begin cutting or running.',
    x: 112,
    y: 196,
    height: 36,
  },
  {
    id: 'stage',
    label: 'Stage',
    insight: 'Follow the order from one operation to the next.',
    recordSource: 'Routing steps, machine finish timestamps',
    floorAction: 'Track handoffs between setup, machining, curing, and final test without guesswork.',
    x: 244,
    y: 162,
    height: 46,
  },
  {
    id: 'delay',
    label: 'Delay',
    insight: 'Find where time went: waiting, changeover or inspection.',
    recordSource: 'Shift notes, setup sheets, operator logs',
    floorAction: 'Separate machine breakdowns from avoidable waits between jobs and approvals.',
    x: 378,
    y: 128,
    height: 58,
  },
  {
    id: 'cost',
    label: 'Cost',
    insight: 'Calculate hours lost a year. Use actual costs to estimate the value in pounds.',
    recordSource: 'Repeat job history, material issue & overtime logs',
    floorAction: 'Keep hours freed separate from cash savings unless overtime or demand changes.',
    x: 512,
    y: 164,
    height: 44,
  },
  {
    id: 'fix-first',
    label: 'Fix first',
    insight: 'Choose one change with the shift team and compare the next similar runs.',
    recordSource: 'Before/after comparable runs, same product & crew',
    floorAction: 'Test one practical adjustment on the floor and verify whether the gain holds.',
    x: 646,
    y: 198,
    height: 54,
  },
];

export default function DimensionalFactorySequence() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReduced = useReducedMotion();
  const activeStation = STATIONS[activeIndex];
  const cameraOffset = Math.max(0, Math.min(160, activeStation.x - 300));
  const focusedView = `${cameraOffset} 0 600 285`;

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = STATIONS.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: (index + 1) % STATIONS.length,
      ArrowDown: (index + 1) % STATIONS.length,
      ArrowLeft: (index + last) % STATIONS.length,
      ArrowUp: (index + last) % STATIONS.length,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    setActiveIndex(next);
    document.getElementById(`station-tab-${STATIONS[next].id}`)?.focus();
  };

  return (
    <section
      aria-labelledby="dimensional-sequence-heading"
      className="rounded-3xl border border-slate-800 bg-[#0A1628] p-6 sm:p-10"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-end">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold tracking-wide text-[#4ADE80]">
            Interactive sequence · Records you already keep
          </p>
          <h2
            id="dimensional-sequence-heading"
            className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Follow a job through the factory
          </h2>
        </div>
        <p className="max-w-md text-sm text-slate-300">
          Select any station in the line, or use the arrow keys, to see how existing job sheets and shift notes turn into one practical fix.
        </p>
      </div>

      {/* Station selector rail */}
      <div
        role="tablist"
        aria-label="Factory sequence stations"
        className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5"
      >
        {STATIONS.map((station, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={station.id}
              type="button"
              role="tab"
              id={`station-tab-${station.id}`}
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              aria-controls={`station-panel-${station.id}`}
              onClick={() => setActiveIndex(idx)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              className={`flex min-h-[44px] items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition-colors ${
                isActive
                  ? 'border-[#22C55E] bg-[#22C55E] text-[#041019]'
                  : 'border-slate-800 bg-[#060E1A] text-slate-200 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span className="truncate">{station.label}</span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-[#041019]/80' : 'text-slate-400'
                }`}
              >
                0{idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dimensional isometric SVG stage */}
      <div className="v2-factory-deck mx-auto mt-5 w-full max-w-[44rem] overflow-hidden rounded-2xl border border-slate-800/90 bg-[#060E1A] p-2 sm:p-3">
        <motion.svg
          viewBox="0 0 760 285"
          initial={false}
          animate={{ viewBox: prefersReduced ? "0 0 760 285" : focusedView }}
          transition={{ duration: prefersReduced ? 0 : 0.42, ease: "easeInOut" }}
          className="aspect-[600/285] w-full select-none"
          role="img"
          aria-label={`Dimensional factory diagram highlighting ${activeStation.label}`}
        >
          <defs>
            <linearGradient id="deckGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E223D" />
              <stop offset="100%" stopColor="#071222" />
            </linearGradient>
            <linearGradient id="activeTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#86EFAC" />
              <stop offset="100%" stopColor="#22C55E" />
            </linearGradient>
            <linearGradient id="activeLeft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22C55E" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>
            <linearGradient id="activeRight" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16A34A" />
              <stop offset="100%" stopColor="#0E5329" />
            </linearGradient>
          </defs>

          {/* Architectural isometric floor deck */}
          <polygon
            points="36,162 378,42 724,162 378,272"
            fill="url(#deckGrad)"
            stroke="#1E3A5F"
            strokeWidth="1.2"
          />
          {/* Subtle floor grid lines */}
          <line x1="122" y1="132" x2="464" y2="244" stroke="#152B49" strokeWidth="1" />
          <line x1="208" y1="102" x2="550" y2="214" stroke="#152B49" strokeWidth="1" />
          <line x1="294" y1="72" x2="636" y2="184" stroke="#152B49" strokeWidth="1" />

          {/* Connecting process flow path */}
          <polyline
            points={STATIONS.map((s) => `${s.x},${s.y}`).join(' ')}
            fill="none"
            stroke="#1E3A5F"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points={STATIONS.slice(0, activeIndex + 1)
              .map((s) => `${s.x},${s.y}`)
              .join(' ')}
            fill="none"
            stroke="#4ADE80"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={prefersReduced ? '' : 'animate-flow-dash'}
          />

          {/* Isometric station blocks */}
          {STATIONS.map((station, idx) => {
            const isSelected = idx === activeIndex;
            const isPassed = idx <= activeIndex;
            const h = station.height;
            const w = 38;
            const d = 19;

            return (
              <g
                key={station.id}
                transform={`translate(${station.x}, ${station.y})`}
                onClick={() => setActiveIndex(idx)}
                style={{ cursor: 'pointer' }}
              >
                {/* Ground shadow */}
                <polygon
                  points={`-${w + 4},4 0,${d + 6} ${w + 4},4 0,-${d - 2}`}
                  fill="#030710"
                  opacity="0.7"
                />

                <motion.g initial={false} animate={{ y: isSelected && !prefersReduced ? -9 : 0 }}
                  transition={{ duration: prefersReduced ? 0 : 0.25 }}>
                {/* Left extruded face */}
                <polygon
                  points={`-${w},0 0,${d} 0,${d - h} -${w},-${h}`}
                  fill={isSelected ? 'url(#activeLeft)' : isPassed ? '#215c4b' : '#0D1E35'}
                  stroke={isSelected ? '#86EFAC' : '#264468'}
                  strokeWidth="1"
                />
                {/* Right extruded face */}
                <polygon
                  points={`0,${d} ${w},0 ${w},-${h} 0,${d - h}`}
                  fill={isSelected ? 'url(#activeRight)' : isPassed ? '#154336' : '#091628'}
                  stroke={isSelected ? '#4ADE80' : '#1E3858'}
                  strokeWidth="1"
                />
                {/* Top isometric face */}
                <polygon
                  points={`-${w},-${h} 0,-${h + d} ${w},-${h} 0,${d - h}`}
                  fill={isSelected ? 'url(#activeTop)' : isPassed ? '#327961' : '#285a4d'}
                  stroke={isSelected ? '#DCFCE7' : '#325680'}
                  strokeWidth="1.2"
                />

                {/* Station index marker */}
                <text
                  x="0"
                  y={-h + 3}
                  textAnchor="middle"
                  className="font-mono text-[11px] font-bold"
                  fill={isSelected ? '#041019' : '#CBD5E1'}
                >
                  0{idx + 1}
                </text>

                </motion.g>
                {/* Base label */}
                <text
                  x="0"
                  y={d + 22}
                  textAnchor="middle"
                  className="font-display text-[13px] font-bold"
                  fill={isSelected ? '#4ADE80' : '#94A3B8'}
                >
                  {station.label}
                </text>
              </g>
            );
          })}
        </motion.svg>
      </div>

      {/* Single practical insight panel */}
      <div
        id={`station-panel-${activeStation.id}`}
        role="tabpanel"
        aria-labelledby={`station-tab-${activeStation.id}`}
        aria-live="polite"
        className="mt-6 rounded-2xl border border-[#22C55E]/35 bg-[#060E1A] p-6"
      >
        <motion.div
          key={activeStation.id}
          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
          className="grid gap-6 lg:grid-cols-12 lg:items-center"
        >
          <div className="space-y-2 lg:col-span-6">
            <p className="font-mono text-xs font-semibold text-[#4ADE80]">
              Station 0{activeIndex + 1} · {activeStation.label}
            </p>
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              {activeStation.insight}
            </h3>
          </div>
          <div className="grid gap-4 border-t border-slate-800 pt-4 sm:grid-cols-2 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <p className="text-xs font-semibold text-slate-400">Records used</p>
              <p className="mt-1 text-sm text-slate-200">{activeStation.recordSource}</p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-400">Practical check</p>
              <p className="mt-1 text-sm text-slate-200">{activeStation.floorAction}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
