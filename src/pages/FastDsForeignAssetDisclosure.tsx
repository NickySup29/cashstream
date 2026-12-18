import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Plus } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { buildCalendlyUrl } from '../utils/calendly';
import SEO from '../components/SEO';

const pageUrl =
  'https://cashstreamadvisors.com/international-taxation/fast-ds-foreign-asset-disclosure/';

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`font-label text-xs uppercase tracking-[0.16em] font-semibold mb-4 flex items-center gap-3 ${
        light ? 'text-primary-fixed' : 'text-secondary'
      }`}
    >
      <span className={`inline-block w-5 h-px ${light ? 'bg-primary-fixed' : 'bg-outline'}`} />
      {children}
    </span>
  );
}

function BookConsultButton({ invert = false }: { invert?: boolean }) {
  return (
    <a
      href={buildCalendlyUrl('inline')}
      target="_blank"
      rel="noopener noreferrer"
      data-ga-event="book_consultation_click"
      className={`px-7 py-3.5 rounded-lg font-bold text-sm md:text-base transition-all active:scale-95 inline-flex items-center gap-2 ${
        invert
          ? 'bg-surface-container-lowest text-primary hover:bg-surface-bright'
          : 'bg-primary text-on-primary hover:bg-primary-container'
      }`}
    >
      <Mail size={16} />
      Book a Consultation
    </a>
  );
}

/* ===================== SELF-CHECK (signature element) ===================== */

type QKey = 1 | 2 | 3 | 4 | 5;

const selfCheckQuestions: { n: QKey; q: string; help?: string }[] = [
  {
    n: 1,
    q: 'Were you resident in India in the year you earned the income or bought the asset?',
    help: 'NRIs and RNORs: you can still qualify. See the eligibility note below.',
  },
  { n: 2, q: 'Is the foreign income or asset missing from your Indian return?' },
  {
    n: 3,
    q: 'Was the asset bought from income already taxed in India, or earned abroad while you were non-resident?',
    help: 'Answer No if it came from untaxed income.',
  },
  {
    n: 4,
    q: 'Is the total within the cap for your route?',
    help: 'Rs 1 crore if the money was untaxed. Rs 5 crore if it was taxed or explained.',
  },
  {
    n: 5,
    q: 'Has a Black Money Act assessment on this asset been completed, or is it linked to proceeds of crime under PMLA?',
    help: 'A pending proceeding does not bar a declaration. Only a completed assessment or proceeds of crime does.',
  },
];

const resultRows: { id: string; ifText: string; thenText: string }[] = [
  {
    id: 'r-a',
    ifText: 'Untaxed foreign income or asset, total up to Rs 1 crore',
    thenText: 'Category A is the likely route: 60% of the declared value.',
  },
  {
    id: 'r-b',
    ifText: 'Taxed or explained asset, only Schedule FA missed, up to Rs 5 crore',
    thenText: 'Category B is the likely route: Rs 1 lakh.',
  },
  {
    id: 'r-no',
    ifText:
      'Over the caps, or a completed Black Money Act assessment, or proceeds of crime under PMLA',
    thenText: 'Not eligible. Book a consultation to look at other routes.',
  },
  {
    id: 'r-rev',
    ifText: 'Became resident in FY 2025-26 and missed only first-year reporting',
    thenText: 'The revised return route may apply (Supplementary FAQ Q68). Confirm facts first.',
  },
  {
    id: 'r-nri',
    ifText: 'Not resident in the year of the income or the asset, now NRI or RNOR',
    thenText: 'Eligibility depends on your residency history. We check this first.',
  },
  {
    id: 'r-none',
    ifText: 'Nothing is missing from your Indian return',
    thenText: 'FAST-DS is not for you. Nothing to declare.',
  },
];

type VerdictKey = 'A' | 'B' | 'NO' | 'NRI' | 'NONE';

const verdictText: Record<VerdictKey, { rowId: string; text: string }> = {
  A: { rowId: 'r-a', text: 'Category A is the likely route: 60% of the declared value. Confirm with a fact call.' },
  B: { rowId: 'r-b', text: 'Category B is the likely route: a flat Rs 1 lakh. Confirm with a fact call.' },
  NO: { rowId: 'r-no', text: 'Not eligible on these answers. Book a consultation to look at other routes.' },
  NRI: { rowId: 'r-nri', text: 'Eligibility depends on your residency history. We check this first.' },
  NONE: { rowId: 'r-none', text: 'Nothing is missing from your return, so FAST-DS is not for you.' },
};

function computeVerdict(answers: Partial<Record<QKey, 'y' | 'n'>>): VerdictKey | null {
  if (Object.keys(answers).length < 5) return null;
  if (answers[2] === 'n') return 'NONE';
  if (answers[5] === 'y' || answers[4] === 'n') return 'NO';
  if (answers[1] === 'n') return 'NRI';
  return answers[3] === 'y' ? 'B' : 'A';
}

