import { useState } from 'react';
import { ArrowUpRight, ScanEye, Timer, Scissors, PackageCheck, Map, Wrench, PauseCircle, Zap, Fuel, Boxes, CalendarClock, TrendingUp, Truck, ShieldCheck, Users, ClipboardCheck, Leaf, MessageCircle, ScanText, Sunrise, Bell, Scale, FolderCheck, Activity, Route, Landmark, FileCheck, Plus } from 'lucide-react';

const groups = [
  ['Production floor', [
    ['Hidden Loss Finder', 'Where does margin disappear?', 'Trace one product through the factory and rank the three largest losses by estimated cost.', 'Three to six months of production, stores and dispatch records.'],
    ['Defect Spotter', 'Which faults slip through packing?', 'Flag suspect stitching, seals or labels for inspection and group recurring faults by line.', 'A clear camera view and examples of acceptable and faulty pieces.'],
    ['Slow Point Finder', 'Which station holds up the line?', 'Compare output between stations and suggest where to test a change in staffing or workload.', 'Line layout and output by section.'],
    ['Material Waste Tracker', 'Where did the missing material go?', 'Reconcile inputs, finished goods and offcuts to estimate waste by product and stage.', 'Material issues, batch sheets and finished quantities.'],
    ['Automatic Output Counter', 'How many cartons left the line this hour?', 'Count units as they pass a camera and show hourly totals by line.', 'A camera view of the end of the line.'],
  ]],
  ['Machines and energy', [
    ['Breakdown Early Warning', 'Which machines need attention first?', 'Rank machines for inspection using past failures and time since service.', 'A year of breakdown logs, service dates and running hours.'],
    ['Idle Machine Tracker', 'Why are machines standing still?', 'Separate running time from waiting time and match stops with recorded reasons.', 'Machine logs or power readings and shift notes.'],
    ['Electricity Bill Cutter', 'Why did the bill rise when output stayed flat?', 'Compare electricity use with production and estimate savings from shifting loads.', 'A year of bills, production totals and available meter readings.'],
    ['Gas, Diesel and Boiler Watch', 'Which shifts use unusually high amounts of fuel?', 'Compare fuel per unit across similar runs and flag exceptions for investigation.', 'Fuel issues, generator logs, boiler readings and output.'],
  ]],
  ['Stock and delivery', [
    ['Smart Stock Planner', 'What should we reorder this week?', 'Estimate reorder quantities and flag slow-moving stock.', 'Stock balances, usage and supplier lead times.'],
    ['Expiry Alert', 'Which batches are at risk of expiring?', 'Rank batches by expiry date and likely stock left over.', 'Batch dates, quantities and usage history.'],
    ['Dealer Order Predictor', 'What will dealers order next month?', 'Estimate demand by dealer and product to guide production planning.', 'Dated orders by dealer and product.'],
    ['Delivery Route Planner', 'Can we reduce repeat trips?', 'Group deliveries into routes that fit vehicle capacity and delivery windows.', 'Delivery locations, order sizes and vehicle capacity.'],
  ]],
  ['Safety, shifts and reporting', [
    ['Safety Watch', 'Where might protective equipment be missing?', 'Flag possible gaps for a supervisor to review alongside routine safety checks.', 'Approved camera views and site safety rules.'],
    ['Overtime and Shift Planner', 'Which orders could push us into overtime?', 'Compare planned workloads with available hours and suggest shift options.', 'Order deadlines, shift rosters and production rates.'],
    ['Audit Paperwork Assistant', 'What is missing from the audit file?', 'Match records to checklist items and list evidence still needed.', 'An audit checklist and sample records.'],
    ['Carbon Report for Buyers', 'What emissions can we attribute to an order?', 'Draft an energy and emissions estimate with assumptions for review.', 'Utility bills, fuel use, production volumes and relevant emissions factors.'],
  ]],
  ['Office and customer service', [
    ['WhatsApp Assistant', 'Is the team answering the same questions all day?', 'Draft replies in supported languages, including Bangla and English about stock, prices and orders, passing exceptions to staff.', 'Common questions, approved answers and product information.'],
    ['Paperwork Reader', 'How much time goes into retyping invoices?', 'Extract fields from scans into a spreadsheet and mark uncertain entries for checking.', 'Sample documents and the target spreadsheet format.'],
    ['Owner’s Morning Briefing', 'What needs attention before the first meeting?', 'Summarise yesterday’s output, delays and exceptions in one short briefing.', 'Daily production, stock and sales summaries.'],
  ]],
  ['Banking and microfinance', [
    ['Repayment Early Warning', 'Where might a reminder help?', 'Highlight repayment patterns for staff review before outreach.', 'De-identified repayment schedules and payment history.'],
    ['Small Borrower Score', 'How consistent are application reviews?', 'Test a proposed score on historical cases and check for uneven error rates. Staff retain lending decisions.', 'De-identified application and repayment samples.'],
    ['Loan File Checker', 'Which documents are missing?', 'Compare each file with a checklist and flag gaps for staff.', 'A checklist and redacted sample files.'],
    ['Unusual Transaction Alert', 'Which transactions warrant a closer look?', 'Group unusual activity for review and show which rule triggered each flag.', 'De-identified transaction samples and review rules.'],
    ['Collection Route Planner', 'Can field officers spend less time travelling?', 'Group nearby meetings into daily routes.', 'Group locations, meeting schedules and officer availability.'],
    ['Branch Cash Planner', 'Where could cash run short?', 'Estimate daily cash needs by branch and ATM.', 'Daily withdrawals and deposits by location.'],
    ['Regulator Report Assistant', 'Which figures still need checking?', 'Prepare draft tables and flag missing or inconsistent figures for sign-off.', 'Report templates and sample source tables.'],
  ]],
] as const;

