import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ClipboardCheck, Timer } from 'lucide-react';

const examples = [
  {
    label: 'Bespoke assembly',
    signal: 'One custom order is ready to assemble. Another crew is still using the shared jig.',
    records: 'Match job cards to jig handover times and actual assembly starts. Check where two orders overlapped.',
    action: 'Reserve the jig by job and stage parts before handover. Compare similar orders and check whether paid overtime falls.',
    value: '£28,800', basis: '20 paid overtime hours avoided per week × £30 per hour × 48 weeks',
  },
  {
    label: 'Startup scrap',
    signal: 'The line makes scrap before the first saleable part.',
    records: 'Match weighed startup scrap to the resin grade, setup sheet and first-part checks on comparable runs.',
    action: 'Trial the setup used on a comparable lower-scrap run. Compare startup waste per changeover.',
    value: '£24,000', basis: '20 kg avoided × £3 net cost per kg × 400 changeovers',
  },
  {
    label: 'Inspection queue',
    signal: 'The order is built, but it misses the courier while waiting for a test slot.',
    records: 'Compare inspection release times with the courier cut-off. Match late releases to dedicated van invoices.',
    action: 'Prioritise inspection for orders due out that day. Track dedicated van trips across comparable weeks.',
    value: '£9,600', basis: '2 dedicated van trips avoided × £100 per trip × 48 weeks',
  },
];

export default function JobReviewWalkthrough() {
  const [selected, setSelected] = useState(0);
  const reducedMotion = useReducedMotion();
  const example = examples[selected];

  return (
    <section aria-label="What you see" className="space-y-5">
      <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">What you see</h2>
      <div className="overflow-hidden rounded-3xl border border-[#2e6757] bg-[#102e27] text-[#f3fff9] shadow-xl">
        <div className="space-y-4 border-b border-[#497464] px-5 py-5 sm:px-8">
          <h3 className="font-display text-xl font-bold">Job review walkthrough</h3>
          <div role="group" aria-label="Choose a factory example" className="flex flex-wrap gap-2">
            {examples.map(({ label }, index) => (
              <button key={label} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)}
                className="min-h-[44px] rounded-full border border-[#729b8a] px-4 py-2 text-sm font-semibold hover:bg-[#254d40] focus-visible:outline-emerald-200 aria-pressed:border-[#a3f3ca] aria-pressed:bg-[#a3f3ca] aria-pressed:text-[#102e27]">
                {label}
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite">
          <motion.div key={selected} initial={reducedMotion ? false : { opacity: 0.7, y: 8 }}
            animate={{ opacity: 1, y: 0 }} transition={{ duration: reducedMotion ? 0 : 0.24 }}
            className="grid gap-6 p-5 sm:p-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <dl className="space-y-5">
              {[
                { label: 'What stands out', detail: example.signal, Icon: Timer },
                { label: 'Records to check', detail: example.records, Icon: ClipboardCheck },
                { label: 'Change to test', detail: example.action, Icon: ArrowRight },
              ].map(({ label, detail, Icon }) => (
                <div key={label} className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 rounded-xl border border-[#42695a] bg-[#183c32] p-4">
                  <Icon size={20} aria-hidden="true" className="mt-0.5 text-[#a3f3ca]" />
                  <div>
                    <dt className="font-semibold text-[#a3f3ca]">{label}</dt>
                    <dd className="mt-1 leading-relaxed">{detail}</dd>
                  </div>
                </div>
              ))}
            </dl>
            <div className="self-start rounded-2xl bg-[#e4f4e9] p-5 text-[#102e27] sm:p-7">
              <p className="font-semibold">Potential annual cost avoided</p>
              <p className="mt-2 font-display text-4xl font-extrabold tracking-tight tabular-nums sm:text-5xl">{example.value}</p>
              <p className="mt-4 border-t border-[#91b8a5] pt-4 leading-relaxed">{example.basis}</p>
              <p className="mt-3 text-sm text-[#31574a]">Example assumptions, before trial costs. Use your own records to test the estimate.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
