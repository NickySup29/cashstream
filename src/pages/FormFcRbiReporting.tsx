import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, MessageCircle, Plus, ArrowRight, CheckCircle2, ShieldAlert, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { buildCalendlyUrl } from '../utils/calendly';
import SEO from '../components/SEO';
import { whatsappUrlForPath } from '../utils/whatsapp';

const WHATSAPP_URL = whatsappUrlForPath('/fema-advisory/form-fc-rbi-reporting/');

const SITE = 'https://cashstreamadvisors.com';
const pageUrl = `${SITE}/fema-advisory/form-fc-rbi-reporting/`;

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className={`w-5 h-px ${light ? 'bg-primary-fixed' : 'bg-outline-variant'}`} />
      <span className={`font-label text-[11px] uppercase tracking-[0.16em] ${light ? 'text-primary-fixed' : 'text-secondary'}`}>{children}</span>
    </div>
  );
}

function ConsultButtons({ invert = false }: { invert?: boolean }) {
  return (
    <div className="flex flex-wrap gap-4">
      <a
        href={buildCalendlyUrl('hero')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
        className={`px-7 py-3.5 rounded-lg font-bold text-sm md:text-base transition-all active:scale-95 flex items-center gap-2 ${
          invert
            ? 'bg-surface-container-lowest text-primary hover:bg-surface-bright'
            : 'bg-primary text-on-primary hover:bg-primary-container'
        }`}
      >
        <Mail size={16} />
        Book a Consultation
      </a>
      <a
        href={WHATSAPP_URL}
        className={`px-7 py-3.5 rounded-lg font-bold text-sm md:text-base transition-all active:scale-95 flex items-center gap-2 border ${
          invert
            ? 'border-on-primary/40 text-on-primary hover:bg-on-primary/10'
            : 'border-primary text-primary hover:bg-primary hover:text-on-primary'
        }`}
      >
        <MessageCircle size={16} />
        Talk to a Tax Expert
      </a>
    </div>
  );
}

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};

const problemCards = [
  {
    title: 'The July 15 FLA deadline is approaching',
    body: 'Data compilation hasn\'t started. One of the most commonly missed deadlines in FEMA compliance, and it sneaks up every year.',
  },
  {
    title: 'Never registered on the FIRMS portal',
    body: 'A company just received foreign investment and has no filing history to build from.',
  },
  {
    title: "ECB monthly reporting isn't happening consistently",
    body: 'Form ECB-2 is a recurring obligation, not a one-time filing, and gaps compound.',
  },
  {
    title: 'Multiple RBI filings have piled up',
    body: "FCGPR, FCTRS, Form FC, FLA. Nobody set out to fall behind, it just happened one missed deadline at a time.",
  },
  {
    title: 'Wants an annual compliance calendar',
    body: "The goal isn't fixing this year's filing, it's not having this same conversation again next year.",
  },
];

const formTiles = [
  {
    badge: 'FC',
    title: 'Form FC',
    body: 'For Overseas Direct and Portfolio Investment reporting, covered in depth on our ODI Advisory page.',
    link: { to: '/fema-advisory/odi-advisory/', label: 'ODI Advisory' },
  },
  {
    badge: 'GPR',
    title: 'FCGPR & FCTRS',
    body: 'FCGPR reports fresh shares issued to a foreign investor. FC-TRS reports a transfer of shares between a resident and a non-resident. Both are covered in depth on our FDI Advisory page.',
    link: { to: '/fema-advisory/fdi-advisory/', label: 'FDI Advisory' },
  },
  {
    badge: 'FLA',
    title: 'FLA Return',
    body: 'The annual Foreign Liabilities and Assets return, required for any entity with foreign assets or liabilities as of March 31.',
  },
  {
    badge: 'ECB',
    title: 'Form ECB & ECB-2',
    body: 'For External Commercial Borrowings, with ECB-2 required as a recurring monthly return while the borrowing is outstanding.',
  },
];

const registrationSteps = [
  {
    num: 'Step 1 · First',
    title: 'Entity User Registration',
    body: 'Entity-specific, one Entity User per entity, authorized through a formal authority letter, responsible for the Entity Master data. RBI reviews and approves before credentials are issued.',
  },
  {
    num: 'Step 2 · Second',
    title: 'Business User Registration',
    body: 'The credential that actually files forms in the Single Master Form system. One person can be authorized to file for multiple entities, with the right authorization for each.',
  },
];

const processPhases = [
  { num: '01', title: 'Map Every Applicable Obligation', body: 'Based on your specific cross-border transaction profile, not a generic checklist.' },
  { num: '02', title: 'Complete Portal Registration', body: 'Entity Master and Business User registration on FIRMS, where not already done.', emphasis: true },
  { num: '03', title: 'Compile the Underlying Data', body: 'Financial and shareholding data required for each specific form, gathered once and used consistently.' },
  { num: '04', title: 'Prepare and File', body: 'FC, FCGPR, FCTRS, FLA, or ECB returns, whichever applies, within statutory timelines.' },
  { num: '05', title: 'Coordinate with the AD Bank', body: 'For any filings routed through the bank rather than directly on the portal.' },
  { num: '06', title: 'Set Up an Ongoing Compliance Calendar', body: "So recurring filings don't get missed in future years, not just this one." },
];

