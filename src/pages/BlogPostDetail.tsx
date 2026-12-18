import { useEffect, useMemo, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Mail, MessageCircle, Plus, Clock, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { buildCalendlyUrl } from '../utils/calendly';
import SEO from '../components/SEO';
import { getBlogPost, getPostsByPillar } from '../content/blogs';
import { getPillar, getPillarService } from '../content/insightsPillars';
import type {
  BlogBlock,
  BlogPostContent,
  DateCalculatorBlock,
  DecisionTreeBlock,
  DocChecklistBlock,
  FaqItem,
  HeroVariant,
  QuoteStarterBlock,
} from '../content/blogs/types';
import { stripHtml, getReadingMinutes, formatPostDate, HeroIcon } from '../content/blogs/render-utils';
import { trackEvent } from '../utils/analytics';

const SITE = 'https://cashstreamadvisors.com';

const revealProps = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.5, ease: 'easeOut' as const },
};

function HERO_ICON({ variant }: { variant: HeroVariant }) {
  return (
    <div className="w-28 h-28 md:w-36 md:h-36 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
      <HeroIcon variant={variant} size={56} />
    </div>
  );
}

function ConsultLinks({ invert = false }: { invert?: boolean }) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      <a
        href={buildCalendlyUrl('hero')}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-event="book_consultation_click"
        className={`px-7 py-3.5 rounded-lg font-bold text-sm md:text-base transition-all active:scale-95 inline-flex items-center gap-2 ${
          invert ? 'bg-surface-container-lowest text-primary hover:bg-surface-bright' : 'bg-primary text-on-primary hover:bg-primary-container'
        }`}
      >
        <Mail size={16} />
        Book a Consultation
      </a>
      <a
        href={CONTACT_INFO.whatsappUrl}
        className={`px-7 py-3.5 rounded-lg font-bold text-sm md:text-base border transition-all active:scale-95 inline-flex items-center gap-2 ${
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

const proseClasses =
  'prose prose-sm max-w-none prose-p:text-secondary prose-p:text-[16px] prose-li:text-secondary prose-li:text-[16px] prose-headings:text-primary prose-strong:text-primary prose-table:text-sm prose-a:text-primary prose-a:font-semibold';

function toolWhatsappUrl(template: string, result: string) {
  const text = template.replace('{result}', result);
  return `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(text)}`;
}

function ToolCta({ href, toolName, slug }: { href: string; toolName: string; slug: string }) {
  return (
    <div className="flex flex-wrap gap-3 mt-5">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent('cta_click', { slug, tool: toolName, cta: 'whatsapp' })}
        className="px-6 py-3 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95 inline-flex items-center gap-2"
      >
        <MessageCircle size={16} />
        Send on WhatsApp
      </a>
      <a
        href={buildCalendlyUrl('inline')}
        target="_blank"
        rel="noopener noreferrer"
        data-ga-event="book_consultation_click"
        onClick={() => trackEvent('cta_click', { slug, tool: toolName, cta: 'consult' })}
        className="px-6 py-3 rounded-lg font-bold text-sm border border-primary text-primary hover:bg-primary hover:text-on-primary transition-all active:scale-95 inline-flex items-center gap-2"
      >
        <Mail size={16} />
        Book a Consultation
      </a>
    </div>
  );
}

function DateCalculatorTool({ block, slug }: { block: DateCalculatorBlock; slug: string }) {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [started, setStarted] = useState(false);

  const results = useMemo(() => {
    const base = new Date(`${date}T00:00:00`);
    if (Number.isNaN(base.getTime())) return [];
    return block.offsets.map((offset) => {
      const d = new Date(base);
      d.setDate(d.getDate() + offset.days);
      return { label: offset.label, date: d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }) };
    });
  }, [date, block.offsets]);

  const resultSummary = results.map((r) => `${r.label}: ${r.date}`).join('; ');

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-7 md:p-9 my-9">
      <div className="font-headline font-semibold text-[19px] text-primary mb-2">{block.heading}</div>
      <p className="text-secondary text-[15px] mb-5">{block.intro}</p>
      <label className="block font-label text-[12px] font-semibold uppercase tracking-wide text-secondary mb-2">
        {block.inputLabel}
      </label>
      <input
        type="date"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          if (!started) {
            setStarted(true);
            trackEvent('tool_start', { slug, tool: 'dateCalculator' });
          }
        }}
        className="border border-outline-variant/40 rounded-lg px-4 py-2.5 text-[15px] text-primary mb-6 w-full max-w-xs"
      />
      <div className="space-y-2.5 mb-5">
        {results.map((r, i) => (
          <div key={i} className="flex items-center justify-between gap-4 bg-surface-container-low rounded-lg px-4 py-3">
            <span className="text-[14.5px] text-secondary">{r.label}</span>
            <span className="font-label text-[14px] font-bold text-primary">{r.date}</span>
          </div>
        ))}
      </div>
      <p className="text-[13px] text-secondary italic mb-2">{block.disclaimer}</p>
      {results.length > 0 && (
        <ToolCta href={toolWhatsappUrl(block.whatsappMessage, resultSummary)} toolName="dateCalculator" slug={slug} />
      )}
    </div>
  );
}

function DecisionTreeTool({ block, slug }: { block: DecisionTreeBlock; slug: string }) {
  const [path, setPath] = useState<string[]>([block.startId]);
  const currentId = path[path.length - 1];
  const current = block.questions.find((q) => q.id === currentId);

  function choose(nextId: string | null, questionId: string, optionLabel: string) {
    if (path.length === 1) trackEvent('tool_start', { slug, tool: 'decisionTree' });
    if (nextId) {
      setPath((p) => [...p, nextId]);
    } else {
      const leaf = block.questions.find((q) => q.id === questionId);
      trackEvent('tool_complete', { slug, tool: 'decisionTree', result: leaf?.result?.title ?? optionLabel });
      setPath((p) => [...p, `${questionId}::done`]);
    }
  }

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-7 md:p-9 my-9">
      <div className="font-headline font-semibold text-[19px] text-primary mb-2">{block.heading}</div>
      <p className="text-secondary text-[15px] mb-6">{block.intro}</p>

      {current && (
        <div className="mb-2">
          <div className="font-headline font-semibold text-[16px] text-primary mb-3">{current.question}</div>
          <div className="flex flex-wrap gap-3">
            {current.options.map((opt, i) => (
              <button
                key={i}
                type="button"
                onClick={() => choose(opt.next, current.id, opt.label)}
                className="px-5 py-2.5 rounded-lg border border-primary text-primary font-semibold text-[14px] hover:bg-primary hover:text-on-primary transition-all active:scale-95"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* All result cards render into the DOM up front; only the matching one is shown. */}
      {block.questions.map((q) =>
        q.result ? (
          <div key={q.id} className={path.includes(`${q.id}::done`) ? 'mt-6' : 'hidden'}>
            <div className="bg-primary text-on-primary rounded-xl p-6">
              <div className="font-headline font-semibold text-[17px] mb-2">{q.result.title}</div>
              <div
                className="text-on-primary/90 text-[15px] leading-relaxed [&_a]:underline"
                dangerouslySetInnerHTML={{ __html: q.result.html }}
              />
            </div>
            <ToolCta href={toolWhatsappUrl(block.whatsappMessage, q.result.title)} toolName="decisionTree" slug={slug} />
          </div>
        ) : null
      )}
    </div>
  );
}

function DocChecklistTool({ block, slug }: { block: DocChecklistBlock; slug: string }) {
  const [activeId, setActiveId] = useState(block.scenarios[0]?.id ?? '');
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [started, setStarted] = useState(false);
  const active = block.scenarios.find((s) => s.id === activeId) ?? block.scenarios[0];

  function toggle(key: string) {
    if (!started) {
      setStarted(true);
      trackEvent('tool_start', { slug, tool: 'docChecklist' });
    }
    setChecked((c) => ({ ...c, [key]: !c[key] }));
  }

  const tickedCount = active ? active.documents.filter((_, i) => checked[`${active.id}:${i}`]).length : 0;
  const resultSummary = active ? `I ticked ${tickedCount} of ${active.documents.length} on the ${active.label} checklist` : '';

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-7 md:p-9 my-9">
      <div className="font-headline font-semibold text-[19px] text-primary mb-2">{block.heading}</div>
      <p className="text-secondary text-[15px] mb-6">{block.intro}</p>

      <div className="flex flex-wrap gap-2 mb-6">
        {block.scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveId(s.id)}
            className={`px-4 py-2 rounded-[999px] font-label text-[13px] font-semibold border transition-all ${
              activeId === s.id ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant/40 text-secondary hover:border-primary'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Every scenario's full list stays in the DOM; only the active one is visible. */}
      {block.scenarios.map((s) => (
        <ul key={s.id} className={`space-y-2 mb-5 ${s.id === activeId ? '' : 'hidden'}`}>
          {s.documents.map((doc, i) => {
            const key = `${s.id}:${i}`;
            return (
              <li key={key} className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={Boolean(checked[key])}
                  onChange={() => toggle(key)}
                  className="mt-1 shrink-0"
                />
                <span className="text-secondary text-[15px]">{doc}</span>
              </li>
            );
          })}
        </ul>
      ))}

      {active && (
        <ToolCta
          href={toolWhatsappUrl(block.whatsappMessage, resultSummary)}
          toolName="docChecklist"
          slug={slug}
        />
      )}
    </div>
  );
}