const previews = [
  [Map, '3 loss points', 'Ranked by estimated cost'],
  [ScanEye, '4 seals flagged', 'Check before packing'],
  [Timer, '12 min wait', 'Assembly is waiting for cutting'],
  [Scissors, '60 m unaccounted for', 'Check returns and offcuts'],
  [PackageCheck, '420 cartons', 'Counted in the last hour'],
  [Wrench, '2 checks due', 'Inspect presses 3 and 7 first'],
  [PauseCircle, '38 min idle', 'Most stops involved missing stock'],
  [Zap, '200 extra kWh', 'Compared with a similar shift'],
  [Fuel, '0.8 litres per unit', 'Above the usual 0.6 litres'],
  [Boxes, '5 days of stock', 'Supplier lead time is 7 days'],
  [CalendarClock, '3 batches', 'Expire within 14 days'],
  [TrendingUp, '850 units', 'Estimated orders next month'],
  [Truck, '2 trips combined', 'One route serves both deliveries'],
  [ShieldCheck, '1 clip to review', 'Check eye protection in zone B'],
  [Users, '6 hours short', 'Review staffing for Friday'],
  [ClipboardCheck, '8 of 10 files', 'Two inspection logs still needed'],
  [Leaf, '1.2 kg CO₂e', 'Estimated emissions per unit'],
  [MessageCircle, 'Reply ready', 'Order 162 is due on Thursday'],
  [ScanText, '11 of 12 fields', 'Confirm the invoice date'],
  [Sunrise, '2 late orders', 'Review before the morning meeting'],
  [Bell, '3 reminders', 'Review payment dates before contact'],
  [Scale, '2 groups compared', 'Check for differences in error rates'],
  [FolderCheck, '1 file incomplete', 'A signed form is missing'],
  [Activity, '2 alerts', 'Review transfers above the usual range'],
  [Route, '5 meetings', 'Grouped into one field visit'],
  [Landmark, 'Friday peak', 'Check cash availability before noon'],
  [FileCheck, '1 discrepancy', 'Branch totals differ from the summary'],
] as const;

const examples = [
  ['Material', 'Material Waste Tracker', 'Fabric issued', '1,000 m', 'Recorded at cutting', '940 m', '60 m', 'Check returned rolls and offcuts before treating the gap as waste.', 94],
  ['Time', 'Idle Machine Tracker', 'Scheduled run', '480 min', 'Time running', '400 min', '80 min', 'Match stops with shift notes to separate planned breaks from delays.', 83.33],
  ['Energy', 'Electricity Bill Cutter', 'This shift', '800 kWh', 'Typical shift at equal output', '600 kWh', '200 kWh', 'Check which machines kept drawing power during breaks.', 75],
] as const;

const categories = ['Production', 'Machines & energy', 'Stock & delivery', 'Safety & reporting', 'Office', 'Finance'];
const projects = groups.flatMap(([, items], category) =>
  items.map(([name, question, result, inputs]) => ({ name, question, result, inputs, category }))
).map((item, i) => ({ ...item, preview: previews[i] }));