const documents = [
  'Shareholding pattern and foreign investment or overseas investment details',
  'Audited or provisional financial statements, particularly for the FLA return',
  'Prior filings, FCGPR, FCTRS, or Form FC acknowledgments',
  'ECB loan agreement and drawdown or repayment schedule, if applicable',
  'AD bank KYC and account details',
  'PAN, CIN, and other entity identification documents',
];

const mistakes = [
  { title: 'Missing the FLA Return Deadline', body: "Applies even to companies with only provisional, unaudited financials, waiting isn't a valid reason to delay." },
  { title: 'Not Registering Until Forced To', body: 'Registration takes time to process, starting it under deadline pressure removes any margin for error.' },
  { title: 'Treating Each Filing as a One-Off Task', body: 'Without an ongoing compliance calendar, the same deadline gets rediscovered, and sometimes missed, year after year.' },
  { title: 'Filing Inconsistent Data Across Forms', body: 'Inconsistency between forms is exactly what surfaces during future due diligence.' },
  { title: 'Assuming Small or Dormant Entities Are Exempt', body: "Size and activity level don't create an exemption." },
];

const stakes = [
  'Late filing or non-filing penalties under FEMA, with exposure escalating the longer it continues',
  'RBI or AD bank flags on your compliance record, complicating future foreign investment or overseas transactions',
  'The need for compounding applications to regularize what timely filing would have avoided entirely',
  'Data inconsistency across filings raising questions during any future due diligence, funding round, or IPO',
];

const faqs = [
  {
    q: 'What is FCGPR?',
    a: "FCGPR (Form FC-GPR) is the report an Indian company files with RBI after issuing shares or other capital instruments to a foreign investor. It is filed on the FIRMS portal through the company's AD bank, within 30 days of allotment.",
  },
  {
    q: 'What is the FCGPR filing deadline?',
    a: '30 days from the date of allotment of shares. The clock runs from allotment, not from when the funds arrived. If the deadline is missed, the filing can still be made by paying a Late Submission Fee of Rs 7,500 plus 0.01% of the transaction amount per year of delay.',
  },
  {
    q: 'Which RBI forms actually apply to my business?',
    a: 'It depends on your specific cross-border activity, foreign investment received, overseas investment made, or an outstanding external commercial borrowing all trigger different forms. We map this out based on your actual transaction profile rather than a generic checklist.',
  },
  {
    q: "Do I need to file the FLA return if my financials aren't audited yet by 15 July?",
    a: "Yes. Provisional, unaudited figures should be used to meet the deadline, followed by a revised filing later once final numbers are available. Waiting for audited financials isn't a valid reason to miss the date.",
  },
  {
    q: "What happens if I've missed a filing for a couple of years?",
    a: "This is more common, and more fixable, than it feels. The filings get reconstructed and filed, and where a formal contravention has occurred, it's regularized through a compounding application. The goal is a clean compliance history going forward.",
  },
  {
    q: 'Can this all be done without visiting the bank in person?',
    a: 'Largely, yes. FIRMS portal filings happen online, and most AD bank coordination can be handled without an in-person visit, though some banks may require specific documentation in original form depending on the transaction.',
  },
  {
    q: "How do I make sure I don't miss these deadlines every year going forward?",
    a: 'An ongoing compliance calendar, tracking both fixed annual deadlines like the FLA return and event-triggered ones like FCGPR and FCTRS, is the actual fix. Treating each filing as a one-off task is exactly what causes deadlines to get missed.',
  },
  {
    q: "What's the difference between FC-GPR and FC-TRS?",
    a: 'FC-GPR reports a fresh issue of shares or convertible instruments to a non-resident. FC-TRS reports a transfer of existing shares between a resident and a non-resident. Our FDI Advisory page covers which one applies to your specific transaction in more depth.',
  },
  {
    q: 'How do I register on the FIRMS portal for the first time?',
    a: 'Through a two-step process: Entity User registration first, which is entity-specific and requires a formal authority letter, followed by Business User registration, the credential actually used to file forms. The section above covers both steps in more detail.',
  },
  {
    q: 'How much does RBI/FEMA reporting support cost?',
    a: 'Fees depend on how many forms apply, whether there\'s a backlog to reconcile, and whether ongoing calendar management is included, and are discussed transparently during your initial consultation before any work begins.',
  },
  {
    q: 'What is the full form of FC-GPR and FC-TRS?',
    a: 'FC-GPR, also written FCGPR, stands for Foreign Currency Gross Provisional Return. It reports the issue of shares or convertible instruments by an Indian company to a person resident outside India. FC-TRS stands for Foreign Currency Transfer of Shares. It reports a transfer of shares between a resident and a non-resident. Both are filed on the RBI FIRMS portal.',
  },
  {
    q: 'What is the FIRMS portal and who files on it?',
    a: "FIRMS is the RBI's Foreign Investment Reporting and Management System. The Indian company that received the foreign investment, or the resident party in a share transfer, submits FC-GPR and FC-TRS there through its AD Category I bank. Queries from the bank or the RBI are answered on the same portal.",
  },
  {
    q: 'What is the deadline to file FC-GPR and FC-TRS?',
    a: 'FC-GPR is due within 30 days of allotting the shares. FC-TRS is due within 60 days of the transfer or of receiving the funds, whichever is earlier. Separately, shares must be allotted within 60 days of receiving the money, or the money is refunded within the next 15 days.',
  },
  {
    q: 'What is the late submission fee for FC-GPR?',
    a: 'A delayed FC-GPR is regularised by paying a late submission fee and then filing the report. For FC-GPR the fee is Rs 7,500 plus 0.01% of the transaction amount for each year of delay. Late FC-TRS filings are also regularised through the late submission route. Cases outside it go to compounding.',
  },
  {
    q: 'When is the FLA return due, and who must file it?',
    a: 'The FLA return, the annual return on Foreign Liabilities and Assets, is due by 15 July each year. Every Indian company that has received foreign investment files it with the RBI for the previous financial year, even if no new investment came in during the year. A revised return can be filed until 30 September.',
  },
];

