import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, Plus, ArrowRight, CheckCircle2, ShieldAlert, TrendingUp, Building2, Rocket, Repeat, Clock } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import SEO from '../components/SEO';
import { whatsappUrlForPath } from '../utils/whatsapp';

const WHATSAPP_URL = whatsappUrlForPath('/fema-advisory/fdi-advisory/');

const SITE = 'https://cashstreamadvisors.com';
const pageUrl = `${SITE}/fema-advisory/fdi-advisory/`;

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
    <div className="flex flex-wrap items-center gap-5">
      <a
        href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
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
        className={`font-bold text-sm md:text-base underline underline-offset-4 ${
          invert ? 'text-on-primary' : 'text-primary'
        }`}
      >
        Talk to a Tax Expert on WhatsApp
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
    title: 'A funding round is closing, route unconfirmed',
    body: 'Whether the sector allows automatic route, or needs government approval first, needs an answer before the round closes.',
  },
  {
    title: 'Fresh shares, or buying from an existing shareholder',
    body: 'Two different transactions with two different filing forms, treating them the same is a common, avoidable error.',
  },
  {
    title: "Pricing needs to meet FEMA's fair value requirements",
    body: "The issue or transfer price isn't a negotiating point, it's a compliance requirement with a specific methodology.",
  },
  {
    title: 'Investment from a land-border country',
    body: 'This triggers mandatory government approval regardless of sector, catching people who assumed sector alone decided the route.',
  },
  {
    title: 'A filing deadline was missed',
    body: 'The moment shares were allotted or transferred, a clock started, and it\'s already run out.',
  },
];

const whoNeedsThis = [
  {
    icon: <TrendingUp size={20} />,
    title: 'Raising Capital',
    body: "Indian companies raising capital from VC or PE funds, strategic investors, or a promoter's overseas relatives.",
  },
  {
    icon: <Building2 size={20} />,
    title: 'Investing In India',
    body: 'Foreign companies or individuals investing in an Indian subsidiary or joint venture.',
  },
  {
    icon: <Rocket size={20} />,
    title: 'Startups Fundraising',
    body: 'Startups doing a funding round with foreign investor participation.',
  },
  {
    icon: <Repeat size={20} />,
    title: 'Share Transfers',
    body: 'Companies undertaking share transfers between resident and non-resident shareholders.',
  },
];

const formFork = [
  { name: 'FC-GPR', body: 'Fresh shares or convertible instruments issued to a non-resident, a primary issuance. Filed within 30 days of allotment.', hi: true },
  { name: 'FC-TRS', body: 'Existing shares transferred between a resident and a non-resident, a secondary transaction. Generally filed within 60 days of transfer.', hi: false },
];

const routeFork = [
  { name: 'Automatic Route', body: 'Covers most sectors by default, no prior government approval needed, just correct reporting within the deadline.', hi: true },
  { name: 'Government Approval', body: 'Applies where the sector requires it, or, regardless of sector, wherever the investment originates from a land-border country.', hi: false },
];

const processSteps = [
  { num: '01', title: 'Determine the Route', body: "Automatic or government approval, based on sector and the investor's country of origin." },
  { num: '02', title: 'Advise on Pricing', body: 'Fair valuation under an internationally accepted methodology, for unlisted companies specifically.', emphasis: true },
  { num: '03', title: 'File FC-GPR or FC-TRS', body: 'Fresh allotment or share transfer, whichever applies, prepared and filed on the FIRMS portal.' },
  { num: '04', title: 'Coordinate with the AD Bank', body: 'KYC, reporting, and any escrow or holding requirements the transaction calls for.' },
  { num: '05', title: 'File Within the Timeline', body: 'Generally 30 days of allotment for FC-GPR, 60 days of transfer for FC-TRS.' },
  { num: '06', title: 'Advise on Downstream Reporting', body: 'Where the Indian company has further foreign investment implications for its own subsidiaries.' },
];

const documents = [
  'Board and shareholder resolutions approving the investment or allotment',
  'Valuation report from a SEBI-registered merchant banker or chartered accountant',
  'Foreign Inward Remittance Certificate (FIRC) and KYC report from the AD bank',
  "Share certificate, statutory auditor's certificate, incorporation and shareholding documents",
  'FC-GPR or FC-TRS forms and annexures on the FIRMS portal',
  'Sectoral approval documentation, where the government route applies',
];

const mistakes = [
  { title: 'Missing the FC-GPR/FC-TRS Deadline', body: 'The most commonly missed deadline in FDI compliance, and the most commonly compounded violation as a result.' },
  { title: 'Pricing Shares Incorrectly', body: 'Below fair value for a fresh issue, or above fair value for a transfer, both violate pricing guidelines regardless of intent.' },
  { title: 'Not Checking the Entry Route Upfront', body: 'Automatic versus government approval needs confirming before the round closes, not discovered mid-transaction.' },
  { title: 'Overlooking the Land-Border Rule', body: "Applies regardless of sector, and it's easy to miss if only the sector was checked." },
  { title: 'Treating Downstream Investment as Exempt', body: "If the Indian company invests further using foreign-funded capital, that's a separate reporting event." },
];