export default function Projects() {
  const [example, select] = useState(0);
  const [filter, setFilter] = useState(0);
  const [, tool, first, total, second, actual, gap, action, percent] = examples[example];
  const visible = projects.filter(item => item.category === filter);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="font-mono text-sm uppercase tracking-widest text-forest">Inshira Future Labs · In development</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl">What’s costing your factory money today?</h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-muted">A missing roll of fabric. A machine waiting for parts. A spike in electricity use. Explore small AI tools designed to help your team spot the gap and decide what to check next.</p>
        </div>
        <div className="rounded-3xl bg-[#103e34] p-5 text-white shadow-lg sm:p-8">
          <div className="mb-6 flex gap-1 rounded-full bg-black/25 p-1">
            {examples.map(([label], i) => (
              <button key={label} type="button" aria-pressed={example === i} onClick={() => select(i)}
                className="min-h-11 flex-1 cursor-pointer rounded-full text-sm font-semibold hover:underline aria-pressed:bg-[#a3f3ca] aria-pressed:text-ink">{label}</button>
            ))}
          </div>
          <div aria-live="polite">
            <p className="text-sm text-[#a3f3ca]">{tool} · Sample data</p>
            <p className="my-4 font-display text-3xl font-bold sm:text-4xl">{gap} difference</p>
            <div className="flex justify-between gap-3 text-sm"><span>{first}</span><strong>{total}</strong></div>
            <div className="my-2 h-3 rounded-full bg-[#a3f3ca]" />
            <div className="mt-4 flex justify-between gap-3 text-sm"><span>{second}</span><strong className="shrink-0">{actual}</strong></div>
            <div className="my-2 h-3 overflow-hidden rounded-full bg-[#ffca83]"><div className="h-full bg-[#a3f3ca] motion-safe:transition-all" style={{ width: percent + '%' }} /></div>
            <p className="mt-6 border-t border-white/25 pt-4 leading-6">{action}</p>
          </div>
        </div>
      </section>
      <section className="mt-14">
        <h2 className="font-display text-3xl font-bold">Explore the tools</h2>
        <p className="mt-2 text-muted">Choose an area to see sample outputs. Open a card to see how a trial would work.</p>
        <div className="my-6 flex flex-wrap gap-2">
          {categories.map((name, i) => <button key={name} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)}
            className="min-h-11 cursor-pointer rounded-full border border-line px-4 text-sm font-semibold hover:border-forest aria-pressed:bg-forest aria-pressed:text-white">{name}</button>)}
        </div>
        <p className="sr-only" aria-live="polite">{visible.length} tools in {categories[filter]}</p>
        {filter === 5 && <p className="mb-5 text-muted">Banking and microfinance concepts would use de-identified samples and human review.</p>}
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map(({ name, question, result, inputs, preview: [Icon, value, caption] }, i) => (
            <details key={name} className="group overflow-hidden rounded-3xl border border-line bg-white shadow-sm hover:border-forest">
              <summary className="block cursor-pointer list-none p-4 focus-visible:outline-offset-[-4px]">
                <div className={'rounded-2xl p-5 ' + ['bg-mint', 'bg-[#e5edf6]', 'bg-[#f9efd9]'][i % 3]}>
                  <div className="flex items-center justify-between"><Icon size={32} strokeWidth={1.6} aria-hidden="true" /><span className="font-mono text-xs uppercase tracking-wider">Example</span></div>
                  <p className="mt-6 font-display text-xl font-bold">{value}</p>
                  <p className="mt-1 min-h-10 text-sm text-muted">{caption}</p>
                </div>
                <div className="px-2 pt-5 pb-2">
                  <p className="font-display text-xl font-bold">{name}</p>
                  <p className="mt-2 min-h-12 text-muted">{question}</p>
                  <span className="mt-4 flex items-center justify-between font-semibold text-forest">
                    <span className="group-open:hidden">How it works</span><span className="hidden group-open:inline">Close details</span>
                    <Plus aria-hidden="true" className="group-open:rotate-45" />
                  </span>
                </div>
              </summary>
              <div className="mx-6 space-y-3 border-t border-line pt-4 pb-6 leading-6">
                <p>{result}</p><p><strong>What you’d need</strong><br />{inputs}</p>
                <a className="inline-flex items-center gap-2 font-semibold text-forest underline" href="/contact/">Discuss a trial <ArrowUpRight size={17} /></a>
              </div>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
