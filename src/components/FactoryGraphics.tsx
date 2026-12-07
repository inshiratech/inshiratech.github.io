import type { ReactNode } from 'react';
import { Activity, Clock, Boxes, Zap, RotateCcw, ClipboardList, Users, FlaskConical } from 'lucide-react';

function Graphic({ title, description, diagnostic = false, children }: { title: string; description: string; diagnostic?: boolean; children: ReactNode }) {
  return <figure aria-label={description} className="space-y-5 rounded-2xl border border-emerald-400/40 bg-[#081526] p-5 text-white sm:p-7">
    <figcaption className="text-xl font-bold">{title}</figcaption>
    {children}
    <p className="text-base text-emerald-300">Illustrative example, not a customer result{diagnostic && '. Illustrative diagnostic output, not a customer report.'}</p>
  </figure>;
}

const tile = 'rounded-lg border border-emerald-400/50 bg-[#10243a] p-3 text-base';

export function JobFlow() {
  return <Graphic title="Follow a job through the factory" description="Job flows through Stage, Delay, Cost and Fix first. Delays include waiting, changeover and inspection. Cost is shown in hours and pounds a year.">
    <ol className="grid gap-3 lg:grid-cols-5">
      {['Job', 'Stage', 'Delay', 'Cost', 'Fix first'].map((label, index) =>
        <li key={label} className={tile}><strong>{label}</strong>
          {index < 4 && <span aria-hidden="true" className="float-right text-emerald-300"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>}
          {label === 'Delay' && <p>Waiting, changeover, inspection</p>}
          {label === 'Cost' && <p>Hours and pounds a year</p>}
        </li>)}
    </ol>
  </Graphic>;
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
  return <Graphic title="Small losses add up" description="Thirty minutes per day adds up to two and a half hours per five-day week and 125 hours over 250 working days.">
    <ol className="grid gap-3 sm:grid-cols-3">
      {['Day · 30 minutes', 'Five-day week · 2½ hours', 'Year · 125 hours over 250 working days'].map(label => <li key={label} className={tile}>{label}</li>)}
    </ol>
  </Graphic>;
}

export function DiagnosticGraphic() {
  return <Graphic title="What a ranked diagnostic looks like" description="Ranked diagnostic lists the biggest, second and third losses with annual cost, and highlights the biggest loss to fix first." diagnostic>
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