const stakes = [
  'Penalty exposure under FEMA, up to three times the amount involved, plus a daily penalty for a continuing contravention',
  'Your AD bank may refuse to process the inward remittance, or any subsequent transaction',
  'A compounding application becomes necessary, an added cost timely filing would have avoided',
  'Delays or complications in future funding rounds',
  'Investor due diligence in a later round surfaces the gap, complicating negotiations',
];

const faqs = [
  {
    q: 'How do I know if my sector is under the automatic route or needs government approval?',
    a: 'Most sectors fall under the automatic route by default, but specific sectors are carved out under the FDI policy and require prior government approval. This needs checking against the current sectoral list for your specific business, not assumed either way.',
  },
  {
    q: 'How is the fair value of shares determined for FDI pricing?',
    a: 'Through an internationally accepted valuation methodology, applied by a SEBI-registered merchant banker or chartered accountant, for unlisted companies. The issue or transfer price then has to meet FEMA\'s fair value requirements based on that valuation.',
  },
  {
    q: "What's the difference between FC-GPR and FC-TRS, and which one applies to me?",
    a: 'FC-GPR applies to a fresh issue of shares to a non-resident. FC-TRS applies to a transfer of existing shares between a resident and a non-resident. The section above on which form, which route covers both in more detail.',
  },
  {
    q: 'What happens if I miss the FC-GPR or FC-TRS filing deadline?',
    a: 'It becomes a FEMA contravention, which generally needs to be regularized through a compounding application. This is fixable, but it\'s a real, added cost and process that filing on time would have avoided.',
  },
  {
    q: 'Does an investment from a land-border-sharing country need special approval?',
    a: 'Yes, regardless of sector. This is one of the most commonly overlooked triggers, since people often check only whether their sector requires approval and stop there.',
  },
  {
    q: 'What is downstream investment, and does it need separate reporting?',
    a: "If an Indian company that has already received foreign investment goes on to invest in another Indian entity itself, that's a downstream investment, and it has its own reporting requirement. It isn't automatically covered by the original FDI filing.",
  },
  {
    q: 'Do you advise foreign investors based outside India, like the US, UK, UAE, Singapore, or Germany?',
    a: 'Yes. We regularly advise both the Indian company receiving investment and foreign investors based in these and other jurisdictions, coordinating directly with overseas counsel or advisors where needed.',
  },
  {
    q: 'What ongoing compliance applies after the initial FDI filing?',
    a: 'The annual Foreign Liabilities and Assets (FLA) return is the main recurring obligation, required even for dormant companies that received FDI in a prior year, alongside any downstream investment reporting that applies.',
  },
  {
    q: 'What is the full form of FC-GPR and FC-TRS?',
    a: 'FC-GPR, also written FCGPR, stands for Foreign Currency Gross Provisional Return. It reports the issue of shares or convertible instruments by an Indian company to a person resident outside India. FC-TRS stands for Foreign Currency Transfer of Shares. It reports a transfer of shares between a resident and a non-resident. Both are filed on the RBI FIRMS portal.',
  },
  {
    q: 'What is the FIRMS portal and who files on it?',
    a: "FIRMS is the RBI's Foreign Investment Reporting and Management System. The Indian company that received the foreign investment, or the resident party in a share transfer, submits FC-GPR and FC-TRS there through its AD Category I bank. Queries from the bank or the RBI are answered on the same portal.",
  },
  // PENDING CA CONFIRMATION: FC-TRS 60 day clock, earlier of transfer or receipt of funds
  {
    q: 'What is the deadline to file FC-GPR and FC-TRS?',
    a: 'FC-GPR is due within 30 days of allotting the shares. FC-TRS is due within 60 days of the transfer or of receiving the funds, whichever is earlier. Separately, shares must be allotted within 60 days of receiving the money, or the money is refunded within the next 15 days.',
  },
  // PENDING CA CONFIRMATION: late submission fee formula, and whether it applies to FC-TRS the same way
  {
    q: 'What is the late submission fee for FC-GPR?',
    a: 'A delayed FC-GPR is regularised by paying a late submission fee and then filing the report. For FC-GPR the fee is Rs 7,500 plus 0.01% of the transaction amount for each year of delay. Late FC-TRS filings are also regularised through the late submission route. Cases outside it go to compounding.',
  },
  // PENDING CA CONFIRMATION: valuation certifier, chartered accountant or SEBI registered merchant banker
  {
    q: 'Who can certify the valuation for FDI pricing?',
    a: 'Shares issued to a non-resident cannot be priced below fair value, and the price is supported by a valuation certificate. The valuation must follow an internationally accepted pricing methodology and be certified by an eligible professional, such as a chartered accountant or a SEBI registered merchant banker. We confirm who qualifies for your deal.',
  },
  // PENDING CA CONFIRMATION: FLA revised return window to 30 September
  {
    q: 'When is the FLA return due, and who must file it?',
    a: 'The FLA return, the annual return on Foreign Liabilities and Assets, is due by 15 July each year. Every Indian company that has received foreign investment files it with the RBI for the previous financial year, even if no new investment came in during the year. A revised return can be filed until 30 September.',
  },
];

