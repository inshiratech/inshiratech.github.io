import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ListOrdered, RotateCcw, ScanLine, ClipboardCheck, PoundSterling, FlaskConical } from 'lucide-react';

const steps = [
  { label: 'Identify', icon: ScanLine, title: 'Two orders. One jig.', detail: 'Both bespoke orders show as started, but one crew is waiting. Put the job cards, jig handover and actual assembly starts on one timeline.', check: 'Look for repeat overlaps across comparable shifts.' },
  { label: 'Diagnose', icon: ClipboardCheck, title: 'Ask what kept the jig occupied', detail: 'The crew can tell you whether the first job ran over, a fixture needed rework or the next kit arrived early. Each points to a different fix.', check: 'Check the pattern with the people who ran the jobs.' },
  { label: 'Prioritise', icon: ListOrdered, title: 'Which wait matters most?', detail: 'Start with the fixture that repeatedly holds up urgent orders. Ask the shift lead which change the crew can test this week.', check: 'Choose one delay the team can influence.' },
  { label: 'Quantify', icon: PoundSterling, title: 'Find the cost worth tackling', detail: 'Use payroll to see whether the wait pushes work into paid overtime. Compare the likely cost avoided with the effort to test a fix.', check: 'Track capacity freed separately from cash saved.' },
  { label: 'Improve', icon: FlaskConical, title: 'Reserve the jig before the shift', detail: 'Agree a target and review date with the shift lead. Stagger setup and stage the kits ahead of handover. Compare similar orders before and after the trial.', check: 'Check whether paid overtime fell and the queue stayed clear downstream.' },
  { label: 'Maintain', icon: RotateCcw, title: 'Can the next shift repeat it?', detail: 'Keep the booking rule and the reason for it in the handover notes. At the next review, check similar orders for renewed delays.', check: 'If overtime returns, investigate what changed before repeating the fix.' },
];

export default function ShifMethod() {
  const [selected, setSelected] = useState(0);
  const reducedMotion = useReducedMotion();
  const step = steps[selected];
  const Icon = step.icon;

  return (
    <section aria-labelledby="shif-heading" className="overflow-hidden rounded-3xl border border-[#427562] bg-[#102e27] p-5 text-[#f3fff9] sm:p-10">
      <p className="mb-3 text-sm font-semibold text-[#a3f3ca]">Continuous improvement · Illustrative example</p>
      <h2 id="shif-heading" className="max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-5xl">From a recurring delay to a lasting improvement</h2>
      <p className="mt-4 max-w-3xl leading-relaxed text-[#def1e7]">Inshira’s industrial AI connects factory records with what operators see on the line. Your team chooses the trial and checks whether the change pays off.</p>
      <div className="mt-7 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div role="group" aria-label="Choose a step in the improvement cycle" className="grid grid-cols-2 gap-2 lg:grid-cols-1">
          {steps.map(({ label, icon: StepIcon }, index) => (
            <button type="button" key={label} aria-pressed={index === selected} onClick={() => setSelected(index)}
              className="flex min-h-[48px] items-center gap-2 rounded-xl border border-[#719b88] px-3 py-2 text-left text-sm font-semibold hover:bg-[#234c3e] focus-visible:outline-white aria-pressed:border-[#a3f3ca] aria-pressed:bg-[#a3f3ca] aria-pressed:text-[#102e27]">
              <StepIcon size={18} aria-hidden="true" className="shrink-0" />{label}
            </button>
          ))}
        </div>
        <div aria-live="polite" className="overflow-hidden rounded-2xl bg-[#e4f4e9] text-[#102e27]">
          <div aria-hidden="true" className="h-1 bg-[#bdd9cc]">
            <motion.div initial={false} animate={{ width: `${(selected + 1) * 100 / steps.length}%` }} transition={{ duration: reducedMotion ? 0 : 0.3 }} className="h-full bg-[#197450]" />
          </div>
          <motion.div key={selected} initial={reducedMotion ? false : { opacity: 0.55, y: 8 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24 }} className="space-y-3 p-5 sm:p-8">
            <Icon size={26} aria-hidden="true" className="text-[#176142]" />
            <h3 className="font-display text-2xl font-bold">{step.title}</h3>
            <p className="leading-relaxed">{step.detail}</p>
            <p className="border-t border-[#91b8a5] pt-3 font-semibold">{step.check}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
