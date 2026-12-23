import { BlogPost, DiagnosticPattern, FAQItem } from '../types';
import { HARRIS_ID, HARRIS_SAME_AS, HARRIS_LINKEDIN } from '../identity';

export { BLOG_POSTS } from '../../data';

export const DIAGNOSTIC_PATTERNS: DiagnosticPattern[] = [
  {
    id: "precision-automotive-components",
    title: "Micro-Stoppages Hiding Behind General Mechanical Faults",
    industry: "Automotive & Precision Machining",
    profile: "Multi-spindle CNC production lines (100–200 employees)",
    challenge: "Frequent micro-stoppages logged generically as mechanical faults. Stoppages are recorded, but upstream thermal variance driving accelerated tool wear stays invisible in summary reports.",
    approach: "Correlate PLC event logs with shift schedules, material batches, and coolant temperature records to separate thermal drift from mechanical breakdown.",
    signals: {
      focus: "Unplanned downtime and micro-stoppages",
      wasteArea: "Tool wear and out-of-tolerance scrap",
      recordsUsed: "PLC logs, shift schedules, material batch sheets",
      comparisonMetric: "Coolant temperature drift against tool-tip wear"
    }
  },
  {
    id: "packaging-solutions-ltd",
    title: "Changeover Variance That Averages Out and Disappears",
    industry: "Packaging & Paper Conversion",
    profile: "High-variety converting lines (50–150 employees)",
    challenge: "Multiple grade changes daily with changeover times swinging widely between runs. Monthly averages hide the spread, yet the slow tail creates the throughput bottleneck and startup scrap.",
    approach: "Match operator setup sheets against extruder temperature records to isolate which cool-down ramp patterns yield repeatable changeovers.",
    signals: {
      focus: "Line availability lost during changeover",
      wasteArea: "Startup scrap across grade transitions",
      recordsUsed: "Operator setup logs and temperature records",
      comparisonMetric: "Cool-down pattern against time to first saleable part"
    }
  },
  {
    id: "premium-beverage-bottlers",
    title: "Product Giveaway Invisible to Aggregate OEE",
    industry: "Food & Beverage Processing",
    profile: "High-speed filling lines (80–150 employees)",
    challenge: "Yield loss on filling lines where overall OEE looks steady, masking systematic over-fill across specific line speeds and shift handover windows.",
    approach: "Unify filling counter records with check-weigher logs and production schedules to trace over-fill to speed settings and handover routines.",
    signals: {
      focus: "Changeover delay and unlogged line stops",
      wasteArea: "Product giveaway from systematic over-fill",
      recordsUsed: "Line counts, scale weight records, ERP schedules",
      comparisonMetric: "Line speed and handover window against fill weight"
    }
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "What is Inshira, and who is it for?",
    answer: "Inshira is an industrial AI product for SME manufacturers, typically with 50 to 500 employees. It helps teams use existing factory records and operator knowledge to understand where they lose good units, time and capacity."
  },
  {
    question: "What do we need for a diagnostic?",
    answer: "Start with a sample of the records you already keep, such as job cards, shift notes, good-unit counts and rework logs. The people who run the line help put those records in context so we can see which step is limiting output."
  },
  {
    question: "What happens after the diagnostic?",
    answer: "The diagnostic identifies one practical change worth testing. A paid pilot tests it on comparable jobs. An annual subscription supports ongoing monitoring and further improvements."
  },
  {
    question: "Is Inshira a standard Business Intelligence (BI) tool like PowerBI?",
    answer: "No. Traditional BI tools are retrospective—they require you to build queries and manually interpret charts after the shift has ended. Inshira connects your existing job records and shift notes to isolate which stage is causing delays or waste, and why, so teams know what to test first."
  },
  {
    question: "Do we need to buy or install new IoT sensors or hardware?",
    answer: "No. Inshira works with the records you already keep—job sheets, shift notes, spreadsheets, ERP exports, SCADA or PLC logs. Start without new sensors, hardware lead times, or replacing core systems."
  },
  {
    question: "How long does it take to see results?",
    answer: "We check how often comparable jobs run during the initial diagnostic, then agree a pilot review date that gives your shift team enough comparable runs for a fair before-and-after comparison."
  },
  {
    question: "Is our factory data secure? We have strict confidentiality rules.",
    answer: "Inshira connects read-only and cannot write back to your PLCs, controllers, or production logic. Connections are encrypted in transit and at rest, customer environments are isolated, and data is processed in line with UK GDPR and the Data Protection Act 2018. To be transparent, we do not hold ISO/IEC 27001 certification and state that plainly."
  },
  {
    question: "Our operations are highly customized. Will Inshira work for our process?",
    answer: "Yes. Whether you run CNC machining, plastics and packaging, assembly, or process lines, Inshira starts from your specific job flow, cycle timings, and cost base rather than forcing a generic template."
  },
  {
    question: "How do shop-floor teams use Inshira?",
    answer: "Instead of burying operators in dashboards, Inshira pairs job records with shift notes so supervisors, CI engineers, and operators can agree one practical change to test and compare comparable runs."
  }
];