export default function FdiAdvisory() {
  const [openFaq, setOpenFaq] = useState(-1);

  const structuredData = [
    {
      '@type': ['Service', 'AccountingService'],
      '@id': `${pageUrl}#service`,
      name: 'Foreign Direct Investment (FDI) Advisory',
      serviceType: 'Foreign Direct Investment (FDI) Advisory',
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
        { '@type': 'ListItem', position: 3, name: 'FDI Advisory', item: pageUrl },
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
        title="FDI Advisory: FC-GPR & FC-TRS Filing | Cash Stream Advisors"
        description="CA-led FDI advisory for Indian companies and foreign investors: entry route, pricing, FC-GPR and FC-TRS filing on FIRMS, and FLA return. Book a consultation."
        url={pageUrl}
        structuredData={structuredData}
      />

      {/* ===== HERO ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center" {...revealProps}>
          <div className="max-w-2xl">
            <Eyebrow>FEMA Advisory · FDI Advisory</Eyebrow>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.05] text-primary mb-6">
              Foreign Direct Investment (FDI) Advisory
            </h1>
            <p className="text-xl md:text-2xl text-on-surface font-semibold leading-snug mb-5">
              FC-GPR and FC-TRS filing on the RBI FIRMS portal, entry route and pricing, handled by a Chartered
              Accountant.
            </p>
            <p className="text-lg md:text-xl text-secondary leading-relaxed mb-10">
              When a non-resident invests in the equity of an Indian company, the clock starts running the moment
              shares are allotted or transferred, not when someone gets around to the paperwork. We structure the
              investment, confirm the route and the pricing, and file correctly with the RBI within the deadline,
              before it becomes a compliance gap that costs more to fix than it would have to get right.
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
                  <div className="font-bold text-[14px] text-on-surface mb-1">Series A closed within RBI timelines</div>
                  <div className="text-[12.5px] text-secondary leading-relaxed">
                    Valuation, FC-GPR filing, and downstream investment reporting.
                  </div>
                </div>
              </div>
              <div className="flex-1 min-w-[240px] flex items-start gap-3 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-4 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 size={14} className="text-on-primary-fixed" strokeWidth={3} />
                </div>
                <div>
                  <div className="font-bold text-[14px] text-on-surface mb-1">Contravention avoided</div>
                  <div className="text-[12.5px] text-secondary leading-relaxed">
                    Secondary share transfer to overseas family member, done correctly.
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
                <div className="text-sm text-on-primary/70 mb-1">Startup Series A, Foreign VC</div>
                <div className="text-xl font-bold">Filed Within RBI Timelines</div>
              </div>
              <div>
                <div className="text-sm text-on-primary/70 mb-1">Overseas Family Share Transfer</div>
                <div className="text-xl font-bold">Contravention Avoided</div>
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
                How is foreign investment reported to the RBI?
              </h2>
              <p className="text-secondary leading-relaxed text-lg">
                Foreign investment in an Indian company is reported to the RBI on the FIRMS portal. File Form FC-GPR
                within 30 days of allotting shares to a non-resident and Form FC-TRS within 60 days of a share
                transfer between a resident and a non-resident. Late filing attracts a late submission fee.
              </p>
            </div>
            <div className="bg-primary text-on-primary rounded-xl p-7 flex flex-col gap-4">
              <p className="font-label text-[11px] uppercase tracking-[0.16em] text-primary-fixed">
                Not sure which form applies?
              </p>
              <p className="text-xl font-bold leading-snug">
                Send us the deal papers. We confirm the form, the deadline and the pricing position.
              </p>
              <a
                href={CONTACT_INFO.calendlyUrl}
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

      {/* ===== FDI REPORTING AT A GLANCE ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>FDI reporting at a glance</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            FC-GPR, FC-TRS and FLA return: forms and deadlines
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-8">
            Each deadline runs from the date shown, not from the day the paperwork is ready.
          </p>
          <div className="border border-outline-variant/10 rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left min-w-[760px]">
                <caption className="sr-only">FC-GPR, FC-TRS and FLA return forms and deadlines</caption>
                <thead>
                  <tr className="bg-primary text-on-primary font-label text-[11px] uppercase tracking-wider">
                    <th scope="col" className="px-6 py-3.5 font-semibold">Report</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">What it covers</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Deadline</th>
                    <th scope="col" className="px-6 py-3.5 font-semibold">Filed on</th>
                  </tr>
                </thead>
                <tbody className="bg-surface">
                  <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                    <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Form FC-GPR</th>
                    <td className="px-6 py-3.5 text-secondary align-top">Fresh issue of shares or convertible instruments to a non-resident</td>
                    <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Within 30 days of allotment</td>
                    <td className="px-6 py-3.5 text-secondary align-top">FIRMS portal, through the AD bank</td>
                  </tr>
                  {/* PENDING CA CONFIRMATION: FC-TRS 60 day clock runs from the earlier of transfer or receipt of funds */}
                  <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                    <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Form FC-TRS</th>
                    <td className="px-6 py-3.5 text-secondary align-top">Transfer of shares between a resident and a non-resident</td>
                    <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Within 60 days of the transfer or receipt of funds, whichever is earlier</td>
                    <td className="px-6 py-3.5 text-secondary align-top">FIRMS portal, through the AD bank</td>
                  </tr>
                  <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                    <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Allotment window</th>
                    <td className="px-6 py-3.5 text-secondary align-top">Shares to be allotted after the foreign money arrives</td>
                    <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Within 60 days of receipt, or refund within 15 days</td>
                    <td className="px-6 py-3.5 text-secondary align-top">Company records and the AD bank</td>
                  </tr>
                  {/* PENDING CA CONFIRMATION: FLA revised return window to 30 September */}
                  <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                    <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">FLA return</th>
                    <td className="px-6 py-3.5 text-secondary align-top">Annual return on Foreign Liabilities and Assets</td>
                    <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">By 15 July every year</td>
                    <td className="px-6 py-3.5 text-secondary align-top">RBI online return portal</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-secondary text-sm leading-relaxed mt-6 max-w-4xl">
            Pricing cannot be below fair value for shares issued to a non-resident, and a valuation certificate
            supports it. A late filing can be regularised, at a cost. See{' '}
            <a href="#late-filing" className="text-primary font-semibold underline underline-offset-2">
              what a late filing costs
            </a>
            .
          </p>
          <div className="mt-8 bg-primary text-on-primary rounded-xl p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <p className="text-on-primary/90 text-[15px] max-w-xl">
              Funds already received or shares already allotted? The clock is running. Send us the dates and we will
              tell you where you stand.
            </p>
            <a
              href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
              className="px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 whitespace-nowrap"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== FDI IN INDIA, IN PLAIN TERMS ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The basics</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            FDI in India, in plain terms
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-10">
            Four definitions that decide how a foreign investment is structured and reported.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-surface-container-low p-7 rounded-xl border-t-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                Meaning
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">What is FDI?</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                Investment by a person resident outside India in the equity instruments of an Indian company.
              </p>
              <p className="text-secondary text-[13.5px] leading-relaxed">
                Equity instruments means equity shares, fully and compulsorily convertible preference shares and
                debentures, and share warrants, under the FEMA (Non-Debt Instruments) Rules, 2019.
              </p>
            </div>
            <div className="bg-surface-container-low p-7 rounded-xl border-t-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                Comparison
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">FDI vs FPI</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                FDI is a lasting stake in the company. FPI is portfolio investment in listed securities.
              </p>
              {/* PENDING CA CONFIRMATION: FPI threshold, below 10% of paid up equity capital per investor */}
              <p className="text-secondary text-[13.5px] leading-relaxed">
                A foreign portfolio investor's holding in a listed company stays below 10% of its paid-up equity
                capital. Above that level it is treated as FDI and follows the FDI route and pricing rules.
              </p>
            </div>
            <div className="bg-surface-container-low p-7 rounded-xl border-t-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                Route
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">Automatic route</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                No prior government approval is needed.
              </p>
              <p className="text-secondary text-[13.5px] leading-relaxed">
                Most sectors are open under the automatic route, up to the sectoral cap. The investment is still
                reported to the RBI on time and the pricing rules still apply.
              </p>
            </div>
            <div className="bg-surface-container-low p-7 rounded-xl border-t-4 border-primary shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                Route
              </span>
              <h3 className="font-bold text-[17px] text-on-surface mb-2">Government route</h3>
              <p className="text-on-surface text-[14.5px] leading-relaxed mb-3">
                Prior government approval is required before the money comes in.
              </p>
              {/* PENDING CA CONFIRMATION: Press Note 2 of 2026 wording for the land border rule */}
              <p className="text-secondary text-[13.5px] leading-relaxed">
                It applies to certain sectors, and to investment from an entity in, or with beneficial ownership in,
                a country that shares a land border with India (Press Note 3 of 2020). Press Note 2 of 2026 eased
                parts of this, so we confirm the current position for each deal.
              </p>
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
            Structuring, pricing, and filing inbound investment
          </h2>
          <div className="grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
            <div className="space-y-5 text-secondary text-[15.5px] leading-relaxed max-w-2xl">
              <p>
                Foreign Direct Investment is what happens when a non-resident invests in the equity or convertible
                instruments of an Indian company. It's governed by the FEMA (Non-Debt Instruments) Rules, 2019,
                alongside the sector-specific FDI policy, with reporting to the RBI through the FIRMS portal.
              </p>
              <p>
                We help structure the investment, the entry route, the pricing, and the sectoral position, and make
                sure it's reported correctly and on time, whether that's a fresh share issuance, a transfer between
                resident and non-resident shareholders, or a downstream investment by a company that has already
                received foreign funding itself.
              </p>
            </div>
            <div className="bg-primary text-on-primary rounded-2xl p-8 shadow-xl">
              <p className="text-lg leading-relaxed">
                The clock on your filing deadline starts the moment shares are allotted or transferred, not when the
                paperwork gets organized. Missing it can hold up your next funding round.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ===== LAND-BORDER RULE UPDATE ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>What's changed recently</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-8">
            The land-border rule, clarified in 2026
          </h2>
          {/* PENDING CA CONFIRMATION: Press Note 2 of 2026 wording for the land border rule */}
          <p className="text-secondary text-[15.5px] leading-relaxed max-w-3xl mb-8">
            The land-border-country approval requirement, introduced by Press Note 3 of 2020, has been eased and
            clarified through Press Note 2 of 2026, issued by the DPIIT in March 2026. The core rule hasn't
            disappeared: investment from a country sharing a land border with India, or where beneficial ownership
            traces back to such a country, still triggers mandatory government approval regardless of sector.
          </p>
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-8 shadow-sm max-w-3xl">
            <p className="text-on-surface text-[14.5px] leading-relaxed">
              The specific mechanics of the 2026 clarification are still being confirmed before being stated as
              settled guidance.{' '}
              <strong className="text-on-surface">
                What hasn't changed: the land-border trigger itself remains real, and it's independent of the sector
                your business operates in.
              </strong>
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== WHO NEEDS THIS ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Selection criteria</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">Who needs this</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whoNeedsThis.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-secondary-container flex items-center justify-center text-primary mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-[15px] text-on-surface mb-2">{item.title}</h3>
                <p className="text-secondary text-[13.5px] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== SIGNATURE ELEMENT: TWO INDEPENDENT PAIRED FORKS ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Two separate decisions</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            Which form, which route?
          </h2>
          <p className="text-secondary text-[15.5px] max-w-2xl mb-10">
            Two separate decisions need answering before anything gets filed, and they're often confused with each
            other.
          </p>
          <div className="grid md:grid-cols-2 gap-7">
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-7 shadow-sm">
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-secondary block mb-4">Decision 1</span>
              <h3 className="font-bold text-[17px] text-on-surface mb-5">Which form: FC-GPR or FC-TRS?</h3>
              <div className="flex flex-col gap-0.5 rounded-lg overflow-hidden">
                {formFork.map((opt) => (
                  <div key={opt.name} className={`p-5 ${opt.hi ? 'bg-primary text-on-primary' : 'bg-secondary-container'}`}>
                    <div className={`font-mono font-bold text-[13px] mb-1.5 ${opt.hi ? 'text-primary-fixed' : 'text-primary'}`}>{opt.name}</div>
                    <p className={`text-[13.5px] leading-relaxed ${opt.hi ? 'text-on-primary/85' : 'text-secondary'}`}>{opt.body}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-7 shadow-sm">
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-secondary block mb-4">Decision 2</span>
              <h3 className="font-bold text-[17px] text-on-surface mb-5">Which route: automatic or approval?</h3>
              <div className="flex flex-col gap-0.5 rounded-lg overflow-hidden">
                {routeFork.map((opt) => (
                  <div key={opt.name} className={`p-5 ${opt.hi ? 'bg-primary text-on-primary' : 'bg-secondary-container'}`}>
                    <div className={`font-mono font-bold text-[13px] mb-1.5 ${opt.hi ? 'text-primary-fixed' : 'text-primary'}`}>{opt.name}</div>
                    <p className={`text-[13.5px] leading-relaxed ${opt.hi ? 'text-on-primary/85' : 'text-secondary'}`}>{opt.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-4 flex-wrap">
            <span className="text-on-surface font-semibold text-[15px]">Not sure which form or which route applies to your transaction?</span>
            <a
              href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
              className="px-7 py-3.5 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== INSTRUMENTS AND PRICING ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Instruments and pricing</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            The instrument decides whether it counts as FDI, and which pricing rule applies
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-10">
            Choose the instrument first. Getting it wrong can move the whole investment out of the FDI route.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { chip: 'Counts as FDI', title: 'Equity shares', q: 'The standard instrument.', w: 'Issued to a non-resident at or above fair value and reported on Form FC-GPR.' },
              { chip: 'Counts as FDI', title: 'Compulsorily convertible preference shares', q: 'Common in venture rounds.', w: 'They must convert into equity. The conversion price, or the formula for it, is fixed at the time of issue and has to meet the pricing rule on that date.' },
              { chip: 'Counts as FDI', title: 'Compulsorily convertible debentures', q: 'Debt in form, equity in substance.', w: 'The same conversion and pricing logic applies. The terms must be fixed upfront, not left to be agreed later.' },
              { chip: 'Counts as FDI', title: 'Share warrants', q: 'A right to subscribe later.', w: 'The terms and the timeline for the balance consideration are fixed at issue and reported correctly.' },
            ].map((item) => (
              <div key={item.title} className="bg-surface-container-lowest p-7 rounded-xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block mb-4">
                  {item.chip}
                </span>
                <h3 className="font-bold text-[16px] text-on-surface mb-2">{item.title}</h3>
                <p className="text-on-surface text-[14px] leading-relaxed mb-2">{item.q}</p>
                <p className="text-secondary text-[13.5px] leading-relaxed">{item.w}</p>
              </div>
            ))}
            {/* PENDING CA CONFIRMATION: optionally convertible or redeemable instruments treated as debt, not FDI */}
            <div className="md:col-span-2 lg:col-span-3 bg-surface-container-lowest p-7 rounded-xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
              <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-error bg-error-container/40 px-3 py-1.5 rounded-full inline-block mb-4">
                Not FDI
              </span>
              <h3 className="font-bold text-[16px] text-on-surface mb-2">Optionally convertible or redeemable instruments</h3>
              <p className="text-on-surface text-[14px] leading-relaxed mb-2">Treated as debt, not as equity.</p>
              <p className="text-secondary text-[13.5px] leading-relaxed">
                They fall under the external commercial borrowing rules, not the FDI route, and are reported
                differently. A term sheet that mixes the two needs review before money moves.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <h3 className="text-2xl font-extrabold tracking-tight text-primary mb-6">Pricing rules by transaction</h3>
            <div className="border border-outline-variant/10 rounded-xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left min-w-[640px]">
                  <caption className="sr-only">Pricing rules for FDI transactions</caption>
                  <thead>
                    <tr className="bg-primary text-on-primary font-label text-[11px] uppercase tracking-wider">
                      <th scope="col" className="px-6 py-3.5 font-semibold">Transaction</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Pricing rule</th>
                      <th scope="col" className="px-6 py-3.5 font-semibold">Supported by</th>
                    </tr>
                  </thead>
                  {/* PENDING CA CONFIRMATION: valuation certifier, chartered accountant or SEBI registered merchant banker */}
                  <tbody className="bg-surface">
                    <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                      <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Issue of shares to a non-resident</th>
                      <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Not below fair value</td>
                      <td className="px-6 py-3.5 text-secondary align-top">Valuation certificate</td>
                    </tr>
                    <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                      <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Transfer from a resident to a non-resident</th>
                      <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Not below fair value</td>
                      <td className="px-6 py-3.5 text-secondary align-top">Valuation certificate</td>
                    </tr>
                    <tr className="border-t border-outline-variant/15 hover:bg-surface-container-lowest">
                      <th scope="row" className="px-6 py-3.5 font-bold text-primary text-left align-top">Transfer from a non-resident to a resident</th>
                      <td className="px-6 py-3.5 font-label font-semibold text-on-surface align-top">Not above fair value</td>
                      <td className="px-6 py-3.5 text-secondary align-top">Valuation certificate</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <p className="text-secondary text-sm leading-relaxed mt-6 max-w-4xl">
              The valuation follows an internationally accepted pricing methodology and is certified by an eligible
              professional. We confirm who qualifies for your deal and the valuation date that applies.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== THE 60-DAY RULE ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The deadline most people miss</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">
            The 60-day rule most people don't know about
          </h2>
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-8 shadow-sm max-w-3xl space-y-4">
            <p className="text-secondary text-[14.5px] leading-relaxed">
              There's a deadline that comes before the FC-GPR filing deadline, and it's the one that actually catches
              people off guard. Once a foreign investor's funds are received, the shares themselves must be issued
              within <strong className="text-on-surface">60 days</strong> of that receipt. If they aren't, the company
              is required to refund the money to the investor within 15 days after that window closes.
            </p>
            <p className="text-secondary text-[14.5px] leading-relaxed">
              This means the real clock starts at the moment the money arrives, not the moment someone decides to
              formalize the allotment.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== PROCESS ===== */}
      <section className="bg-primary text-on-primary py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow light>How we work</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-12">Our process, start to finish</h2>
          <div className="grid md:grid-cols-3 gap-px bg-on-primary/10 rounded-xl overflow-hidden">
            {processSteps.map((s) => (
              <div key={s.num} className={`p-7 ${s.emphasis ? 'bg-primary-container' : 'bg-primary'}`}>
                <span className="font-label text-[13px] text-primary-fixed block mb-3">{s.num}</span>
                <h3 className="font-bold text-[16px] mb-2">{s.title}</h3>
                <p className="text-on-primary/75 text-[13.5px] leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 bg-on-primary/10 border border-on-primary/15 rounded-xl p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <p className="text-on-primary/90 text-[15px] max-w-xl">
              Pricing guidelines are non-negotiable. Get the valuation done properly before finalizing the investment
              amount, not after.
            </p>
            <a
              href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
              className="px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 whitespace-nowrap"
            >
              Book a Consultation
            </a>
          </div>
        </motion.div>
      </section>

      {/* ===== FILING ON THE FIRMS PORTAL, STEP BY STEP ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>FIRMS portal</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            Filing on the FIRMS portal, step by step
          </h2>
          <p className="text-secondary max-w-3xl leading-relaxed mb-10">
            From the first term sheet to the filed acknowledgement, in the order it has to happen.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { n: 1, title: 'Confirm route and pricing', body: 'Check the sector, the cap and whether a land border link needs approval. Fix the price against a valuation.' },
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
          {/* PENDING CA CONFIRMATION: FIRMS steps and filing pack, company submits through its AD bank with remittance evidence, KYC report and company secretary certificate */}
          <p className="text-secondary text-sm leading-relaxed mt-8 max-w-4xl">
            Also issuing shares to a foreign parent or taking an overseas loan? See{' '}
            <Link to="/fema-advisory/form-fc-rbi-reporting/" className="text-primary font-semibold underline underline-offset-2">
              Form FC and RBI reporting
            </Link>{' '}
            and{' '}
            <Link to="/fema-advisory/fema-compliance/" className="text-primary font-semibold underline underline-offset-2">
              FEMA compliance
            </Link>
            .
          </p>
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
              The exact document list depends on whether this is a fresh issuance or a transfer, and whether
              government approval is required. We confirm the specific requirements once we've reviewed your
              transaction.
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

      {/* ===== WHAT'S AT STAKE ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>What's at stake</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            The exposure compounds the longer it sits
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

          {/* ===== IF THE FILING IS LATE ===== */}
          <div id="late-filing" className="max-w-4xl mt-10 bg-surface-container-lowest border border-outline-variant/10 border-l-[6px] border-l-primary rounded-xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-11 h-11 rounded-lg bg-secondary-container flex items-center justify-center text-primary shrink-0">
                <Clock size={22} />
              </div>
              <h3 className="text-xl md:text-2xl font-extrabold tracking-tight text-primary">
                If the filing is late: the late submission fee
              </h3>
            </div>
            {/* PENDING CA CONFIRMATION: late submission fee formula, and whether the same formula applies to FC-TRS */}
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

      {/* ===== ONGOING COMPLIANCE: FLA RETURN ===== */}
      <section className="bg-surface-container-lowest py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Ongoing compliance</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-10">
            It doesn't end at filing
          </h2>
          <div className="bg-surface-container-lowest border border-outline-variant/10 rounded-2xl p-8 shadow-sm max-w-3xl">
            <p className="text-secondary text-[14.5px] leading-relaxed">
              FC-GPR or FC-TRS filing isn't the end of the compliance picture. Companies that have received foreign
              investment also need to file an annual{' '}
              <strong className="text-on-surface">Foreign Liabilities and Assets return, the FLA return</strong>,
              due <strong className="text-on-surface">15 July</strong> each year, a recurring obligation that
              applies even to dormant companies that received FDI in a prior year and have had no activity since.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ===== COMPLIANCE CALENDAR ===== */}
      <section className="py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Compliance calendar</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-primary mb-4">
            FDI compliance calendar: from funds received to FLA return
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
                {/* PENDING CA CONFIRMATION (item 4 only): FLA revised return window to 30 September */}
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-primary bg-secondary-fixed/60 px-3 py-1.5 rounded-full inline-block">
                  {item.note}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="bg-primary text-on-primary py-20 md:py-24">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow light>Why choose us</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-8 max-w-2xl">
            Pricing and route confirmed before the round closes
          </h2>
          <div className="max-w-2xl mb-12">
            <p className="text-on-primary/85 text-[15.5px] leading-relaxed">
              We have hands-on experience structuring funding rounds for startups and established businesses alike,
              and we coordinate closely with AD banks and valuers to keep the FIRMS portal filing on schedule rather
              than catching problems after a deadline has already passed.
            </p>
          </div>
          <a
            href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
            className="inline-block px-7 py-3.5 rounded-lg font-bold text-sm bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95"
          >
            Book a Consultation
          </a>
        </motion.div>
      </section>

      {/* ===== REVIEWED BY (firm-only, no individual named per CLAUDE.md rule #11) ===== */}
      <section className="py-14 md:py-16">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <div className="max-w-3xl flex items-center gap-4 bg-surface-container-lowest border border-outline-variant/10 rounded-xl p-5 shadow-sm">
            <div className="w-11 h-11 rounded-full bg-primary flex items-center justify-center shrink-0">
              <span className="text-on-primary font-bold text-sm">CA</span>
            </div>
            <p className="text-secondary text-[13.5px] leading-relaxed">
              <strong className="text-on-surface">Reviewed by Cash Stream Advisors</strong>, 6+ years advising on FDI
              and FEMA compliance.
            </p>
          </div>
          {/* Per client instruction: no individual reviewer name is displayed, firm-level attribution only. */}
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
            Six checks on every FC-GPR and FC-TRS, before the form goes to the AD bank.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { chip: 'Check 1', title: 'Route and sector cap', body: 'The cap and the route as they stood on the date of investment, not as they stand today.' },
              { chip: 'Check 2', title: 'Land border and beneficial ownership', body: 'Whether any investor in the chain triggers the government route.' },
              { chip: 'Check 3', title: 'Price against fair value', body: 'The valuation date, the method and whether the price sits on the right side of fair value.' },
              { chip: 'Check 4', title: 'Dates', body: 'Receipt of funds, allotment and transfer dates, matched against the 30 and 60 day clocks.' },
              { chip: 'Check 5', title: 'Instrument terms', body: 'Conversion terms and warrant terms are fixed at issue and match the shareholder agreement.' },
              { chip: 'Check 6', title: 'Documents agree', body: 'Investor names, amounts and bank references are identical across the remittance evidence, the KYC and the board records.' },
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
          <p className="text-secondary text-sm leading-relaxed mt-8 max-w-4xl">
            Selling to an overseas buyer? See{' '}
            <Link to="/fema-advisory/odi-advisory/" className="text-primary font-semibold underline underline-offset-2">
              ODI advisory
            </Link>{' '}
            for outbound investment and{' '}
            <Link to="/international-taxation/foreign-company-tax-return/" className="text-primary font-semibold underline underline-offset-2">
              foreign company tax return in India
            </Link>{' '}
            for the tax side.
          </p>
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
                Startup · Series A, Foreign VC
              </span>
              <h3 className="text-xl font-bold mb-3">Filed Within RBI Timelines</h3>
              <p className="text-on-primary/80 text-[15px] leading-relaxed mb-5">
                A startup closing a Series A round with a foreign VC fund was guided through valuation, FC-GPR filing,
                and downstream investment reporting for its own subsidiary, all within RBI timelines.
              </p>
              <Link
                to="/about-us/case-studies/fdi-startup-series-a-foreign-vc/"
                className="font-bold text-primary-fixed inline-flex items-center gap-2"
              >
                Read the complete case study
                <ArrowRight size={16} />
              </Link>
            </div>
            <div className="bg-primary text-on-primary p-7 rounded-xl">
              <span className="font-label text-[11px] uppercase tracking-[0.12em] text-primary-fixed block mb-3">
                Overseas Family Member · Secondary Transfer
              </span>
              <h3 className="text-xl font-bold mb-3">Contravention Avoided</h3>
              <p className="text-on-primary/80 text-[15px] leading-relaxed mb-5">
                A secondary share transfer to an overseas family member was guided through FC-TRS filing and pricing
                compliance, avoiding a contravention an earlier informal transfer had nearly caused.
              </p>
              <Link
                to="/about-us/case-studies/fdi-overseas-family-fctrs-transfer/"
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
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-5">Reported Correctly, and on Time</h2>
          <p className="text-on-primary/85 text-lg mb-10 max-w-xl mx-auto">
            Send us the term sheet or the share transfer details. We confirm the route, the pricing and the filing
            deadline, and tell you what to do next.
          </p>
          <a
            href={CONTACT_INFO.calendlyUrl} target="_blank" rel="noopener noreferrer" data-ga-event="book_consultation_click"
            className="inline-block px-8 py-4 rounded-lg font-bold bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 mb-6"
          >
            Book a Consultation
          </a>
          <p className="mb-10">
            <a href={WHATSAPP_URL} className="font-semibold text-on-primary underline underline-offset-4">
              Talk to a Tax Expert on WhatsApp
            </a>
          </p>
          <div className="text-on-primary/60 text-[13px] flex flex-wrap items-center justify-center gap-2">
            <Link to="/fema-advisory/odi-advisory/" className="underline hover:text-on-primary">
              ODI Advisory
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/fema-advisory/form-fc-rbi-reporting/" className="underline hover:text-on-primary">
              Form FC / RBI Reporting
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/fema-advisory/fema-compliance/" className="underline hover:text-on-primary">
              FEMA Compliance
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/international-taxation/foreign-company-tax-return/" className="underline hover:text-on-primary">
              Foreign Company Tax Return in India
            </Link>
            <span className="opacity-40">·</span>
            <Link to="/contract-review/" className="underline hover:text-on-primary">
              Contract Review
            </Link>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
