import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const enquiry = 'mailto:info@inshira.co.uk?subject=Advanced%20manufacturing%20enquiry';

const examples = [
  {
    maturity: 'Low',
    startingPoint: 'Paper records',
    record: 'Job 184 · Mill 2',
    events: [
      ['08:10', 'Machine stops for changeover'],
      ['08:14', 'Operator logs missing fixture'],
      ['08:28', 'Production resumes after 18 minutes'],
    ],
    technology: 'Smart machine monitoring',
    question: 'Where are we losing production time?',
    detail: 'A machine shop records stoppages on paper. Start with one legacy machine, capture its running and idle signals, and let operators tag the reason for each stop. Use the pattern to test whether staging tools earlier cuts waiting time.',
    measure: 'Minutes lost per changeover',
  },
  {
    maturity: 'Mid',
    startingPoint: 'Connected data',
    record: 'Batch B42 · Extrusion line 1',
    events: [
      ['10:20', 'AI flags a risk of thickness drift'],
      ['10:24', 'Operator records a sample outside tolerance'],
      ['10:31', 'Quality team links the hold to batch B42 and material lot L7'],
    ],
    technology: 'AI-driven quality control',
    question: 'Can we spot defects before we scrap a full run?',
    detail: 'An extrusion line already logs temperature, pressure and inspection results. Train an AI model on past runs to flag when thickness may drift out of tolerance. Operators check a sample and decide whether to adjust the process.',
    measure: 'Kilograms of scrap per tonne produced',
  },
  {
    maturity: 'High',
    startingPoint: 'Connected decisions',
    record: 'Order 716 · Schedule revision 4',
    events: [
      ['14:05', 'Cell 3 goes offline'],
      ['14:06', 'Digital twin predicts 20 minutes of overtime on Cell 5'],
      ['14:10', 'Shift lead approves overtime and the system records the revised route'],
    ],
    technology: 'Self-healing production schedules',
    question: 'Can the schedule recover when a machine goes offline?',
    detail: 'A digital twin tests ways to move queued jobs to available machines. The AI can reassign work within agreed limits. If recovery requires overtime or a later delivery, the shift lead decides.',
    measure: 'Time to recover, missed deliveries and overtime hours',
  },
];

const deliveryStages = [
  {
    title: 'Agree what needs to change',
    description: 'Walk the process with your team, review your systems and records, and agree what success looks like in hours, cost or quality.',
  },
  {
    title: 'Prove it on one workflow',
    description: 'Connect the data you already collect and test the change with the people who run the process. Use industrial AI where it helps answer a specific production question.',
  },
  {
    title: 'Roll out what works',
    description: 'Use the pilot results to decide what to extend. Agree who owns the new workflow and how the team will track whether the gains hold.',
  },
];

function ChangeoverPreview() {
  const [minutes, setMinutes] = useState(6);
  const weeklyChanges = 20;
  const changeoverMinutes = 18;
  const total = minutes * weeklyChanges;
  const hours = Math.floor(total / 60);
  const remainder = total % 60;
  const capacity = [
    hours > 0 && `${hours} ${hours === 1 ? 'hour' : 'hours'}`,
    (remainder > 0 || total === 0) && `${remainder} min`,
  ].filter(Boolean).join(' ');

  return (
    <section aria-labelledby="preview-title" className="rounded-3xl bg-[#103e32] p-5 text-white sm:p-8">
      <p className="font-mono text-sm text-[#a3f3ca]">Example · {weeklyChanges} changeovers at {changeoverMinutes} min each</p>
      <h2 id="preview-title" className="mt-3 font-display text-2xl font-bold">
        How much time could your line free up?
      </h2>
      <div className="my-6 grid grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: weeklyChanges }, (_, index) => (
          <div key={index} className="flex h-10 items-end overflow-hidden rounded bg-[#2d5c50]">
            <div className="w-full bg-[#86efac] motion-safe:transition-[height]" style={{ height: minutes / changeoverMinutes * 100 + '%' }} />
          </div>
        ))}
      </div>
      <label htmlFor="minutes" className="flex justify-between gap-2 text-sm">
        Minutes saved per changeover <strong>{minutes} min</strong>
      </label>
      <input
        id="minutes"
        type="range"
        min="0"
        max={changeoverMinutes}
        value={minutes}
        onChange={(event) => setMinutes(event.currentTarget.valueAsNumber)}
        className="h-10 w-full cursor-pointer accent-[#86efac]"
      />
      <output htmlFor="minutes" className="block border-t border-white/25 pt-4">
        <strong className="font-display text-4xl tracking-tight text-[#a3f3ca]">{capacity}</strong>
        <span className="mt-1 block text-sm">of capacity freed per week at {weeklyChanges} changeovers</span>
      </output>
    </section>
  );
}