function SelfCheck() {
  const [answers, setAnswers] = useState<Partial<Record<QKey, 'y' | 'n'>>>({});
  const verdict = useMemo(() => computeVerdict(answers), [answers]);

  const answer = (n: QKey, v: 'y' | 'n') => setAnswers((prev) => ({ ...prev, [n]: v }));
  const reset = () => setAnswers({});

  const activeRowId = verdict ? verdictText[verdict].rowId : null;

  return (
    <div>
      <ol className="grid gap-3.5 mb-7 list-none p-0">
        {selfCheckQuestions.map((item) => (
          <li
            key={item.n}
            className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-5 shadow-sm grid gap-3 md:grid-cols-[44px_1fr_auto] md:items-center md:gap-4"
          >
            <span className="w-11 h-11 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center font-bold text-base shrink-0">
              {item.n}
            </span>
            <h3 className="m-0 text-[15.5px] leading-snug font-semibold text-on-surface">
              {item.q}
              {item.help && (
                <span className="block mt-1 text-[13.5px] font-normal text-secondary">
                  {item.help}
                </span>
              )}
            </h3>
            <div className="flex gap-2.5" role="group" aria-label={`Question ${item.n}`}>
              {(['y', 'n'] as const).map((v) => {
                const pressed = answers[item.n] === v;
                return (
                  <button
                    key={v}
                    type="button"
                    onClick={() => answer(item.n, v)}
                    aria-pressed={pressed}
                    className={`font-bold text-sm min-w-[76px] px-4 py-2.5 rounded-[999px] border-2 transition-colors ${
                      pressed
                        ? 'bg-primary border-primary text-on-primary'
                        : 'bg-surface-container-lowest border-outline-variant/30 text-primary hover:border-outline'
                    }`}
                  >
                    {v === 'y' ? 'Yes' : 'No'}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>

      <div
        role="status"
        aria-live="polite"
        className={`mb-6 px-6 py-5 rounded-2xl border ${
          verdict
            ? 'bg-primary border-primary text-on-primary'
            : 'bg-secondary-fixed border border-dashed border-outline text-primary'
        }`}
      >
        <strong
          className={`block font-label text-[11px] uppercase tracking-[0.14em] mb-1.5 ${
            verdict ? 'text-primary-fixed' : 'text-secondary'
          }`}
        >
          Your likely route
        </strong>
        <span className="text-[16px] leading-relaxed">
          {verdict
            ? verdictText[verdict].text
            : 'Answer all five questions to see the row that fits you.'}
        </span>
        {verdict && (
          <button
            type="button"
            onClick={reset}
            className="ml-3 underline underline-offset-4 text-[14px] font-medium"
          >
            Start again
          </button>
        )}
      </div>

      <div className="rounded-xl border border-outline-variant/15 shadow-sm overflow-hidden bg-surface-container-lowest">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-surface-container-low">
                <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                  If
                </th>
                <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                  Then
                </th>
              </tr>
            </thead>
            <tbody>
              {resultRows.map((row) => (
                <tr
                  key={row.id}
                  className={`border-b border-outline-variant/20 last:border-b-0 ${
                    activeRowId === row.id ? 'bg-secondary-fixed' : ''
                  }`}
                >
                  <th scope="row" className="px-6 py-4 text-primary align-top font-semibold text-left">
                    {row.ifText}
                  </th>
                  <td className="px-6 py-4 text-secondary align-top">{row.thenText}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="mt-5 text-[15px] leading-relaxed text-secondary max-w-3xl">
        <strong className="text-on-surface">NRIs and RNORs.</strong> A person who was resident in
        the relevant year qualifies. A non-resident or an RNOR qualifies if they were resident in
        the year the income relates to, or in the year the asset was acquired (CBDT FAQs Q6 to
        Q8). Our{' '}
        <Link
          to="/international-taxation/nri-tax-relocation-advisory/"
          className="font-semibold text-tertiary underline-offset-4 hover:underline"
        >
          NRI Tax and Relocation Advisory
        </Link>{' '}
        team handles residency history as part of every declaration.
      </p>

      <div className="mt-8 bg-primary text-on-primary rounded-2xl p-6 md:px-8 flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-[17px] leading-relaxed max-w-xl">
          Your result is a starting point. A fact call confirms the route before you commit to a
          value.
        </p>
        <BookConsultButton invert />
      </div>
    </div>
  );
}

/* ===================== DATA ===================== */

const whatIsRows: { pill: string; pillClass: string; covers: string; limit: string; pay: string }[] = [
  {
    pill: 'Category A',
    pillClass: 'bg-primary text-on-primary',
    covers: 'Foreign income or an asset that was never offered to tax',
    limit: 'Up to Rs 1 crore in aggregate',
    pay: '30% tax plus an equal additional amount, so 60% of the declared value',
  },
  {
    pill: 'Category B',
    pillClass: 'bg-tertiary-fixed text-tertiary',
    covers:
      'A foreign asset bought from taxed or explained income, or while non-resident, where only Schedule FA reporting was missed',
    limit: 'Up to Rs 5 crore in aggregate',
    pay: 'A flat Rs 1 lakh for all eligible assets and years',
  },
  {
    pill: 'The window',
    pillClass: 'bg-secondary-fixed text-primary border border-outline',
    covers: 'Open 16 August 2026 to 31 December 2026',
    limit: 'Valued as on 31 March 2026',
    pay: 'No declaration after 31 December 2026',
  },
];

const decisionRows: { situation: string; route: string; cost: string; source: string }[] = [
  {
    situation:
      'Foreign bank accounts with a combined balance never above Rs 20 lakh in the year, from disclosed funds',
    route:
      'Exempt from the Rs 10 lakh Schedule FA penalty and prosecution. A declaration is still needed if the account holds undisclosed income.',
    cost: 'No FAST-DS payment on the exempt part',
    source: 'Supplementary FAQ Q67',
  },
  {
    situation: 'Became resident in FY 2025-26 and made first-year omissions',
    route: 'Revised return for AY 2026-27 (FY 2025-26) by 31 March 2027',
    cost: 'Tax on the corrected return',
    source: 'Supplementary FAQ Q68',
  },
  {
    situation: 'Older years of missed Schedule FA, assets bought with taxed money',
    route: 'Category B',
    cost: 'Rs 1 lakh',
    source: 'Supplementary FAQs Q82, Q83',
  },
  {
    situation: 'Untaxed foreign income or assets',
    route: 'Category A',
    cost: '60% of the declared value',
    source: 'CBDT FAQ Q17',
  },
  {
    situation: 'Total above the caps',
    route: 'Not eligible for FAST-DS',
    cost: 'Other routes to be reviewed',
    source: 'CBDT FAQs Q16, Q20',
  },
];

const noUseList: { bold: string; rest: string }[] = [
  { bold: 'Your total is above the cap.', rest: 'Above Rs 1 crore for Category A, or above Rs 5 crore for Category B.' },
  { bold: 'The asset is linked to proceeds of crime', rest: 'under a PMLA proceeding.' },
  {
    bold: 'A Black Money Act assessment is complete',
    rest: 'for the same asset or year. A pending proceeding does not bar a declaration (Supplementary FAQs Q88, Q89).',
  },
  { bold: 'Nothing is missing from your return.', rest: 'There is nothing to declare.' },
  { bold: 'You cannot give a good-faith value.', rest: 'Every figure in Form 1 is verified under the form.' },
];

const processSteps: { n: number; title: string; body: string; day: string; who: string }[] = [
  {
    n: 1,
    title: 'Fact call and eligibility check',
    body: 'A 15 minute call on residency, assets and how the money was taxed. We tell you the likely route.',
    day: 'Day 1',
    who: 'You and CSA',
  },
  {
    n: 2,
    title: 'Document list and secure upload',
    body: 'You send the documents listed below. We review them for gaps.',
    day: 'Day 1 to 2',
    who: 'You send, CSA reviews',
  },
  {
    n: 3,
    title: 'Valuation and currency conversion',
    body: "We convert values at the notified rate. A recognised valuer's report is needed for property or unquoted shares.",
    day: 'Day 2 to 5',
    who: 'CSA, valuer where needed',
  },
  {
    n: 4,
    title: 'Draft Form 1 with you',
    body: 'You review every figure, because Form 1 is verified.',
    day: 'Day 5 to 6',
    who: 'You and CSA',
  },
  {
    n: 5,
    title: 'File Form 1 on the e-Filing portal',
    body: 'On the e-Filing portal: e-File, Income Tax Forms, File Income Tax Forms, then Forms as per other Acts. We keep the acknowledgment.',
    day: 'Day 6 to 7',
    who: 'CSA files, you verify',
  },
  {
    n: 6,
    title: 'Forms 2 and 3: pay and report',
    body: 'We prepare challan ITNS 289. You pay. We report the payment in Form 3.',
    day: 'After the Form 2 order',
    who: 'You pay, CSA reports',
  },
  {
    n: 7,
    title: 'Form 4 certificate',
    body: 'Form 4 follows within one month from the end of the month in which Form 3 is submitted. We track it and hand it to you with your file.',
    day: 'After payment',
    who: 'CSA',
  },
];

const documentsNeeded = [
  'Passport and residency history',
  'Foreign statements as on 31 March 2026',
  'Purchase proofs for each asset',
  'Indian tax returns already filed',
  'Valuation report, if you hold property or unquoted shares',
];

const govTimelineRows: { step: string; deadline: string }[] = [
  { step: 'Form 1', deadline: 'By 31 December 2026' },
  { step: 'Form 2 order', deadline: 'Within one month from the end of the month in which Form 1 is submitted' },
  { step: 'Payment', deadline: 'Within two months from the end of the month in which Form 2 is received' },
  {
    step: 'Extra time and outer limit',
    deadline:
      'Up to two more months, with simple interest at 1% a month or part. Outer limit four months from the end of the month in which the order was passed',
  },
];

const exampleTimeline: { when: string; due: string; what: string }[] = [
  { when: 'Form 1 filed', due: '30 Dec 2026', what: 'Declaration and verification.' },
  { when: 'Form 2 by', due: '31 Jan 2027', what: 'Order within one month of the end of December.' },
  { when: 'Pay by', due: '31 Mar 2027', what: 'Two months from the end of the month of receipt.' },
  { when: 'Outer date', due: '31 May 2027', what: 'With extra time at 1% a month or part.' },
];

const patterns: { title: string; body: string; likely: string }[] = [
  {
    title: 'RSUs and ESPP shares in a US brokerage account',
    body: "An engineer's RSUs vested while resident and were taxed through payroll. The shares sit in a US brokerage account that never appeared in Schedule FA.",
    likely: 'Category B.',
  },
  {
    title: 'Returning NRI with a US 401(k) and IRA',
    body: 'The accounts were opened while non-resident. After returning to India they were never reported in Schedule FA.',
    likely:
      'Category B for the accounts. Income earned in resident years that was never offered to tax is reviewed separately and may fall in Category A.',
  },
  {
    title: 'Rent or interest abroad never offered to tax',
    body: 'A resident earned rental or interest income overseas for several years and left it out of every Indian return.',
    likely: 'Category A.',
  },
];

const faqs: { q: string; a: string }[] = [
  {
    q: 'Is FAST-DS 2026 open and what is the last date?',
    a: '<p>Yes. It opened on 16 August 2026 and closes on 31 December 2026. No declaration can be filed after that date (CBDT FAQs Q3, Q10). We found no extension notified as at 14 December 2026.</p>',
  },
  {
    q: 'Who can declare under FAST-DS, including NRIs and RNORs?',
    a: '<p>A person resident in India in the relevant year can declare. A non-resident or an RNOR can declare if they were resident in the year the income relates to, or the year the asset was acquired (CBDT FAQs Q6 to Q8).</p>',
  },
  {
    q: 'What is the difference between Category A and Category B?',
    a: '<p>Category A covers foreign income or assets never offered to tax, up to Rs 1 crore, at 60% of the declared value. Category B covers assets bought from taxed or explained income, or while non-resident, where only Schedule FA was missed, up to Rs 5 crore, at a flat Rs 1 lakh.</p>',
  },
  {
    q: 'How much will I pay under FAST-DS?',
    a: '<p>Category A: 30% tax plus an equal additional amount, 60% in total. Category B: a flat Rs 1 lakh for all eligible assets and years (Supplementary FAQs Q82, Q83).</p>',
  },
  {
    q: 'Do I need to declare a small foreign bank account up to Rs 20 lakh?',
    a: '<p>Foreign bank accounts whose combined balance never exceeded Rs 20 lakh at any time in the year are exempt from the Rs 10 lakh Schedule FA penalty and from prosecution. A declaration is not needed if the deposits came from disclosed sources. It is needed if the account holds undisclosed income (Supplementary FAQ Q67).</p>',
  },
  {
    q: 'Is FAST-DS better than a revised return?',
    a: '<p>Not as a general rule. The revised return route covers one case: a person who became resident in FY 2025-26 can fix uncredited interest and Schedule FA omissions through a revised return for AY 2026-27, filed on or before 31 March 2027 (Supplementary FAQ Q68). Book a consultation so we can confirm your facts.</p>',
  },
  {
    q: 'Can I declare RSUs, ESPP shares or a US brokerage account?',
    a: '<p>Yes, these are foreign assets. The category depends on how the money was taxed. Shares bought from taxed salary where only Schedule FA was missed point to Category B. Untaxed income earned on the account points to Category A.</p>',
  },
  {
    q: 'What documents do I need for Form 1?',
    a: '<p>Your passport and residency history, foreign statements as on 31 March 2026, purchase proofs, Indian returns already filed, and a valuation report for property or unquoted shares.</p>',
  },
  {
    q: 'I have a Black Money Act proceeding pending. Can I still declare?',
    a: '<p>Yes. A pending proceeding does not bar a declaration. A completed Black Money Act assessment for the year, or proceeds of crime under PMLA, does (Supplementary FAQs Q88, Q89). If you pay before the assessment order, the declared amount is not added to income. Send copies of the forms to the Assessing Officer in time.</p>',
  },
  {
    q: 'How long do I have to pay after the order?',
    a: '<p>Two months from the end of the month in which you receive Form 2 (CBDT FAQ Q41). A further period of up to two months is allowed, with simple interest at 1% for each month or part of a month of delay. The outer limit is four months from the end of the month in which the order was passed (CBDT FAQs Q42 to Q44). If payment is not made in that time, the declaration is void (ITNS 289 FAQs Q8, Q9).</p>',
  },
  {
    q: 'What does immunity cover?',
    a: '<p>Immunity from further tax, penalty and prosecution under the Black Money Act 2015, only for what you declared, after a valid declaration and timely payment (CBDT FAQ Q48; Supplementary FAQs Q53, Q54).</p>',
  },
  {
    q: 'What if I miss 31 December 2026?',
    a: '<p>You cannot declare after that date. Black Money Act proceedings can then apply: 30% tax plus a 90% penalty (120%) on what would have been Category A, and a Rs 10 lakh penalty for each asset not disclosed in Schedule FA (Supplementary FAQ Q66).</p>',
  },
  {
    q: 'How much does a CA charge for FAST-DS?',
    a: '<p>Our fee depends on the number of assets, the countries involved and whether a valuation report is needed. We confirm it in writing after the first fact call. The government amount is separate.</p>',
  },
];

const stripHtml = (value: string) =>
  value
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim();

/* ===================== PAGE ===================== */

export default function FastDsForeignAssetDisclosure() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32">
      <SEO
        title="FAST-DS 2026: Foreign Asset Disclosure Help from CAs"
        description="Declare foreign assets under FAST-DS by 31 Dec 2026. Check Category A (60%) or B (Rs 1 lakh), Form 1 eligibility and what our CAs handle."
        url={pageUrl}
        structuredData={[
          {
            '@type': ['Service', 'AccountingService'],
            '@id': `${pageUrl}#service`,
            name: 'FAST-DS 2026 Foreign Asset Disclosure Advisory',
            serviceType:
              'Foreign Assets of Small Taxpayers Disclosure Scheme (FAST-DS) declaration advisory and filing',
            description:
              'CA-led advisory and filing support for residents, returning NRIs and RNORs declaring foreign assets and foreign income under FAST-DS 2026 before 31 December 2026.',
            provider: {
              '@id': 'https://cashstreamadvisors.com/#professional-service',
            },
            areaServed: 'IN',
            url: pageUrl,
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${pageUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://cashstreamadvisors.com/' },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'International Taxation',
                item: 'https://cashstreamadvisors.com/international-taxation/',
              },
              {
                '@type': 'ListItem',
                position: 3,
                name: 'FAST-DS 2026 Foreign Asset Disclosure',
                item: pageUrl,
              },
            ],
          },
          {
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: stripHtml(faq.a) },
            })),
          },
        ]}
      />

      {/* SECTION 1: HERO */}
      <section className="max-w-screen-2xl mx-auto px-8 mb-24">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <motion.div {...revealProps}>
            <p className="text-sm text-secondary mb-4">
              <Link to="/international-taxation/" className="text-primary hover:underline">
                International Taxation
              </Link>{' '}
              / FAST-DS 2026
            </p>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-primary leading-[1.05] mb-5">
              FAST-DS 2026: Declare Your Foreign Assets{' '}
              <span className="text-tertiary">Before 31 December</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary leading-relaxed mb-7 max-w-2xl">
              FAST-DS is a one-time window to declare foreign assets or foreign income that is
              missing from your Indian return. Depending on your facts you pay 60% of the declared
              value (Category A) or a flat Rs 1 lakh (Category B). We handle the declaration end to
              end.
            </p>
            <div className="bg-surface-container-lowest border border-outline-variant/15 border-l-4 border-l-primary rounded-xl p-5 mb-6 max-w-xl shadow-sm">
              <strong className="block text-lg text-primary mb-1">Last date: 31 December 2026</strong>
              <span className="text-[14.5px] text-secondary">
                No declaration can be filed after it. Source: CBDT FAQs, checked 14 December 2026.
              </span>
            </div>
            <p className="text-[15.5px] font-semibold text-on-surface mb-6 max-w-xl">
              Got the Income Tax Department email on foreign assets? This page tells you what to do
              next.
            </p>
            <div className="flex flex-wrap items-center gap-5 mb-7">
              <BookConsultButton />
              <a
                href="#self-check"
                className="font-semibold text-primary text-[15.5px] underline underline-offset-4"
              >
                Check your route in five questions
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[14.5px] text-secondary mb-5">
              {['CA-led team', 'Last reviewed 14 December 2026', 'Official sources linked at the foot'].map(
                (item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-tertiary" />
                    {item}
                  </li>
                ),
              )}
            </ul>
            <p className="text-[13px] text-secondary max-w-xl">
              General information. Nothing on this page is advice for your specific case.
            </p>
          </motion.div>

          <motion.aside
            {...revealProps}
            aria-label="FAST-DS at a glance"
            className="bg-surface-container-lowest border border-outline-variant/15 rounded-[1.75rem] p-7 shadow-md lg:rotate-1"
          >
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="font-label text-xs font-semibold tracking-[0.08em] px-3 py-1.5 rounded-[999px] bg-primary text-on-primary">
                FAST-DS 2026
              </span>
              <span className="text-[13.5px] text-secondary">Form 1, filed online</span>
            </div>
            <p className="font-label text-xs uppercase tracking-[0.14em] font-semibold text-secondary mb-2">
              Declaration window
            </p>
            <div className="flex items-center gap-3 mb-5">
              <b className="font-headline font-semibold text-xl text-primary whitespace-nowrap">16 Aug</b>
              <span className="flex-1 h-1 rounded-full bg-gradient-to-r from-tertiary to-primary" />
              <b className="font-headline font-semibold text-xl text-primary whitespace-nowrap">31 Dec 2026</b>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="rounded-2xl p-4 bg-primary text-on-primary">
                <p className="font-label text-[11px] uppercase tracking-[0.12em] font-semibold opacity-85 mb-1.5">
                  Category A
                </p>
                <p className="font-headline font-bold text-4xl leading-none mb-2">60%</p>
                <p className="text-[13.5px] opacity-90 leading-snug">of the declared value. Up to Rs 1 crore.</p>
              </div>
              <div className="rounded-2xl p-4 bg-tertiary-fixed text-tertiary">
                <p className="font-label text-[11px] uppercase tracking-[0.12em] font-semibold opacity-85 mb-1.5">
                  Category B
                </p>
                <p className="font-headline font-bold text-4xl leading-none mb-2">Rs 1 lakh</p>
                <p className="text-[13.5px] opacity-90 leading-snug">flat for all assets. Up to Rs 5 crore.</p>
              </div>
            </div>
            <p className="text-center text-[13px] text-secondary">Assets valued as on 31 March 2026</p>
          </motion.aside>
        </div>
      </section>

      {/* SECTION 2: WHAT IS FAST-DS */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="what-is-fast-ds">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The short answer</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-6 max-w-3xl">
            What is FAST-DS 2026?
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-8 max-w-4xl">
            The Foreign Assets of Small Taxpayers Disclosure Scheme, 2026 (FAST-DS) is a one-time
            window under Chapter IV (sections 130 to 144) of the Finance Act 2026. It runs from 16
            August to 31 December 2026. It lets you declare foreign assets or foreign income that
            are not in your Indian return, pay a fixed amount, and receive immunity under the Black
            Money Act 2015 for what you declared. The Rules were notified by CBDT Notification No.
            114/2026 on 14 August 2026. You file an electronic Form 1 on the income tax portal.
            Assets are valued as on 31 March 2026.
          </p>
          <div className="rounded-xl border border-outline-variant/15 shadow-sm overflow-hidden bg-surface">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Route
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      What it covers
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Limit
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      What you pay
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {whatIsRows.map((row) => (
                    <tr key={row.pill} className="border-b border-outline-variant/20 last:border-b-0">
                      <th scope="row" className="px-6 py-4 align-top text-left">
                        <span
                          className={`inline-flex font-label text-[11px] font-bold px-3 py-1 rounded-[999px] whitespace-nowrap ${row.pillClass}`}
                        >
                          {row.pill}
                        </span>
                      </th>
                      <td className="px-6 py-4 text-secondary align-top">{row.covers}</td>
                      <td className="px-6 py-4 text-secondary align-top">{row.limit}</td>
                      <td className="px-6 py-4 text-secondary align-top">{row.pay}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 text-[14.5px] text-secondary max-w-3xl">
            Sources: CBDT FAQs Q15 to Q17, Supplementary FAQs Q66, Q82 and Q83, checked 14 December
            2026.
          </p>
          <p className="mt-6">
            <a href="#self-check" className="font-semibold text-primary underline underline-offset-4">
              Not sure which route fits? Run the five-question check below.
            </a>
          </p>
        </motion.div>
      </section>

      {/* SECTION 3: SELF-CHECK (signature element) */}
      <section className="py-20 md:py-24" id="self-check">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Self-check</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            Which FAST-DS route fits you? <span className="text-tertiary">Five questions.</span>
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-9 max-w-2xl">
            Answer on this page. Nothing is sent to us and nothing is stored.
          </p>
          <SelfCheck />
        </motion.div>
      </section>

      {/* SECTION 4: CATEGORY A VS B */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="category-a-vs-b">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The two categories</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            Category A or Category B: <span className="text-tertiary">what you pay and what you must show</span>
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-9 max-w-2xl">
            The category follows how the money was taxed, not how large the asset is.
          </p>
          <div className="grid gap-6 md:grid-cols-2 mb-9">
            <article className="rounded-[1.6rem] p-8 bg-primary text-on-primary shadow-sm">
              <p className="font-label text-[12.5px] uppercase tracking-[0.14em] font-semibold opacity-85 mb-1">
                Category A
              </p>
              <p className="font-headline font-bold text-6xl md:text-7xl leading-none tracking-tight mb-2">
                60%
              </p>
              <p className="text-lg font-bold mb-3">of the declared value</p>
              <p className="opacity-90 leading-relaxed mb-5">
                Foreign income or an asset never offered to tax. Up to Rs 1 crore in aggregate. 30%
                tax plus an equal additional amount. You must show the income or asset and its
                value as on 31 March 2026.
              </p>
              <div className="rounded-xl p-4 bg-on-primary/10 border border-dashed border-on-primary/35">
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold opacity-85 block mb-2">
                  Illustration, not a client
                </span>
                <p className="text-[15px] mb-2">Rs 10 lakh of foreign interest was never shown in the Indian return.</p>
                <div className="font-label text-[14px] font-semibold flex flex-wrap gap-2 items-center">
                  <span>Tax <b>Rs 3 lakh</b></span>
                  <span>+</span>
                  <span>Additional <b>Rs 3 lakh</b></span>
                  <span>=</span>
                  <span><b>Rs 6 lakh</b></span>
                </div>
              </div>
            </article>
            <article className="rounded-[1.6rem] p-8 bg-surface border border-outline-variant/15 shadow-sm">
              <p className="font-label text-[12.5px] uppercase tracking-[0.14em] font-semibold text-secondary mb-1">
                Category B
              </p>
              <p className="font-headline font-bold text-5xl md:text-6xl leading-none tracking-tight text-primary mb-2">
                Rs 1 lakh
              </p>
              <p className="text-lg font-bold text-primary mb-3">flat, for all assets and years</p>
              <p className="text-secondary leading-relaxed mb-5">
                A foreign asset bought from taxed or explained income, or while non-resident, where
                only Schedule FA was missed. Up to Rs 5 crore in aggregate. You must show the asset
                came from taxed or explained income, or from the time you were non-resident.
              </p>
              <div className="rounded-xl p-4 bg-surface-container-lowest border border-dashed border-outline">
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary block mb-2">
                  Illustration, not a client
                </span>
                <p className="text-[15px] text-on-surface mb-2">
                  A US brokerage account was bought from taxed Indian salary. Schedule FA was never
                  filed in any year.
                </p>
                <div className="font-label text-[14px] font-semibold text-on-surface flex flex-wrap gap-2 items-center">
                  <span>All years, all eligible assets</span>
                  <span>=</span>
                  <span><b>Rs 1 lakh</b></span>
                </div>
              </div>
            </article>
          </div>
          <div className="bg-primary text-on-primary rounded-2xl p-7 md:px-8 mb-6">
            <h3 className="text-lg font-bold mb-3">Valuation rules you should know</h3>
            <p className="opacity-90 leading-relaxed mb-3">
              The USD rate is Rs 94.6543. It is the rate of 30 March 2026, because no RBI reference
              rate was published on 31 March 2026 (Supplementary FAQ Q55).
            </p>
            <p className="opacity-90 leading-relaxed">
              A 20% tolerance applies under Rule 5(2). If your declared value rests on a recognised
              valuer's report and the Assessing Officer later finds a higher value, the declaration
              is not invalid for that reason alone, as long as the difference is within 20% of the
              declared value. It applies to immovable property and not to bank accounts
              (Supplementary FAQs Q76 to Q78). Read the{' '}
              <a
                href="https://www.incometaxindia.gov.in/documents/81799/15520974/FAST-DS-FAQs.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                official FAQs
              </a>{' '}
              for the full text.
            </p>
          </div>
          <p className="text-[15px] text-secondary max-w-3xl leading-relaxed">
            Holding foreign funds or ETFs? Read{' '}
            <Link
              to="/insights/foreign-etf-ucits-alternative-fund-tax-india/"
              className="font-semibold text-tertiary underline-offset-4 hover:underline"
            >
              Foreign ETF and UCITS Fund Tax in India
            </Link>
            . Paid tax abroad on the same income? See{' '}
            <Link
              to="/insights/foreign-tax-credit-form-67-form-44/"
              className="font-semibold text-tertiary underline-offset-4 hover:underline"
            >
              Form 67 and Form 44 foreign tax credit
            </Link>
            .
          </p>
        </motion.div>
      </section>

      {/* SECTION 5: FAST-DS vs REVISED RETURN vs NOTHING */}
      <section className="py-20 md:py-24" id="fast-ds-vs-revised-return">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>The decision</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            FAST-DS, a revised return, <span className="text-tertiary">or nothing?</span>
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-9 max-w-2xl">
            Five situations, each tied to the official wording. Find the row closest to yours.
          </p>
          <div className="rounded-xl border border-outline-variant/15 shadow-sm overflow-hidden bg-surface-container-lowest">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Your situation
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Route
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      What it costs
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Source
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {decisionRows.map((row) => (
                    <tr key={row.situation} className="border-b border-outline-variant/20 last:border-b-0">
                      <th scope="row" className="px-6 py-4 text-primary align-top text-left font-semibold">
                        {row.situation}
                      </th>
                      <td className="px-6 py-4 text-secondary align-top">{row.route}</td>
                      <td className="px-6 py-4 text-secondary align-top">{row.cost}</td>
                      <td className="px-6 py-4 text-secondary align-top whitespace-nowrap">{row.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 text-[15px] text-secondary max-w-3xl leading-relaxed">
            The revised return route is limited to the Q68 case. It is not a general fix for
            earlier years. Which row you are in depends on your facts. Book a consultation before
            you choose.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-between gap-5">
            <p className="text-[15px] text-on-surface max-w-xl">
              Residency history changes the answer for returning NRIs. Our{' '}
              <Link
                to="/international-taxation/nri-tax-relocation-advisory/"
                className="font-semibold text-tertiary underline-offset-4 hover:underline"
              >
                NRI tax advisory
              </Link>{' '}
              covers it.
            </p>
            <BookConsultButton />
          </div>
        </motion.div>
      </section>

      {/* SECTION 6: WHO SHOULD NOT USE */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="who-should-not-use">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Be honest with yourself</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            Who should <span className="text-tertiary">not</span> use FAST-DS
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-8 max-w-2xl">
            We tell clients when FAST-DS is the wrong tool. Do not use it if any of these applies.
          </p>
          <ul className="grid gap-3 max-w-3xl">
            {noUseList.map((item) => (
              <li
                key={item.bold}
                className="bg-surface border border-outline-variant/15 border-l-4 border-l-error rounded-xl px-5 py-4 text-[16px] text-on-surface"
              >
                <b className="text-primary">{item.bold}</b> {item.rest}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-[14.5px] text-secondary">
            No declaration can be filed after 31 December 2026.
          </p>
        </motion.div>
      </section>

      {/* SECTION 7: HOW WE HANDLE IT */}
      <section className="py-20 md:py-24" id="how-we-handle-it">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>How we handle it</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            How our CAs handle <span className="text-tertiary">your FAST-DS declaration</span>
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-9 max-w-2xl">
            Seven steps. Day targets assume your documents are in hand.
          </p>
          <ol className="grid gap-3.5 mb-8">
            {processSteps.map((step) => (
              <li
                key={step.n}
                className="bg-surface-container-low border border-outline-variant/10 rounded-xl p-5 md:px-6 shadow-sm grid gap-2 md:grid-cols-[48px_1.1fr_2fr_150px_150px] md:items-center md:gap-5"
              >
                <span className="w-12 h-12 rounded-full bg-tertiary-fixed text-tertiary flex items-center justify-center font-bold text-lg shrink-0">
                  {step.n}
                </span>
                <h3 className="m-0 text-[17px] font-bold text-primary">{step.title}</h3>
                <p className="m-0 text-[15px] text-secondary leading-relaxed">{step.body}</p>
                <span className="font-label text-[12px] uppercase tracking-[0.06em] font-semibold text-on-surface">
                  <small className="block text-secondary text-[11px] tracking-[0.1em] mb-0.5">Target</small>
                  {step.day}
                </span>
                <span className="font-label text-[12px] uppercase tracking-[0.06em] font-semibold text-on-surface">
                  <small className="block text-secondary text-[11px] tracking-[0.1em] mb-0.5">Who</small>
                  {step.who}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-[15px] text-secondary max-w-3xl leading-relaxed mb-8">
            New declarations close early in the last week of December. Complete documents decide
            whether we can file in time, so we confirm capacity on the fact call and tell you
            plainly if we cannot.
          </p>
          <div className="bg-surface-container-low rounded-xl border border-outline-variant/10 p-6 md:p-7 shadow-sm max-w-2xl mb-8">
            <h3 className="font-bold text-primary text-lg mb-4 pb-3 border-b border-outline-variant/30">
              Documents we need
            </h3>
            <ul className="list-disc pl-5 space-y-2">
              {documentsNeeded.map((doc) => (
                <li key={doc} className="text-secondary text-[15px] leading-relaxed">
                  {doc}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-primary text-on-primary rounded-2xl p-6 md:px-8 flex flex-wrap items-center justify-between gap-4">
            <p className="m-0 text-[17px] leading-relaxed max-w-xl">
              Start with the fact call. It takes 15 minutes and tells you which route you are in.
            </p>
            <BookConsultButton invert />
          </div>
        </motion.div>
      </section>

      {/* SECTION 8: FEES AND TIMELINE */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="fees-and-timeline">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Fees and timeline</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-9">
            What FAST-DS costs <span className="text-tertiary">and what happens after you file</span>
          </h2>
          <div className="bg-surface border border-outline-variant/15 border-l-4 border-l-tertiary rounded-xl p-7 shadow-sm mb-10">
            <h3 className="font-bold text-primary text-xl mb-3">Our fee</h3>
            <p className="text-secondary leading-relaxed mb-3">
              Our fee depends on the number of assets, the countries involved and whether a
              valuation report is needed. We confirm it in writing after the fact call.
            </p>
            <p className="text-secondary leading-relaxed mb-3">
              The government amount, 60% of the declared value or Rs 1 lakh, is separate from our
              fee.
            </p>
            <p className="text-secondary leading-relaxed">
              Fixed fee quoted in writing before we start, with no hourly billing.
            </p>
          </div>
          <h3 className="text-2xl font-bold text-primary mb-5">The government timeline after Form 1</h3>
          <div className="rounded-xl border border-outline-variant/15 shadow-sm overflow-hidden bg-surface mb-5">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead>
                  <tr className="bg-surface-container-low">
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Step
                    </th>
                    <th className="text-left font-label text-[11px] uppercase tracking-[0.05em] text-secondary px-6 py-3.5 border-b-2 border-outline-variant/30">
                      Deadline
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {govTimelineRows.map((row) => (
                    <tr key={row.step} className="border-b border-outline-variant/20 last:border-b-0">
                      <th scope="row" className="px-6 py-4 text-primary align-top text-left font-semibold">
                        {row.step}
                      </th>
                      <td className="px-6 py-4 text-secondary align-top">{row.deadline}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-[14.5px] text-secondary max-w-3xl leading-relaxed mb-8">
            If payment is not made within the outer limit, the scheme benefit ceases for that
            declaration (CBDT FAQs Q40 to Q44; ITNS 289 FAQs Q8, Q9). Checked 14 December 2026.
          </p>
          <p className="text-[16px] text-on-surface mb-5">
            <strong>Example:</strong> Form 1 filed on 30 December 2026.
          </p>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
            {exampleTimeline.map((item) => (
              <li
                key={item.when}
                className="bg-surface border border-outline-variant/15 border-t-4 border-t-tertiary rounded-xl p-5 shadow-sm"
              >
                <p className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary mb-1.5">
                  {item.when}
                </p>
                <p className="font-headline font-bold text-2xl text-primary mb-1.5">{item.due}</p>
                <p className="text-[14px] text-secondary leading-relaxed m-0">{item.what}</p>
              </li>
            ))}
          </ol>
          <p className="text-[15px] text-secondary">
            Official payment help:{' '}
            <a
              href="https://www.incometax.gov.in/iec/foportal/newdownloads/foreign%2520assets%2520of%2520small%2520taxpayers-faqs"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline underline-offset-4"
            >
              ITNS 289 payment FAQs, e-Filing portal
            </a>
            .
          </p>
        </motion.div>
      </section>

      {/* SECTION 9: IMMUNITY AND MISSING THE DATE */}
      <section className="py-20 md:py-24" id="immunity-and-missing-the-date">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>What you get, and what you risk</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-9">
            What immunity covers, <span className="text-tertiary">and what happens if you miss 31 December</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2 mb-8">
            <div className="bg-surface border border-outline-variant/15 border-l-4 border-l-primary rounded-[1.6rem] p-7 md:p-8">
              <h3 className="text-xl font-extrabold text-primary mb-3">What immunity covers</h3>
              <p className="text-secondary leading-relaxed mb-3">
                A valid declaration with timely payment gives immunity from further tax, penalty
                and prosecution under the Black Money Act 2015 for the income or asset you
                declared (CBDT FAQ Q48).
              </p>
              <p className="text-secondary leading-relaxed mb-5">
                It covers only what you declared (Supplementary FAQs Q53, Q54). It is not a
                clearance of your wider Indian income tax position.
              </p>
              <ul className="grid gap-2.5">
                <li className="bg-tertiary-fixed border border-outline-variant/10 rounded-xl px-4 py-3">
                  <b className="font-label text-[11px] uppercase tracking-[0.1em] text-tertiary block mb-1">
                    Covered
                  </b>
                  <span className="text-[15.5px] text-on-surface">
                    The income or asset you declared, once payment is made on time.
                  </span>
                </li>
                <li className="bg-error-container/40 border border-error/20 rounded-xl px-4 py-3">
                  <b className="font-label text-[11px] uppercase tracking-[0.1em] text-error block mb-1">
                    Not covered
                  </b>
                  <span className="text-[15.5px] text-on-surface">Any income or asset you left out of Form 1.</span>
                </li>
              </ul>
            </div>
            <div className="bg-primary text-on-primary rounded-[1.6rem] p-7 md:p-8">
              <h3 className="text-xl font-extrabold mb-3">If you miss the date</h3>
              <p className="opacity-90 leading-relaxed mb-5">
                No declaration can be filed after 31 December 2026 (CBDT FAQs Q3, Q10). Black Money
                Act proceedings then carry 30% tax plus a 90% penalty on what would have been
                Category A, and a Rs 10 lakh penalty for each asset not disclosed in Schedule FA
                (Supplementary FAQ Q66).
              </p>
              <div className="grid gap-3 mb-5">
                <div>
                  <div className="flex justify-between text-[14px] opacity-90 mb-1.5">
                    <span>Black Money Act proceedings</span>
                    <b className="font-headline text-xl">120%</b>
                  </div>
                  <div className="h-3 rounded-full bg-on-primary/25 overflow-hidden">
                    <div className="h-full w-full bg-error" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[14px] opacity-90 mb-1.5">
                    <span>FAST-DS Category A</span>
                    <b className="font-headline text-xl">60%</b>
                  </div>
                  <div className="h-3 rounded-full bg-on-primary/25 overflow-hidden">
                    <div className="h-full bg-tertiary-fixed" style={{ width: '50%' }} />
                  </div>
                </div>
              </div>
              <p className="opacity-90 leading-relaxed m-0 text-[15px]">
                After the window we advise on revised returns where Q68 applies and on
                regularisation.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5">
            <p className="text-[16px] text-on-surface max-w-xl">
              Returning NRI with an overseas account you never reported? See our{' '}
              <Link
                to="/international-taxation/nri-tax-relocation-advisory/"
                className="font-semibold text-tertiary underline-offset-4 hover:underline"
              >
                NRI Tax and Relocation Advisory
              </Link>
              .
            </p>
            <BookConsultButton />
          </div>
        </motion.div>
      </section>

      {/* SECTION 10: PATTERNS WE SEE */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="patterns-we-see">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Patterns from our desk</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
            Foreign assets <span className="text-tertiary">we see most often</span>
          </h2>
          <p className="text-secondary leading-relaxed text-lg mb-9 max-w-2xl">
            Three common patterns. Each is an illustration, not a client. The category depends on
            your own facts.
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            {patterns.map((item) => (
              <div
                key={item.title}
                className="bg-surface border border-outline-variant/10 rounded-2xl p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <span className="font-label text-[11px] uppercase tracking-[0.1em] font-semibold text-secondary bg-surface-container-lowest border border-outline-variant/20 rounded px-2.5 py-1 inline-block mb-3">
                  Illustration, not a client
                </span>
                <h3 className="text-[18px] font-bold text-primary mb-2.5">{item.title}</h3>
                <p className="text-secondary text-[15px] leading-relaxed mb-2">{item.body}</p>
                <p className="text-[15px] text-on-surface m-0">
                  <b className="text-primary">Likely route:</b> {item.likely}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* SECTION 11: FAQ */}
      <section className="py-20 md:py-24" id="faqs">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <div className="grid lg:grid-cols-[0.8fr_1.4fr] gap-10 lg:gap-16 items-start">
            <div>
              <Eyebrow>FAQs</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-4">
                FAST-DS 2026: <span className="text-tertiary">frequently asked questions</span>
              </h2>
              <p className="text-secondary leading-relaxed text-lg mb-6">
                Short answers, checked against the official FAQs on 14 December 2026.
              </p>
              <BookConsultButton />
            </div>
            <div className="border-t border-outline-variant/30">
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
                        className={`text-primary shrink-0 transition-transform ${open ? 'rotate-45' : ''}`}
                      />
                    </button>
                    <div className={`pb-6 ${open ? '' : 'hidden'}`}>
                      <div
                        className="prose prose-sm max-w-none prose-p:text-secondary prose-p:text-[15px] prose-li:text-secondary prose-li:text-[15px] prose-headings:text-primary prose-strong:text-primary prose-table:text-sm prose-td:border-outline-variant/30 prose-th:border-outline-variant/30"
                        dangerouslySetInnerHTML={{ __html: faq.a }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 12: SOURCES */}
      <section className="bg-surface-container-lowest py-20 md:py-24" id="sources">
        <motion.div className="max-w-screen-2xl mx-auto px-8" {...revealProps}>
          <Eyebrow>Sources and review</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight mb-9">
            Sources, review date <span className="text-tertiary">and disclaimer</span>
          </h2>
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <ul className="list-disc pl-5 space-y-2.5 text-[16.5px] text-on-surface">
              <li>Finance Act 2026, Chapter IV (sections 130 to 144)</li>
              <li>CBDT Notification No. 114/2026 (G.S.R. 732(E), 14 August 2026), FAST-DS Rules 2026</li>
              <li>
                <a
                  href="https://www.incometaxindia.gov.in/documents/81799/15520974/FAST-DS-FAQs.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  CBDT FAST-DS FAQs
                </a>
              </li>
              <li>Supplementary FAQs Q51 to Q93 (20 November 2026), on the Income Tax Department website</li>
              <li>
                <a
                  href="https://www.incometax.gov.in/iec/foportal/newdownloads/form1%20of%20fast%20ds"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline underline-offset-4"
                >
                  Form 1 FAQs, e-Filing portal
                </a>
              </li>
            </ul>
            <div className="text-[15.5px] text-secondary">
              <p className="font-semibold text-on-surface mb-2">Reviewed by Cash Stream Advisors</p>
              <p className="mb-2">Last checked 14 December 2026. Law as at 14 December 2026.</p>
              <p>We re-check the last date and the official FAQs before every update.</p>
            </div>
          </div>
          <p className="mt-7 pt-5 border-t border-outline-variant/30 text-[14px] text-secondary max-w-4xl">
            This page is general information, not advice for your case. Rules, FAQs and dates can
            change. Confirm your facts with a Chartered Accountant before you file.
          </p>
        </motion.div>
      </section>

      {/* SECTION 13: FINAL CTA */}
      <section className="mb-16" id="book">
        <motion.div className="max-w-screen-xl mx-auto px-8" {...revealProps}>
          <div className="bg-primary rounded-[1.75rem] p-12 md:p-16 text-center text-on-primary">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4">
              The last date is 31 December 2026
            </h2>
            <p className="text-on-primary/85 text-lg mb-8 max-w-2xl mx-auto">
              No declaration can be filed after it. Talk to a CA about your foreign assets while
              there is time to file properly.
            </p>
            <div className="flex justify-center">
              <BookConsultButton invert />
            </div>
            <p className="mt-9 text-[13px] text-on-primary/65">
              <Link
                to="/international-taxation/nri-tax-relocation-advisory/"
                className="text-on-primary/90 hover:underline mx-2"
              >
                NRI Tax &amp; Relocation Advisory
              </Link>
              ·
              <Link to="/international-taxation/" className="text-on-primary/90 hover:underline mx-2">
                International Taxation
              </Link>
            </p>
          </div>
        </motion.div>
      </section>
    </motion.div>
  );
}