export default function FormFcRbiReporting() {
  const [openFaq, setOpenFaq] = useState(-1);

  const structuredData = [
    {
      '@type': ['Service', 'AccountingService'],
      '@id': `${pageUrl}#service`,
      name: 'Form FC, FC-GPR & FC-TRS Filing Support',
      serviceType: 'Form FC, FC-GPR & FC-TRS Filing Support',
      provider: { '@id': `${SITE}/#professional-service` },
      areaServed: 'IN',
      url: pageUrl,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${pageUrl}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'FEMA Advisory', item: `${SITE}/fema-advisory/` },
        { '@type': 'ListItem', position: 3, name: 'Form FC / RBI Reporting', item: pageUrl },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${pageUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
  ];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32">
      <SEO
        title="FCGPR (FC-GPR) and FC-TRS Filing: Forms, Deadlines, Fees"
        description="FCGPR, FC-GPR and FC-TRS filing on the RBI FIRMS portal: forms, deadlines, late submission fee and AD bank coordination, CA led. Book a consultation today."
        url={pageUrl}
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center" {...revealProps}>
          <div className="max-w-2xl">
            <Eyebrow>FEMA Advisory · Form FC / RBI Reporting</Eyebrow>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.05] text-primary mb-6">
              FCGPR, FC-TRS &amp; Form FC Filing on the FIRMS Portal
            </h1>
            <p className="text-lg md:text-xl text-secondary leading-relaxed mb-10">
              FCGPR, FC-TRS, Form FC, the FLA return and ECB-2 are RBI filings made on the FIRMS portal, each with its own deadline. We handle the portal registration, the form preparation and the AD bank coordination, and we track every recurring deadline, so a filing due in July doesn't get discovered in August.
            </p>
            <ConsultButtons />
            <p className="font-label text-[11px] uppercase tracking-[0.14em] text-secondary mt-6">
              Updated December 2026
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <div className="flex-1 min-w-[240px] flex items-start gap-3 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={14} className="text-on-primary-fixed" strokeWidth={3} />
                </div>
                <div>
                  <div className="font-bold text-[14px] text-on-surface mb-1">3 years of filings reconciled</div>
                  <div className="text-[12.5px] text-secondary leading-relaxed">
                    Manufacturing company with FDI, an overseas subsidiary, and an ECB.
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-[240px] flex items-start gap-3 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={14} className="text-on-primary-fixed" strokeWidth={3} />
                </div>
                <div>
                  <div className="font-bold text-[14px] text-on-surface mb-1">First FLA return, days from deadline</div>
                  <div className="text-[12.5px] text-secondary leading-relaxed">
                    First-time foreign-funded startup through FIRMS portal registration.
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-primary text-on-primary rounded-2xl p-8 shadow-xl">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-primary-fixed" />
              <span className="font-label text-[11px] uppercase tracking-[0.14em] text-primary-fixed">
                Recent Case Outcomes
              </span>
            </div>
            <div className="mt-6 space-y-5">
              <div className="border-b border-on-primary/15 pb-5">
                <div className="text-sm text-on-primary/70 mb-1">3-Year Filing Backlog</div>
                <div className="text-xl font-bold">Reconciled &amp; Regularized</div>
              </div>
              <div>
                <div className="text-sm text-on-primary/70 mb-1">First-Time FLA Return</div>
                <div className="text-xl font-bold">Filed Before Deadline</div>
              </div>
            </div>
            <p className="mt-6 pt-5 border-t border-on-primary/15 text-sm text-on-primary/80">
              Illustrative recent outcomes. Every case turns on its own facts.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== QUICK ANSWER ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <div className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-12 items-center bg-surface-container-lowest border border-outline-variant/10 border-l-[6px] border-l-primary rounded-xl p-8 md:p-10 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
            <div>
              <Eyebrow>Quick answer</Eyebrow>
              <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-primary">
                What are the FCGPR and FC-TRS deadlines?
              </h2>
              <p className="text-secondary leading-relaxed text-lg">
                File Form FC-GPR within 30 days of allotting shares to a non-resident and Form FC-TRS within 60 days
                of a share transfer between a resident and a non-resident, both on the RBI FIRMS portal. The FLA
                return is due by 15 July every year. Late filing attracts a late submission fee.
              </p>
            </div>
            <div className="bg-primary text-on-primary rounded-xl p-7 flex flex-col gap-4">
              <p className="font-label text-[11px] uppercase tracking-[0.16em] text-primary-fixed">
                Deadline close or already missed?
              </p>
              <p className="text-xl font-bold leading-snug">
                Send us the dates. We tell you where you stand and what it costs to fix.
              </p>
              <a
                href={buildCalendlyUrl('inline')}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="book_consultation_click"
                className="self-start bg-surface-container-lowest text-primary px-6 py-3 rounded-lg font-bold text-sm transition-all active:scale-95"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== WHEN PEOPLE COME TO US ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The problem</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-12">
            When people come to us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {problemCards.map((c) => (
              <div
                key={c.title}
                className="bg-surface-container-low p-7 rounded-xl border-t-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <h3 className="font-bold text-[15.5px] text-on-surface mb-2">{c.title}</h3>
                <p className="text-secondary text-[14.5px] leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== WHAT THIS SERVICE COVERS ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>What this service covers</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">
            What does RBI reporting on the FIRMS portal cover?
          </h2>
          <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
            <div className="space-y-5 text-secondary text-[15.5px] leading-relaxed max-w-2xl">
              <p>
                RBI reporting covers every form a business or individual must file with the Reserve Bank for a cross-border investment or borrowing: FCGPR and FC-TRS for foreign investment into India, Form FC for overseas investment, the annual FLA return, and ECB reporting. All of them are filed through the RBI FIRMS portal.
              </p>
              <p>
                This is especially relevant if you already know what type of transaction you're dealing with and just
                need it filed correctly, or if you have multiple, recurring cross-border reporting obligations and
                want them handled as one coordinated calendar rather than a series of separate scrambles.
              </p>
            </div>
            <div className="bg-primary text-on-primary rounded-2xl p-8 shadow-xl">
              <p className="text-lg leading-relaxed">
                If you're still deciding whether an investment is ODI or OPI, or which entry route applies, our{' '}
                <Link to="/fema-advisory/odi-advisory/" className="text-primary-fixed underline hover:no-underline">
                  ODI Advisory
                </Link>{' '}
                and{' '}
                <Link to="/fema-advisory/fdi-advisory/" className="text-primary-fixed underline hover:no-underline">
                  FDI Advisory
                </Link>{' '}
                pages cover those questions directly. This page is for once that's already decided.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== WHICH FORMS APPLY ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The forms</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">
            Which RBI forms apply to you?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {formTiles.map((tile) => (
              <div
                key={tile.title}
                className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-primary font-label font-bold text-[12px] mb-4">
                  {tile.badge}
                </div>
                <h3 className="font-bold text-[15px] text-on-surface mb-2">{tile.title}</h3>
                <p className="text-secondary text-[13.5px] leading-relaxed">
                  {tile.link ? (
                    <>
                      {tile.body.split(tile.link.label)[0]}
                      <Link to={tile.link.to} className="text-primary font-semibold hover:underline">
                        {tile.link.label}
                      </Link>
                      {tile.body.split(tile.link.label)[1]}
                    </>
                  ) : (
                    tile.body
                  )}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== WHAT EACH FORM REPORTS ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The two inbound forms</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            What FC-GPR and FC-TRS each report
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            Both report foreign investment into an Indian company. They differ in what happened to the shares.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                New shares
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">Form FC-GPR</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                Foreign Currency Gross Provisional Return, also written FCGPR.
              </p>
              <p className="text-secondary text-[13.5px] leading-relaxed">
                Filed by the Indian company when it issues shares or convertible instruments to a person resident
                outside India. Due within 30 days of allotment.
              </p>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                Existing shares
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">Form FC-TRS</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                Foreign Currency Transfer of Shares.
              </p>
              <p className="text-secondary text-[13.5px] leading-relaxed">
                Filed when shares already in issue move between a resident and a non-resident. Due within 60 days of
                the transfer or receipt of funds, whichever is earlier.
              </p>
            </div>
          </div>
          <p className="text-secondary text-sm leading-relaxed mt-8 max-w-4xl">
            Deciding the route, cap or price before the money comes in? Start with{' '}
            <Link to="/fema-advisory/fdi-advisory/" className="text-primary font-semibold underline underline-offset-2">
              FDI advisory
            </Link>
            .
          </p>
        </motion.div>
      </section>

      {/* ===== RBI FILING DEADLINES TABLE ===== */}
      <section id="rbi-deadlines" aria-labelledby="due-heading" className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Not knowing isn't the problem</Eyebrow>
          <h2 id="due-heading" className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            When are FCGPR, FC-TRS and FLA returns due?
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            Most FEMA reporting problems aren't caused by not knowing a form exists, they're caused by a deadline
            arriving when nobody was tracking it.
          </p>
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse block md:table">
              <caption className="sr-only">RBI filing deadlines by form</caption>
              <thead className="sr-only md:not-sr-only md:table-header-group">
                <tr>
                  <th scope="col" className="px-7 py-4 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.12em] font-semibold">Filing</th>
                  <th scope="col" className="px-7 py-4 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.12em] font-semibold">When it is due</th>
                  <th scope="col" className="px-7 py-4 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.12em] font-semibold">Type</th>
                </tr>
              </thead>
              <tbody className="block md:table-row-group">
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">FCGPR</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">Within 30 days of share allotment, not a fixed calendar date.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-tertiary-fixed text-tertiary text-[13px] font-semibold whitespace-nowrap">Event-triggered</span>
                  </td>
                </tr>
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">FCTRS</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">Within 60 days of a share transfer, also event-triggered.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-tertiary-fixed text-tertiary text-[13px] font-semibold whitespace-nowrap">Event-triggered</span>
                  </td>
                </tr>
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">Allotment Window</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">Shares to be allotted after the foreign money arrives: within 60 days of receipt, or refund within 15 days.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-tertiary-fixed text-tertiary text-[13px] font-semibold whitespace-nowrap">Event-triggered</span>
                  </td>
                </tr>
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">FLA Return</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">By 15 July every year, due even if audited financials aren't ready, provisional figures should be used, with a revised filing later. A revised return can be filed up to 30 September once audited figures are final.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-secondary-fixed text-primary text-[13px] font-semibold whitespace-nowrap">Fixed · annual</span>
                  </td>
                </tr>
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">ECB-2</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">Monthly, for as long as an External Commercial Borrowing remains outstanding.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-secondary-fixed text-primary text-[13px] font-semibold whitespace-nowrap">Recurring · monthly</span>
                  </td>
                </tr>
                <tr className="block md:table-row p-5 md:p-0 border-t border-outline-variant/20 first:border-t-0 md:[&:first-child>*]:border-t-0 hover:bg-surface-container-low/40">
                  <th scope="row" className="block md:table-cell md:w-[22%] p-0 md:px-7 md:py-5 mb-2.5 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-xl font-bold tracking-tight text-primary text-left">Annual Performance Report</th>
                  <td className="block md:table-cell md:w-1/2 p-0 md:px-7 md:py-5 mb-3 md:mb-0 md:border-t md:border-outline-variant/20 align-top text-[16.5px] text-on-surface">For existing ODI structures, annual, for as long as the overseas entity exists.</td>
                  <td className="block md:table-cell md:w-[28%] p-0 md:px-7 md:py-5 md:border-t md:border-outline-variant/20 align-top">
                    <span className="inline-block px-3 py-1.5 rounded-[999px] bg-secondary-fixed text-primary text-[13px] font-semibold whitespace-nowrap">Recurring · annual</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-secondary text-[14px] leading-relaxed mt-6 max-w-3xl">
            A late filing can be regularised, at a cost. See{' '}
            <a href="#late-filing" className="text-primary font-semibold underline underline-offset-2">
              what a late filing costs
            </a>
            .
          </p>

          <div className="mt-6 bg-primary text-on-primary rounded-xl p-8 grid gap-5 md:grid-cols-[1.6fr_1fr] md:items-center md:gap-10">
            <p className="text-[17px] leading-relaxed text-on-primary/90">
              The event-triggered filings get missed when a transaction closes and everyone moves on. The fixed annual
              filings get missed simply because a year goes by. Both need the same thing: something tracking them that
              isn't a mental note.
            </p>
            <div className="flex flex-col gap-3">
              <p className="font-semibold text-on-primary">Want this calendar built and tracked for your specific obligations?</p>
              <a
                href={buildCalendlyUrl('inline')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
                className="self-start px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95"
              >
                Book a Consultation
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== FIRMS PORTAL REGISTRATION ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Portal mechanics</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            How do you register on the RBI FIRMS portal?
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            Filing anything on the FIRMS portal requires two separate registrations, done in sequence, and the
            distinction between them trips people up more than the filings themselves.
          </p>
          <div className="grid md:grid-cols-[1fr_auto_1fr] gap-6 items-center max-w-4xl">
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-7 shadow-sm">
              <span className="font-label text-[11px] uppercase tracking-[0.05em] text-secondary block mb-3">
                {registrationSteps[0].num}
              </span>
              <h3 className="font-bold text-[16px] text-on-surface mb-3">{registrationSteps[0].title}</h3>
              <p className="text-secondary text-[13.5px] leading-relaxed">{registrationSteps[0].body}</p>
            </div>
            <ArrowRight size={24} className="text-secondary mx-auto rotate-90 md:rotate-0" />
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-7 shadow-sm">
              <span className="font-label text-[11px] uppercase tracking-[0.05em] text-secondary block mb-3">
                {registrationSteps[1].num}
              </span>
              <h3 className="font-bold text-[16px] text-on-surface mb-3">{registrationSteps[1].title}</h3>
              <p className="text-secondary text-[13.5px] leading-relaxed">{registrationSteps[1].body}</p>
            </div>
          </div>
          <div className="mt-8 max-w-2xl rounded-xl border border-primary/20 border-l-4 border-l-primary bg-surface-container-lowest p-6">
            <p className="text-secondary text-[14.5px] leading-relaxed">
              <span className="font-bold text-primary">Logging in to the FIRMS portal:</span> the portal is at{' '}
              <a
                href="https://firms.rbi.org.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary underline underline-offset-2"
              >
                firms.rbi.org.in
              </a>
              . You sign in with the Entity User or Business User credential RBI has approved. If you don't have one yet, registration comes first, and that is where we start.
            </p>
          </div>
          <p className="mt-8 text-secondary text-[13.5px] max-w-2xl">
            Neither registration is instant. RBI verification takes time, which is exactly why registering only once
            an urgent deadline is already close creates unnecessary pressure.
          </p>
        </motion.div>
      </section>

      {/* ===== FIRMS FILING STEPS ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>FIRMS portal</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            Filing FC-GPR and FC-TRS on the FIRMS portal, step by step
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            From the foreign money arriving to the filed acknowledgement, in the order it has to happen.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { n: 1, title: 'Confirm route and pricing', body: 'Check that the investment fits the route and the price sits on the right side of fair value. This is decided before the money moves.' },
              { n: 2, title: 'Receive the funds correctly', body: "Funds arrive through banking channels into the company's account. The AD bank issues the remittance evidence and the investor KYC details used in the filing." },
              { n: 3, title: 'Allot or transfer within the window', body: 'Allot shares within 60 days of receiving the money, or refund it within 15 days. Complete the company law filings for the allotment.' },
              { n: 4, title: 'Prepare the filing pack', body: 'Valuation certificate, remittance evidence, investor KYC, company secretary certificate, and the board and shareholder approvals.' },
              { n: 5, title: 'File on FIRMS', body: 'The company submits the form on the FIRMS portal through its AD bank. Queries from the bank or the RBI are answered there.' },
              { n: 6, title: 'Keep the record and diarise the FLA return', body: 'Keep the acknowledgement with the share records. Put the FLA return, due on 15 July, in the compliance calendar.' },
            ].map((step) => (
              <div key={step.n} className="bg-surface-container-low p-7 rounded-xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold text-base mb-4">
                  {step.n}
                </div>
                <h3 className="font-bold text-[16px] text-on-surface mb-2">{step.title}</h3>
                <p className="text-secondary text-[14px] leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="bg-primary text-on-primary py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow light>How we work</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12">Our process, start to finish</h2>
          <div className="grid md:grid-cols-3 gap-px bg-on-primary/10 rounded-xl overflow-hidden">
            {processPhases.map((s) => (
              <div key={s.num} className={`p-7 ${s.emphasis ? 'bg-primary-container' : 'bg-primary'}`}>
                <span className="font-label text-[13px] text-primary-fixed block mb-3">{s.num}</span>
                <h3 className="font-bold text-[16px] mb-2">{s.title}</h3>
                <p className="text-on-primary/75 text-[13.5px] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-on-primary/10 border border-on-primary/15 rounded-xl p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <p className="text-on-primary/90 text-[15px] max-w-xl">
              The FLA return is due every year by 15 July, even without audited financials. Provisional figures work,
              waiting for a final number doesn't.
            </p>
            <a
              href={buildCalendlyUrl('process')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
              className="px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 whitespace-nowrap"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== COMPLIANCE CALENDAR ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Compliance calendar</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            Compliance calendar: from funds received to FLA return
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-10">
            Four dates to diarise for every foreign investment, in order.
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { n: 1, title: 'Funds received', when: 'Day 0', note: 'The 60 day allotment clock starts' },
              { n: 2, title: 'Shares allotted', when: 'Within 60 days of receipt', note: 'Otherwise refund within 15 days' },
              { n: 3, title: 'FC-GPR or FC-TRS filed', when: '30 days from allotment, or 60 days from a transfer', note: 'FIRMS portal' },
              { n: 4, title: 'FLA return filed', when: 'By 15 July every year', note: 'Revised return until 30 September' },
            ].map((item) => (
              <div key={item.n} className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-base mb-4">
                  {item.n}
                </div>
                <h3 className="font-bold text-[16px] text-on-surface mb-2">{item.title}</h3>
                <p className="text-on-surface text-[14.5px] font-semibold mb-3">{item.when}</p>
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== DOCUMENTS ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Preparation</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">Documents required</h2>
          <div className="max-w-2xl">
            <ul className="space-y-4 mb-8">
              {documents.map((d) => (
                <li key={d} className="flex items-start gap-3 text-on-surface text-[15px]">
                  <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <p className="text-secondary text-[14px] leading-relaxed border-t border-outline-variant/20 pt-6">
              The exact document list depends on which forms apply to your situation. We confirm the specific
              requirements once we've reviewed your cross-border transaction profile.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== COMMON MISTAKES ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Common pitfalls</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">
            Mistakes that create risk
          </h2>
          <div className="space-y-4">
            {mistakes.map((m) => (
              <div
                key={m.title}
                className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <h3 className="font-bold text-[15px] text-error mb-2">{m.title}</h3>
                <p className="text-secondary text-[14.5px] leading-relaxed">{m.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== IF THE FILING IS LATE ===== */}
      <section id="late-filing" className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <div className="max-w-4xl bg-surface-container-lowest border border-outline-variant/10 border-l-[6px] border-l-primary rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <Clock size={22} />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-primary">
                If the filing is late: the late submission fee
              </h3>
            </div>
            <p className="text-secondary leading-relaxed mb-6">
              A delayed FC-GPR is regularised by paying a late submission fee and then filing the report. For FC-GPR
              the fee is Rs 7,500 plus 0.01% of the transaction amount for each year of delay. Contraventions outside
              this route go to compounding, which takes longer and costs more. A pending filing also surfaces in due
              diligence for the next funding round.
            </p>
            <div className="grid md:grid-cols-[1fr_auto_1fr] gap-4 items-stretch">
              <div className="bg-surface border border-outline-variant/10 rounded-lg p-5">
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-secondary mb-1.5">Deadline missed</p>
                <p className="text-lg font-bold text-on-surface">FC-GPR or FC-TRS</p>
                <p className="text-secondary text-sm mt-1">Filed after the due date</p>
              </div>
              <div className="flex items-center justify-center text-primary">
                <ArrowRight size={28} className="md:rotate-0 rotate-90" />
              </div>
              <div className="bg-primary text-on-primary rounded-lg p-5">
                <p className="font-label text-[11px] uppercase tracking-[0.12em] text-primary-fixed mb-1.5">Late submission fee</p>
                <p className="text-lg font-bold">Rs 7,500 plus 0.01% a year</p>
                <p className="text-on-primary/80 text-sm mt-1">of the transaction amount, for each year of delay</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== PRICING POINTER ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Valuation and pricing</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            The valuation certificate behind the filing
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            Shares issued to a non-resident cannot be priced below fair value, and the filing is supported by a
            valuation certificate. The pricing rules for each type of transaction, and the instruments they apply
            to, are on our FDI advisory page.
          </p>
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 md:p-7 flex flex-wrap gap-4 items-center justify-between">
            <p className="text-on-surface text-[15.5px] max-w-xl m-0">
              Investing in an Indian company? Start with FDI advisory: route, sector caps, land border and pricing.
            </p>
            <Link
              to="/fema-advisory/fdi-advisory/"
              className="px-7 py-3.5 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95 whitespace-nowrap"
            >
              Go to FDI advisory
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ===== WHAT'S AT STAKE ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>What's at stake</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            Recurring lapses compound differently than one-off ones
          </h2>
          <div className="w-full bg-error-container/40 border border-error/20 rounded-2xl p-8 mt-8">
            <ul className="grid md:grid-cols-2 gap-x-8 gap-y-4">
              {stakes.map((s) => (
                <li key={s} className="flex items-start gap-3 text-on-surface text-[14.5px] leading-relaxed">
                  <ShieldAlert size={18} className="text-error shrink-0 mt-0.5" />
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* ===== BEHIND ON FILINGS ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Behind on filings?</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-8">
            Multiple years behind? This is fixable
          </h2>
          <div className="max-w-3xl bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-8 shadow-sm">
            <p className="text-secondary text-[15px] leading-relaxed mb-4">
              A multi-year backlog of missed or inconsistent RBI filings feels bigger than it usually is once it's
              actually mapped out. This is a real, common situation, not a rare edge case, and it's fixable through a
              structured reconciliation: identifying every filing that should have happened, gathering the underlying
              data, and filing what's outstanding.
            </p>
            <p className="text-secondary text-[15px] leading-relaxed">
              The goal isn't just clearing the backlog. It's leaving you with a clean compliance history and a
              calendar that prevents the same situation from building up again.
            </p>
          </div>
          <div className="mt-8">
            <a
              href={buildCalendlyUrl('inline')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
              className="inline-block px-7 py-3.5 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-primary text-on-primary py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow light>Why choose us</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 max-w-2xl">
            Proactive by design, not scrambled after the fact
          </h2>
          <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-stretch mb-12">
            <div className="space-y-5 text-on-primary/85 text-[15.5px] leading-relaxed max-w-xl">
              <p>
                We handle the entire spread of RBI and FEMA reporting as one team, rather than fragmented,
                form-by-form engagements that leave the connections between filings unmanaged. Our compliance
                calendar approach is proactive by design, filings get prepared before the deadline arrives.
              </p>
              <p>
                We coordinate across multiple banking relationships as a matter of course, and we have real,
                practical experience cleaning up multi-year backlogs.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex-1 flex flex-col justify-between bg-on-primary/10 border border-on-primary/15 rounded-xl p-5">
                <div className="text-2xl font-extrabold">250+</div>
                <div className="text-on-primary/70 text-[13px]">
                  RBI/FEMA filings handled across FC, FCGPR, FCTRS, FLA, and ECB
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-between bg-on-primary/10 border border-on-primary/15 rounded-xl p-5">
                <div className="text-2xl font-extrabold">20+</div>
                <div className="text-on-primary/70 text-[13px]">Multi-year compliance backlogs reconciled and regularized</div>
              </div>
              <div className="flex-1 flex flex-col justify-between bg-on-primary/10 border border-on-primary/15 rounded-xl p-5">
                <div className="text-2xl font-extrabold">6+</div>
                <div className="text-on-primary/70 text-[13px]">Years of FIRMS portal and AD bank coordination experience</div>
              </div>
            </div>
          </div>
          <a
            href={buildCalendlyUrl('why_choose')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
            className="inline-block px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95"
          >
            Book a Consultation
          </a>
        </motion.div>
      </section>

      {/* ===== REVIEWED BY =====
          Per client instruction (CLAUDE.md rule #11): no individual reviewer
          name is displayed anywhere on the site. Firm-level attribution only. */}
      <section className="py-14">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <div className="max-w-3xl flex items-center gap-4 bg-surface-container-lowest border border-outline-variant/15 rounded-xl p-5 shadow-sm">
            <div className="w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-[15px] shrink-0">
              CA
            </div>
            <p className="text-secondary text-[13.5px] leading-relaxed">
              <strong className="text-on-surface">Reviewed by Cash Stream Advisors,</strong> Chartered Accountants
              with 6+ years handling RBI and FEMA reporting compliance.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== WHAT WE CHECK BEFORE WE FILE ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Our process</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            What we check before we file
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-10">
            Four checks on every FC-GPR and FC-TRS, before the form goes to the AD bank.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { chip: 'Check 1', title: 'The right form', body: 'New shares go on FC-GPR, shares already in issue go on FC-TRS. A wrong form means a refiling and a fresh clock.' },
              { chip: 'Check 2', title: 'Dates', body: 'Receipt of funds, allotment and transfer dates, matched against the 30 and 60 day clocks.' },
              { chip: 'Check 3', title: 'Instrument terms', body: 'Conversion terms and warrant terms are fixed at issue and match the shareholder agreement.' },
              { chip: 'Check 4', title: 'Documents agree', body: 'Investor names, amounts and bank references are identical across the remittance evidence, the KYC and the board records.' },
            ].map((item) => (
              <div key={item.chip} className="bg-surface-container-low p-7 rounded-xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                  {item.chip}
                </span>
                <h3 className="font-bold text-[16px] text-on-surface mb-2">{item.title}</h3>
                <p className="text-secondary text-[14px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== CASE STUDIES ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Real outcomes</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">Case studies</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl">
            <div className="bg-primary text-on-primary p-7 rounded-xl">
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-primary-fixed block mb-3">
                Manufacturing Company · 3-Year Reconciliation
              </span>
              <h3 className="text-xl font-bold mb-3">Full Compliance History Restored</h3>
              <p className="text-on-primary/80 text-[15px] leading-relaxed mb-5">
                A mid-sized manufacturing company with FDI, an overseas subsidiary, and an ECB had three years of
                inconsistent RBI filings. We reconciled and regularized the full compliance history and set up an
                ongoing calendar.
              </p>
              <Link
                to="/about-us/case-studies/manufacturing-fdi-ecb-rbi-reconciliation/"
                className="font-bold text-primary-fixed inline-flex items-center gap-2"
              >
                Read the complete case study
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-primary text-on-primary p-7 rounded-xl">
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-primary-fixed block mb-3">
                First-Time Foreign-Funded Startup
              </span>
              <h3 className="text-xl font-bold mb-3">Penalty Avoided Entirely</h3>
              <p className="text-on-primary/80 text-[15px] leading-relaxed mb-5">
                A startup was guided through FIRMS portal registration and its first FLA return within days of the
                deadline, avoiding a penalty entirely.
              </p>
              <Link
                to="/about-us/case-studies/startup-fla-return-firms-registration/"
                className="font-bold text-primary-fixed inline-flex items-center gap-2"
              >
                Read the complete case study
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Common questions</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-10">
            Frequently Asked Questions
          </h2>
          <div className="border-t border-outline-variant/30 max-w-3xl">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div key={faq.q} className="border-b border-outline-variant/30">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : i)}
                    className="w-full py-5 flex justify-between items-center gap-6 text-left"
                    aria-expanded={open}
                  >
                    <span className="font-semibold text-primary text-[15.5px]">{faq.q}</span>
                    <Plus
                      size={20}
                      className={`text-primary-fixed-dim shrink-0 transition-transform ${open ? 'rotate-45' : ''}`}
                    />
                  </button>
                  <p className={`pb-6 text-secondary text-[15px] leading-relaxed max-w-3xl ${open ? '' : 'hidden'}`}>{faq.a}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* ===== FINAL CTA + RELATED SERVICES ===== */}
      <section className="bg-primary text-on-primary py-20 md:py-24 text-center">
        <div className="max-w-screen-2xl mx-auto px-8">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-5">
            Know What Needs Filing, or Behind on Filings?
          </h2>
          <p className="text-on-primary/85 text-lg mb-10 max-w-xl mx-auto">
            We handle the FIRMS portal registration, the filing itself, and the calendar that keeps you current going
            forward.
          </p>
          <a
            href={buildCalendlyUrl('final_cta')} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
            className="inline-block px-8 py-4 rounded-lg font-bold bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 mb-10"
          >
            Book a Consultation
          </a>
          <div className="text-on-primary/60 text-[13px] flex flex-wrap items-center justify-center gap-2">
            <Link to="/fema-advisory/odi-advisory/" className="underline hover:text-on-primary">
              ODI Advisory
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/fema-advisory/fdi-advisory/" className="underline hover:text-on-primary">
              FDI Advisory
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/fema-advisory/fema-compliance/" className="underline hover:text-on-primary">
              FEMA Compliance
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/international-taxation/foreign-company-tax-return/" className="underline hover:text-on-primary">
              Foreign Company Tax Return in India
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