function QuoteStarterTool({ block, slug }: { block: QuoteStarterBlock; slug: string }) {
  const [choices, setChoices] = useState<string[]>(block.groups.map(() => ''));
  const complete = choices.every(Boolean);

  function pick(groupIndex: number, value: string) {
    if (!choices.some(Boolean)) trackEvent('tool_start', { slug, tool: 'quoteStarter' });
    const next = [...choices];
    next[groupIndex] = value;
    setChoices(next);
    if (next.every(Boolean)) trackEvent('tool_complete', { slug, tool: 'quoteStarter', result: next.join(', ') });
  }

  return (
    <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-7 md:p-9 my-9">
      <div className="font-headline font-semibold text-[19px] text-primary mb-2">{block.heading}</div>
      <p className="text-secondary text-[15px] mb-6">{block.intro}</p>
      <div className="space-y-5 mb-5">
        {block.groups.map((g, gi) => (
          <div key={g.label}>
            <div className="font-label text-[12px] font-semibold uppercase tracking-wide text-secondary mb-2">{g.label}</div>
            <div className="flex flex-wrap gap-2">
              {g.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => pick(gi, opt)}
                  className={`px-4 py-2 rounded-[999px] font-label text-[13px] font-semibold border transition-all ${
                    choices[gi] === opt ? 'bg-primary text-on-primary border-primary' : 'border-outline-variant/40 text-secondary hover:border-primary'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {complete && (
        <ToolCta href={toolWhatsappUrl(block.whatsappMessage, choices.join(', '))} toolName="quoteStarter" slug={slug} />
      )}
    </div>
  );
}

function BlockRenderer({ block, slug }: { block: BlogBlock; slug: string }) {
  switch (block.type) {
    case 'answerBox':
      return (
        <div className="text-[19px] leading-[1.62] text-primary p-6 bg-surface-container-low border-l-4 border-primary rounded-r-xl rounded-l-sm mb-2">
          {block.text}
        </div>
      );
    case 'lede':
      return <p className="text-lg text-secondary leading-relaxed">{block.text}</p>;
    case 'h2':
      return (
        <h2 id={block.id} className="scroll-mt-28 text-2xl md:text-3xl font-extrabold text-primary tracking-tight mt-12 mb-4">
          {block.text}
        </h2>
      );
    case 'paragraph':
      return <div className={proseClasses} dangerouslySetInnerHTML={{ __html: `<p>${block.html}</p>` }} />;
    case 'bulletList':
      return (
        <ul className="space-y-2 text-secondary text-[16px] leading-relaxed mb-5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-primary font-bold shrink-0 mt-0.5">&bull;</span>
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      );
    case 'numberedSteps':
      return (
        <ol className="space-y-3 text-secondary text-[16px] leading-relaxed mb-5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-4">
              <span className="font-label text-[13px] font-bold text-on-primary bg-primary rounded-full w-6 h-6 flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ol>
      );
    case 'comparisonTable':
      return (
        <div className="overflow-x-auto mb-6 rounded-xl border border-outline-variant/20">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-primary text-on-primary">
                {block.headers.map((h) => (
                  <th key={h} className="text-left font-label text-[12px] uppercase tracking-wide font-semibold px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className={i % 2 === 1 ? 'bg-surface-container-lowest' : 'bg-surface-container-low'}>
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-3 border-b border-outline-variant/20 text-secondary">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'callout':
      return (
        <div className="bg-primary text-on-primary rounded-xl p-7 my-8">
          <div className="font-label text-xs uppercase tracking-wide font-bold text-on-primary/70 mb-2">{block.label}</div>
          <div
            className="text-on-primary/90 text-[15.5px] leading-relaxed [&_a]:text-on-primary [&_a]:font-semibold [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: block.html }}
          />
        </div>
      );
    case 'sourceCite':
      return (
        <div className={`${proseClasses} bg-surface-container-low border border-outline-variant/15 rounded-lg px-5 py-4 text-[14px] mb-6`} dangerouslySetInnerHTML={{ __html: block.html }} />
      );
    case 'processTimeline':
      return (
        <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-7 md:p-9 my-9">
          <div className="font-label text-[13px] font-bold text-primary mb-6">{block.heading}</div>
          {block.stages.map((stage, i) => (
            <div key={i} className="grid grid-cols-[14px_1fr] gap-5 relative pb-8 last:pb-0">
              <div className="flex flex-col items-center">
                <div className="w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-primary/15 shrink-0" />
                {i < block.stages.length - 1 && <div className="w-0.5 flex-1 bg-outline-variant/30 mt-1" />}
              </div>
              <div>
                <span className="font-label text-[12px] font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-md inline-block mb-1.5">
                  {stage.day}
                </span>
                <div className="font-headline font-semibold text-[17px] text-primary mb-1">{stage.title}</div>
                <p className="text-[14.5px] text-secondary max-w-[56ch]">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      );
    case 'inlineCta':
      return (
        <div className="bg-surface-container-low border-l-4 border-primary rounded-r-xl p-6 my-8">
          <div className="font-headline font-semibold text-[17px] text-primary mb-3">{block.heading}</div>
          <div className="flex flex-wrap gap-x-2 gap-y-2 text-[15px]">
            {block.links.map((l, i) => (
              <a
                key={i}
                href={l.href}
                target={l.external ? '_blank' : undefined}
                rel={l.external ? 'noopener noreferrer' : undefined}
                className="text-primary font-semibold underline"
              >
                {l.label}
                {i < block.links.length - 1 ? <span className="text-secondary no-underline ml-2">or</span> : null}
              </a>
            ))}
          </div>
        </div>
      );
    case 'whoNeeds':
      return (
        <ul className="space-y-3 text-secondary text-[16px] leading-relaxed mb-5">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
              <span dangerouslySetInnerHTML={{ __html: item }} />
            </li>
          ))}
        </ul>
      );
    case 'ctaBand':
      return (
        <div className="bg-primary rounded-[1.75rem] p-10 md:p-14 text-center text-on-primary my-12">
          <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-6">{block.heading}</h3>
          <ConsultLinks invert />
        </div>
      );
    case 'image':
      return (
        <figure className="my-8" style={block.displayMaxWidth ? { maxWidth: block.displayMaxWidth, marginLeft: 'auto', marginRight: 'auto' } : undefined}>
          <img
            src={block.src}
            alt={block.alt}
            width={block.width}
            height={block.height}
            loading="lazy"
            className="w-full h-auto rounded-xl border border-outline-variant/10 shadow-sm"
          />
          {block.caption && (
            <figcaption className="mt-2.5 text-[13px] text-secondary text-center">{block.caption}</figcaption>
          )}
        </figure>
      );
    case 'relatedCards':
      return (
        <div className="mt-6 mb-5">
          <div className="font-label text-[13px] font-bold text-primary mb-4">{block.heading}</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {block.cards.map((card, i) => {
              const featured = i === 0;
              return (
                <Link
                  key={card.href}
                  to={card.href}
                  className={`group block rounded-xl border border-outline-variant/10 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 ${
                    featured ? 'bg-primary text-on-primary p-6 sm:col-span-2' : 'bg-surface-container-low p-5'
                  }`}
                >
                  <span
                    className={`font-label text-[11px] uppercase tracking-[0.06em] block mb-2 ${
                      featured ? 'text-on-primary/70' : 'text-tertiary'
                    }`}
                  >
                    {card.label}
                  </span>
                  <h3 className={`text-[15.5px] font-bold leading-snug ${featured ? 'text-on-primary' : 'text-primary'}`}>
                    {card.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      );
    case 'faq':
      return <FaqAccordion items={block.items} />;
    case 'dateCalculator':
      return <DateCalculatorTool block={block} slug={slug} />;
    case 'decisionTree':
      return <DecisionTreeTool block={block} slug={slug} />;
    case 'docChecklist':
      return <DocChecklistTool block={block} slug={slug} />;
    case 'quoteStarter':
      return <QuoteStarterTool block={block} slug={slug} />;
    default:
      return null;
  }
}

function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <div className="border-t border-outline-variant/30">
      {items.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.q} className="border-b border-outline-variant/30">
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : i)}
              className="w-full py-5 flex justify-between items-center gap-6 text-left"
              aria-expanded={open}
            >
              <span className="font-headline font-semibold text-primary text-[16.5px]">{faq.q}</span>
              <Plus size={20} className={`text-primary shrink-0 transition-transform ${open ? 'rotate-45' : ''}`} />
            </button>
            <div className={`pb-6 ${open ? '' : 'hidden'}`}>
              <div className={proseClasses} dangerouslySetInnerHTML={{ __html: faq.a }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function buildStructuredData(post: BlogPostContent, pageUrl: string) {
  const faqBlock = post.blocks.find((b): b is Extract<BlogBlock, { type: 'faq' }> => b.type === 'faq');

  const blogPosting: Record<string, unknown> = {
    '@type': 'BlogPosting',
    '@id': `${pageUrl}#blogposting`,
    headline: post.title,
    description: post.metaDescription,
    inLanguage: 'en-IN',
    author:
      post.author.type === 'Organization'
        ? { '@type': 'Organization', name: post.author.name, ...(post.author.url ? { url: post.author.url } : {}) }
        : { '@type': 'Person', name: post.author.name },
    publisher: {
      '@type': 'Organization',
      name: 'Cash Stream Advisors',
      url: `${SITE}/`,
      logo: { '@type': 'ImageObject', url: `${SITE}/logo.png` },
    },
    image: post.ogImage
      ? { '@type': 'ImageObject', url: post.ogImage, width: 1200, height: 630 }
      : `${SITE}/og-image.jpg`,
    datePublished: `${post.datePublished}T09:00:00+05:30`,
    dateModified: `${post.dateModified}T09:00:00+05:30`,
    mainEntityOfPage: pageUrl,
  };

  const faqPage = faqBlock
    ? {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqBlock.items.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.schemaText ?? stripHtml(item.a) },
        })),
      }
    : null;

  // Breadcrumb: Home > Insights > Pillar > Service > Article, with the
  // Service level omitted when the post has none (CLAUDE.md #5 shape, task
  // brief #4). Position numbers are recomputed so there's never a gap.
  const pillar = post.pillar ? getPillar(post.pillar) : undefined;
  const service = pillar && post.service ? getPillarService(pillar, post.service) : undefined;
  const crumbItems: { name: string; item?: string }[] = [
    { name: 'Home', item: `${SITE}/` },
    { name: 'Insights', item: `${SITE}/insights/` },
  ];
  if (pillar) crumbItems.push({ name: pillar.name, item: `${SITE}/insights/${pillar.slug}/` });
  if (service) crumbItems.push({ name: service.title, item: `${SITE}${service.href}` });
  crumbItems.push({ name: post.title, item: pageUrl });

  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: crumbItems.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  };

  return [blogPosting, faqPage, breadcrumb].filter(Boolean);
}

