import { useState, type ReactNode } from 'react';
import { Activity, Clock, Boxes, Zap, RotateCcw, ClipboardList, Users, FlaskConical } from 'lucide-react';

function Graphic({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return <figure aria-label={description} className="space-y-5 rounded-2xl border border-emerald-400/40 bg-[#081526] p-5 text-white sm:p-7">
    <figcaption className="text-xl font-bold">{title}</figcaption>
    {children}
  </figure>;
}

const tile = 'rounded-lg border border-emerald-400/50 bg-[#10243a] p-3 text-base';

export function Journey({ title, steps }: { title: string; steps: [string, string][] }) {
  const [active, setActive] = useState(0);
  return <section className="inshira-hero space-y-6">
    <h2 className="font-display text-3xl font-semibold sm:text-5xl">{title}</h2>
    <div role="group" aria-label={title} className="flex flex-wrap gap-2">
      {steps.map(([label], index) => <button type="button" key={label} aria-pressed={active === index}
        className="min-h-11 rounded-full border border-[#42786d] px-4 py-2 aria-pressed:bg-[#103f35] aria-pressed:text-white"
        onClick={() => setActive(index)}>{label}</button>)}
    </div>
    <div aria-live="polite" className="rounded-2xl bg-gradient-to-br from-[#226353] to-[#082b28] p-6 text-white">
      <div key={active} className="motion-safe:animate-reveal">
        <h3 className="text-2xl font-semibold">{steps[active][0]}</h3>
        <div className="mt-2 text-lg">{steps[active][1]}</div>
      </div>
    </div>
  </section>;
}

export function JobFlow() {
  return <Journey title="Follow a job through the factory" steps={[
    ['Job', 'Start with a job record and its planned start time.'],
    ['Stage', 'Follow the order from one operation to the next.'],
    ['Delay', 'Find where time went: waiting, changeover or inspection.'],
    ['Cost', 'Calculate hours lost a year. Use actual costs to estimate the value in pounds.'],
    ['Fix first', 'Choose one change with the shift team and compare the next similar runs.'],
  ]} />;
}

export function LossIcons() {
  const losses = [['Stopped machines', Activity], ['Jobs stuck waiting', Clock], ['Scrap and rework', RotateCcw], ['Too much stock', Boxes], ['Energy waste', Zap]] as const;
  return <Graphic title="Five places to look for losses" description="Five icons show stopped machines, jobs stuck waiting, scrap and rework, too much stock, and energy waste.">
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      {losses.map(([label, Icon]) => <li className={tile} key={label}><Icon aria-hidden="true" className="mb-2 text-emerald-300" />{label}</li>)}
    </ul>
  </Graphic>;
}

export function LossTimeline() {
  const [minutes, setMinutes] = useState(30);
  const periods = [['Day', 1], ['Five-day week', 5], ['250 working days', 250]] as const;
  return <Graphic title="Small losses add up" description="Adjust the delay to see the hours lost across a day, week and year.">
    <label className="grid gap-3 text-lg">Minutes lost per day: {minutes}
      <input className="w-full accent-emerald-400" type="range" min={0} max={120} value={minutes} onChange={event => setMinutes(Number(event.target.value))} />
    </label>
    <div className="grid gap-4" aria-live="polite">
      {periods.map(([label, days]) => {
        const hours = minutes * days / 60;
        return <div key={label}>
          <div className="flex justify-between gap-2"><span>{label}</span><strong>{hours.toLocaleString('en-GB', { maximumFractionDigits: 2 })} h</strong></div>
          <div aria-hidden="true" className="mt-2 h-3 overflow-hidden rounded-full bg-slate-700">
            <div className="h-full bg-emerald-400 motion-safe:transition-[width]" style={{ width: `${hours / 5}%` }} />
          </div>
        </div>;
      })}
    </div>
  </Graphic>;
}

export function DiagnosticGraphic() {
  return <Graphic title="What a ranked diagnostic looks like" description="Ranked diagnostic lists the biggest, second and third losses with annual cost, and highlights the biggest loss to fix first.">
    <ol className="list-inside list-decimal space-y-3">
      {['Biggest loss · Cost a year · Fix first', 'Second loss · Cost a year', 'Third loss · Cost a year'].map(label => <li key={label} className={tile}>{label}</li>)}
    </ol>
  </Graphic>;
}

export function ProcessGraphic() {
  const steps = [['Follow the job', ClipboardList], ['Check with shift team', Users], ['Test a change', FlaskConical]] as const;
  return <Graphic title="How it works" description="Follow the job, check with the shift team and test a change. The path is diagnostic, paid pilot and annual subscription.">
    <ol className="grid gap-3 sm:grid-cols-3">
      {steps.map(([label, Icon]) => <li key={label} className={tile}><Icon aria-hidden="true" className="mb-2 text-emerald-300" />{label}</li>)}
    </ol>
    <p className="font-semibold text-emerald-300">Diagnostic → Paid pilot → Annual subscription</p>
  </Graphic>;
}