function MaturityExplorer() {
  const [selected, setSelected] = useState(examples[0]);
  const reduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="examples" className="space-y-5">
      <h2 id="examples" className="scroll-mt-32 font-display text-2xl font-bold text-ink sm:text-3xl">
        Where is your factory on its digital journey?
      </h2>
      <p className="text-muted">Choose a maturity level to see what your team could track and trace.</p>
      <div role="group" aria-label="Digital maturity" className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-mint p-1.5">
        {examples.map((example) => (
          <button
            type="button"
            key={example.maturity}
            aria-pressed={selected === example}
            aria-controls="factory-example"
            onClick={() => setSelected(example)}
            className="cursor-pointer rounded-xl px-1 py-3 text-lg font-bold text-forest transition-colors hover:bg-white/60 aria-pressed:bg-forest aria-pressed:text-white"
          >
            {example.maturity}
            <span className="mt-1 hidden text-base font-normal sm:block">{example.startingPoint}</span>
          </button>
        ))}
      </div>
      <div id="factory-example" aria-live="polite" aria-atomic="true">
        <motion.div
          key={selected.maturity}
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
          className="grid gap-6 rounded-3xl border border-line bg-white/50 p-4 sm:p-7 lg:grid-cols-2 lg:gap-10"
        >
          <div className="space-y-4 self-center">
            <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-forest sm:text-4xl lg:text-5xl">{selected.technology}</h3>
            <p className="text-lg font-semibold text-ink sm:text-xl">{selected.question}</p>
            <p className="leading-relaxed text-muted">{selected.detail}</p>
            <p className="border-t border-line pt-4 text-sm text-muted">
              <strong className="block text-ink">What to measure</strong>{selected.measure}
            </p>
          </div>
          <div className="rounded-2xl bg-[#103e32] p-5 text-white sm:p-7">
            <p className="font-mono text-xs text-[#a3f3ca]">Example event history</p>
            <h4 className="mt-2 text-lg font-bold">{selected.record}</h4>
            <ol className="mt-5">
              {selected.events.map(([time, event], index) => (
                <motion.li
                  key={time}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative ml-1 border-l border-[#70b59c] pb-5 pl-5 last:border-transparent last:pb-0"
                >
                  <span aria-hidden="true" className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-[#80edb2]" />
                  <time className="block font-mono text-xs text-[#a3f3ca]">{time}</time>
                  <p className="mt-1 text-base leading-relaxed">{event}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default function AdvancedManufacturingPage() {
  return (
    <article className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-16 sm:px-6 lg:px-8">
      <header className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
        <div className="space-y-5">
          <p className="font-mono text-sm font-semibold text-forest">Advanced Manufacturing</p>
          <h1 className="max-w-4xl font-display text-4xl font-extrabold tracking-tight text-ink sm:text-6xl">
            Ready for your next digital transformation?
          </h1>
          <p className="max-w-3xl text-lg leading-relaxed text-muted">
            Let’s do it together. We work with your manufacturing team to connect production data, improve how work moves through the factory and roll out changes you can measure.
          </p>
          <a
            href={enquiry}
            className="inline-flex min-h-[46px] max-w-full items-center gap-2 rounded-xl bg-[#22C55E] px-5 py-2.5 text-sm font-bold text-[#041019] transition-colors hover:bg-[#4ADE80]"
          >
            Discuss your transformation
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a href="#examples" className="block w-fit font-semibold text-forest underline underline-offset-4">
            Explore the three factory scenarios
          </a>
        </div>
        <ChangeoverPreview />
      </header>

      <MaturityExplorer />

      <section aria-labelledby="recovery" className="space-y-5 rounded-3xl border border-line bg-mint p-6 sm:p-10">
        <p className="font-mono text-sm text-forest">High digital maturity · Industry 5.0</p>
        <h2 id="recovery" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          How a self-healing schedule works
        </h2>
        <p className="max-w-3xl text-lg leading-relaxed text-ink">
          We keep people in the loop. We use AI to strengthen your team’s skills and give them more control over production. Replacing your workforce is never the goal.
        </p>
        <dl className="grid gap-6 lg:grid-cols-3">
          <div>
            <dt className="font-bold text-forest">Harness engineering</dt>
            <dd className="mt-2 leading-relaxed text-muted">Give the AI access to live job queues and approved machines. Replay past outages in the digital twin to check that it respects tooling, staffing and quality requirements.</dd>
          </div>
          <div>
            <dt className="font-bold text-forest">Closed-loop engineering</dt>
            <dd className="mt-2 leading-relaxed text-muted">When a machine stops, simulate alternative schedules. After a change, compare actual job starts with the revised plan and flag any new delay.</dd>
          </div>
          <div>
            <dt className="font-bold text-forest">Self-healing workflows</dt>
            <dd className="mt-2 leading-relaxed text-muted">If the backup machine is still busy, try another approved route. If none meets the agreed limits, pause automatic changes and show the shift lead the trade-offs.</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="transformation-delivery" className="space-y-6">
        <h2 id="transformation-delivery" className="font-display text-2xl font-bold text-ink sm:text-3xl">
          How we work with your team
        </h2>
        <ol className="grid gap-5 md:grid-cols-3">
          {deliveryStages.map(({ title, description }) => (
            <li key={title} className="rounded-2xl border border-line bg-mint p-6">
              <h3 className="font-display text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
