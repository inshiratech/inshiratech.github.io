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
    ['Bangla WhatsApp Assistant', 'Is the team answering the same questions all day?', 'Draft Bangla and English replies about stock, prices and orders, passing exceptions to staff.', 'Common questions, approved answers and product information.'],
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

export default function Projects() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <p className="font-mono text-sm uppercase tracking-widest text-forest">Inshira Labs · In development</p>
      <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold tracking-tight sm:text-6xl">What’s costing your factory money today?</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-muted">We’re developing small AI tools that tackle one problem at a time. Start with one line, one product and the records you already keep. These are proposed projects, still open to input from manufacturers.</p>
      <section className="my-12 rounded-3xl bg-ink p-6 text-white sm:p-9">
        <h2 className="font-display text-2xl font-semibold">What could a first trial look like?</h2>
        <p className="mt-2 text-mint">Two illustrative examples with sample figures.</p>
        <div className="mt-7 grid gap-7 md:grid-cols-2">
          <article className="border-t border-white/30 pt-5">
            <h3>Bangladesh · Garment cutting</h3>
            <p className="my-3 font-display text-3xl font-semibold text-[#9aefbc]">৳12,000 to trace</p>
            <p>Of 1,000 metres issued, the cutting sheets account for 940. At ৳200 per metre, the first task is to check the remaining 60 against returns, offcuts and work in progress.</p>
          </article>
          <article className="border-t border-white/30 pt-5">
            <h3>Vietnam · Packaging</h3>
            <p className="my-3 font-display text-3xl font-semibold text-[#9aefbc]">₫500,000 to investigate</p>
            <p>Two shifts pack the same number of cartons. One uses 200 extra kWh at ₫2,500 per kWh. Compare meter readings with machine stops to see what kept running during breaks.</p>
          </article>
        </div>
      </section>
      <h2 className="font-display text-3xl font-bold">Where are you losing time or money?</h2>
      <p className="mt-3 text-muted">Choose a question to see what the tool would do and what a trial would need.</p>
      {groups.map(([category, items], index) => (
        <section key={category} className="mt-10 grid gap-4 lg:grid-cols-[1fr_2.4fr]">
          <h3 className="font-display text-xl font-semibold text-forest">{category}</h3>
          <div>
            {index === 5 && <p className="mb-4 text-muted">Separate concepts for financial institutions. Any trial would use de-identified samples and human review.</p>}
            {items.map(([name, question, output, inputs]) => (
              <details key={name} className="group border-t border-line open:rounded-xl open:bg-mint">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 hover:text-forest">
                  <span><span className="block text-sm text-forest">{name}</span><span className="text-lg font-semibold">{question}</span></span>
                  <span aria-hidden="true" className="text-2xl group-open:rotate-45">+</span>
                </summary>
                <div className="space-y-3 px-4 pb-5 leading-7"><p>{output}</p><p><strong>Starting data</strong> · {inputs}</p></div>
              </details>
            ))}
          </div>
        </section>
      ))}
      <section className="mt-14 rounded-3xl bg-mint p-7 sm:p-10">
        <h2 className="font-display text-3xl font-bold">Which tool would you try first?</h2>
        <p className="my-4 max-w-2xl">Tell us the project name, your country and the problem you want to solve. A short description is enough. Please keep private records out of the form.</p>
        <a href="/contact/" className="inline-block rounded-full bg-forest px-6 py-3 font-semibold text-white hover:bg-ink">Discuss a project ↗</a>
      </section>
    </div>
  );
}