export default function BlogPostDetail() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  const h2Blocks = useMemo(
    () => (post ? post.blocks.filter((b): b is Extract<BlogBlock, { type: 'h2' }> => b.type === 'h2') : []),
    [post]
  );
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    if (!post) return;
    const headings = h2Blocks
      .map((b) => document.getElementById(b.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (headings.length === 0) return;
    const onScroll = () => {
      let current = headings[0].id;
      for (const el of headings) {
        if (el.getBoundingClientRect().top < 140) current = el.id;
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [post, h2Blocks]);

  if (!post) return <Navigate to="/insights/" replace />;

  const pageUrl = `${SITE}/insights/${post.slug}/`;
  const readingMinutes = getReadingMinutes(post);
  const dateLabel = formatPostDate(post.datePublished);

  const pillar = post.pillar ? getPillar(post.pillar) : undefined;
  const service = pillar && post.service ? getPillarService(pillar, post.service) : undefined;

  // "More from [Pillar]": same-service siblings first, this post excluded,
  // capped so the grid never shows an empty slot. The remaining cell is
  // always the "see every pillar article" card (mockup's .all card), never
  // a blank placeholder.
  const morePosts = pillar
    ? getPostsByPillar(pillar.slug)
        .filter((p) => p.slug !== post.slug)
        .sort((a, b) => {
          const aMatch = a.service === post.service ? 0 : 1;
          const bMatch = b.service === post.service ? 0 : 1;
          if (aMatch !== bMatch) return aMatch - bMatch;
          return a.datePublished < b.datePublished ? 1 : -1;
        })
        .slice(0, 2)
    : [];

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32">
      {/* TODO(PR1-REBASE): replace with <SEO .../> once seo/ahrefs-fixes lands */}
      <SEO
        title={post.titleTag}
        description={post.metaDescription}
        url={pageUrl}
        image={post.ogImage}
        type="article"
        structuredData={buildStructuredData(post, pageUrl)}
      />

      {/* HERO */}
      <section className="max-w-screen-2xl mx-auto px-8 mb-16">
        <motion.div {...revealProps}>
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 font-label text-[13px] text-secondary"
          >
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/insights/" className="hover:text-primary transition-colors">
              Insights
            </Link>
            {pillar && (
              <>
                <span aria-hidden="true">/</span>
                <Link to={`/insights/${pillar.slug}/`} className="hover:text-primary transition-colors">
                  {pillar.name}
                </Link>
              </>
            )}
            {service && (
              <>
                <span aria-hidden="true">/</span>
                <Link to={service.href} className="hover:text-primary transition-colors">
                  {service.title}
                </Link>
              </>
            )}
            <span aria-hidden="true">/</span>
            <span className="text-primary font-semibold" aria-current="page">
              {post.title}
            </span>
          </nav>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 justify-between">
            <div className="max-w-3xl">
              {pillar && (
                <Link
                  to={`/insights/${pillar.slug}/`}
                  className="inline-flex items-center min-h-9 px-3.5 rounded-[999px] bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-wide mb-5 hover:bg-primary-container transition-colors"
                >
                  {pillar.name}
                </Link>
              )}
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-primary leading-[1.05] mb-5">
                {post.title}
              </h1>
              {post.heroNote && <p className="text-secondary text-[15px] mb-5 max-w-2xl">{post.heroNote}</p>}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-label text-[13px] text-secondary uppercase tracking-wide">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} />
                  {dateLabel}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock size={13} />
                  {readingMinutes} min read
                </span>
                {/* Firm name only, never a named individual (CLAUDE.md #11). */}
                <span>Reviewed by {post.author.name}</span>
              </div>
            </div>
            {!post.heroImage && <HERO_ICON variant={post.heroVariant} />}
          </div>
          {post.heroImage && (
            <img
              src={post.heroImage.src}
              alt={post.heroImage.alt}
              width={post.heroImage.width}
              height={post.heroImage.height}
              loading="eager"
              fetchPriority="high"
              className="w-full h-auto rounded-2xl border border-outline-variant/10 shadow-sm mt-8"
            />
          )}

          {/* RELATED SERVICE, TOP */}
          {service && (
            <aside
              aria-label="Related service"
              className="flex flex-wrap items-center gap-5 mt-8 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/15"
            >
              <div className="min-w-0 flex-1">
                <div className="font-label text-xs uppercase tracking-widest text-secondary font-bold mb-1">
                  Related service
                </div>
                <Link to={service.href} className="font-headline font-bold text-xl text-primary hover:text-secondary transition-colors">
                  {service.title}
                </Link>
                <p className="text-secondary text-sm mt-1 leading-relaxed">
                  {service.desc} This guide explains the problems that service fixes.
                </p>
              </div>
              <Link
                to={service.href}
                className="px-5 py-2.5 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95 shrink-0"
              >
                View service
              </Link>
            </aside>
          )}
        </motion.div>
      </section>

      {/* TOC + ARTICLE */}
      <section className="max-w-screen-2xl mx-auto px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 items-start">
          <motion.aside {...revealProps} className="lg:sticky lg:top-28">
            <div className="font-label text-[13px] font-bold text-primary mb-4 lg:hidden">On this page</div>
            <div className="hidden lg:block font-label text-[13px] font-bold text-primary mb-4">On this page</div>
            <nav className="border-l-2 border-outline-variant/20 lg:block hidden">
              <ol className="space-y-0">
                {h2Blocks.map((b) => (
                  <li key={b.id}>
                    <a
                      href={`#${b.id}`}
                      className={`block py-2 pl-4 -ml-0.5 border-l-2 text-[14px] transition-colors ${
                        activeId === b.id
                          ? 'border-primary text-primary font-semibold'
                          : 'border-transparent text-secondary hover:text-primary'
                      }`}
                    >
                      {b.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            <nav className="lg:hidden bg-surface-container-low border border-outline-variant/15 rounded-xl p-5">
              <ol className="space-y-2">
                {h2Blocks.map((b) => (
                  <li key={b.id}>
                    <a href={`#${b.id}`} className="text-[14px] text-secondary hover:text-primary">
                      {b.text}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            {/* Consultation card: part of the same sticky sidebar as "On this
                page" at >=1000px, matching the mockup's two-card side column. */}
            <div className="hidden lg:block mt-6 bg-surface-container-low border border-outline-variant/15 rounded-xl p-6">
              <div className="font-label text-xs uppercase tracking-widest text-secondary font-bold mb-3">
                Need this handled?
              </div>
              <p className="text-secondary text-sm leading-relaxed mb-5">
                Tell us what you are dealing with and we will tell you what it needs.
              </p>
              <a
                href={buildCalendlyUrl('inline')}
                target="_blank"
                rel="noopener noreferrer"
                data-ga-event="book_consultation_click"
                className="w-full px-5 py-3 rounded-lg font-bold text-sm bg-primary text-on-primary hover:bg-primary-container transition-all active:scale-95 inline-flex items-center justify-center gap-2"
              >
                <Mail size={16} />
                Book a Consultation
              </a>
            </div>
          </motion.aside>

          <motion.article {...revealProps} className="max-w-[700px]">
            {post.summary && (
              <div className="bg-surface-container-lowest border border-outline-variant/15 rounded-2xl p-6 md:p-7 mb-8">
                <div className="font-label text-xs uppercase tracking-widest text-secondary font-bold mb-2">
                  In short
                </div>
                <p className="text-primary text-[17px] leading-relaxed">{post.summary}</p>
              </div>
            )}

            {post.blocks.map((block, i) => (
              <BlockRenderer key={i} block={block} slug={post.slug} />
            ))}

            {/* RELATED SERVICE, BOTTOM CTA */}
            {service && (
              <div className="bg-primary rounded-[1.75rem] p-10 md:p-12 text-on-primary mt-12">
                <div className="font-label text-xs uppercase tracking-widest text-on-primary/70 font-bold mb-2">
                  Related service
                </div>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4">{service.title}</h3>
                <p className="text-on-primary/80 text-base md:text-lg leading-relaxed max-w-xl mb-7">
                  {service.desc}, handled so it does not become the subject of your next article.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={buildCalendlyUrl('final_cta')}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-ga-event="book_consultation_click"
                    className="px-7 py-3.5 rounded-lg font-bold text-sm md:text-base bg-surface-container-lowest text-primary hover:bg-surface-bright transition-all active:scale-95 inline-flex items-center gap-2"
                  >
                    <Mail size={16} />
                    Book a Consultation
                  </a>
                  <Link
                    to={service.href}
                    className="px-7 py-3.5 rounded-lg font-bold text-sm md:text-base border border-on-primary/40 text-on-primary hover:bg-on-primary/10 transition-all active:scale-95 inline-flex items-center gap-2"
                  >
                    View the service page
                  </Link>
                </div>
              </div>
            )}
          </motion.article>
        </div>
      </section>

      {/* MORE FROM THE PILLAR */}
      {pillar && (
        <section aria-labelledby="more-h" className="bg-surface-container-low py-16 md:py-20">
          <motion.div {...revealProps} className="max-w-screen-2xl mx-auto px-8">
            <h2 id="more-h" className="text-2xl md:text-3xl font-extrabold tracking-tight text-primary">
              More from {pillar.name}
            </h2>
            <p className="text-secondary mt-2">
              Articles in the same pillar, with the most closely related service first.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-8">
              {morePosts.map((p) => (
                <Link
                  key={p.slug}
                  to={`/insights/${p.slug}/`}
                  className="group rounded-2xl border border-outline-variant/10 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 bg-surface-container-lowest overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-primary/10 flex items-center justify-center">
                    {p.heroImage ? (
                      <img src={p.heroImage.src} alt={p.heroImage.alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <HeroIcon variant={p.heroVariant} size={48} />
                    )}
                    <div className="absolute top-4 left-4 bg-primary text-on-primary px-3 py-1 rounded-[999px] font-label text-[10px] font-bold uppercase tracking-widest">
                      {pillar.name}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col gap-2 flex-1">
                    {p.service && (
                      <span className="font-label text-[11px] uppercase tracking-wide text-tertiary font-semibold">
                        Service: {p.service}
                      </span>
                    )}
                    <h3 className="font-headline text-lg font-bold text-primary leading-snug group-hover:text-secondary transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-secondary text-sm leading-relaxed line-clamp-3">{p.metaDescription}</p>
                    <div className="mt-auto flex items-center gap-2 font-nav font-bold text-primary text-sm pt-2">
                      Read more
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ))}
              <div className="flex flex-col justify-center gap-3 p-7 border border-dashed border-outline-variant/40 rounded-2xl bg-surface-container-lowest">
                <h3 className="font-headline font-bold text-xl text-primary">See every {pillar.name} article</h3>
                <p className="text-secondary text-sm leading-relaxed">
                  Every article in this pillar, in one place.
                </p>
                <Link to={`/insights/${pillar.slug}/`} className="font-nav font-bold text-sm text-primary inline-flex items-center gap-2">
                  All {pillar.name} articles
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      )}
    </motion.div>
  );
}
