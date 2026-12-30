import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Droplets,
  GitBranch,
  HeartPulse,
  Info,
  LogOut,
  Pill,
  ShieldAlert,
  Stethoscope,
  Thermometer,
  Users,
  Wind,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  clipboard: ClipboardList,
  activity: Activity,
  pill: Pill,
  alert: AlertTriangle,
  logout: LogOut,
  info: Info,
  stethoscope: Stethoscope,
  shield: ShieldAlert,
  gitbranch: GitBranch,
  droplets: Droplets,
  heart: HeartPulse,
  zap: Zap,
  book: BookOpen,
  thermometer: Thermometer,
  users: Users,
  wind: Wind,
  clock: Clock,
  check: CheckCircle2,
};

const HERO_GRADIENTS = {
  blue: {
    bg: 'from-blue-600 to-blue-800',
    sub: 'text-blue-100',
    meta: 'text-blue-200 border-blue-400/40',
    intro: 'bg-blue-50 border-blue-200 text-blue-950',
  },
  red: {
    bg: 'from-red-600 to-rose-800',
    sub: 'text-red-100',
    meta: 'text-red-200 border-red-400/40',
    intro: 'bg-red-50 border-red-200 text-red-950',
  },
  rose: {
    bg: 'from-rose-600 to-pink-800',
    sub: 'text-rose-100',
    meta: 'text-rose-200 border-rose-400/40',
    intro: 'bg-rose-50 border-rose-200 text-rose-950',
  },
  amber: {
    bg: 'from-amber-600 to-orange-700',
    sub: 'text-amber-100',
    meta: 'text-amber-200 border-amber-400/40',
    intro: 'bg-amber-50 border-amber-200 text-amber-950',
  },
  orange: {
    bg: 'from-orange-500 to-red-700',
    sub: 'text-orange-100',
    meta: 'text-orange-200 border-orange-400/40',
    intro: 'bg-orange-50 border-orange-200 text-orange-950',
  },
  green: {
    bg: 'from-emerald-600 to-teal-700',
    sub: 'text-emerald-100',
    meta: 'text-emerald-200 border-emerald-400/40',
    intro: 'bg-emerald-50 border-emerald-200 text-emerald-950',
  },
  teal: {
    bg: 'from-teal-600 to-cyan-800',
    sub: 'text-teal-100',
    meta: 'text-teal-200 border-teal-400/40',
    intro: 'bg-teal-50 border-teal-200 text-teal-950',
  },
  cyan: {
    bg: 'from-cyan-600 to-sky-800',
    sub: 'text-cyan-100',
    meta: 'text-cyan-200 border-cyan-400/40',
    intro: 'bg-cyan-50 border-cyan-200 text-cyan-950',
  },
  purple: {
    bg: 'from-purple-600 to-indigo-800',
    sub: 'text-purple-100',
    meta: 'text-purple-200 border-purple-400/40',
    intro: 'bg-purple-50 border-purple-200 text-purple-950',
  },
  indigo: {
    bg: 'from-indigo-600 to-slate-800',
    sub: 'text-indigo-100',
    meta: 'text-indigo-200 border-indigo-400/40',
    intro: 'bg-indigo-50 border-indigo-200 text-indigo-950',
  },
  slate: {
    bg: 'from-slate-700 to-slate-900',
    sub: 'text-slate-200',
    meta: 'text-slate-300 border-slate-500/40',
    intro: 'bg-slate-50 border-slate-200 text-slate-900',
  },
};

const SECTION_THEMES = {
  blue: 'text-blue-700 bg-blue-50 border-blue-200',
  red: 'text-red-700 bg-red-50 border-red-200',
  rose: 'text-rose-700 bg-rose-50 border-rose-200',
  amber: 'text-amber-800 bg-amber-50 border-amber-200',
  orange: 'text-orange-800 bg-orange-50 border-orange-200',
  green: 'text-emerald-700 bg-emerald-50 border-emerald-200',
  teal: 'text-teal-700 bg-teal-50 border-teal-200',
  cyan: 'text-cyan-800 bg-cyan-50 border-cyan-200',
  purple: 'text-purple-700 bg-purple-50 border-purple-200',
  indigo: 'text-indigo-700 bg-indigo-50 border-indigo-200',
  slate: 'text-slate-700 bg-slate-100 border-slate-200',
};

const CALLOUT_THEMES = {
  blue: { box: 'bg-blue-50 border-blue-200 text-blue-950', bullet: 'text-blue-500', badge: 'bg-blue-100 text-blue-800' },
  red: { box: 'bg-red-50 border-red-200 text-red-950', bullet: 'text-red-500', badge: 'bg-red-100 text-red-800' },
  rose: { box: 'bg-rose-50 border-rose-200 text-rose-950', bullet: 'text-rose-500', badge: 'bg-rose-100 text-rose-800' },
  amber: { box: 'bg-amber-50 border-amber-200 text-amber-950', bullet: 'text-amber-600', badge: 'bg-amber-100 text-amber-900' },
  yellow: { box: 'bg-yellow-50 border-yellow-200 text-yellow-950', bullet: 'text-yellow-600', badge: 'bg-yellow-100 text-yellow-900' },
  orange: { box: 'bg-orange-50 border-orange-200 text-orange-950', bullet: 'text-orange-500', badge: 'bg-orange-100 text-orange-900' },
  green: { box: 'bg-green-50 border-green-200 text-green-950', bullet: 'text-green-600', badge: 'bg-green-100 text-green-800' },
  emerald: { box: 'bg-emerald-50 border-emerald-200 text-emerald-950', bullet: 'text-emerald-600', badge: 'bg-emerald-100 text-emerald-800' },
  teal: { box: 'bg-teal-50 border-teal-200 text-teal-950', bullet: 'text-teal-600', badge: 'bg-teal-100 text-teal-800' },
  cyan: { box: 'bg-cyan-50 border-cyan-200 text-cyan-950', bullet: 'text-cyan-600', badge: 'bg-cyan-100 text-cyan-800' },
  purple: { box: 'bg-purple-50 border-purple-200 text-purple-950', bullet: 'text-purple-500', badge: 'bg-purple-100 text-purple-800' },
  indigo: { box: 'bg-indigo-50 border-indigo-200 text-indigo-950', bullet: 'text-indigo-500', badge: 'bg-indigo-100 text-indigo-800' },
  slate: { box: 'bg-slate-50 border-slate-200 text-slate-900', bullet: 'text-slate-500', badge: 'bg-slate-200 text-slate-800' },
};

const TABLE_THEMES = {
  blue: { head: 'bg-blue-700 text-white', stripe: 'bg-blue-50/40', firstCol: 'text-blue-950' },
  red: { head: 'bg-red-700 text-white', stripe: 'bg-red-50/40', firstCol: 'text-red-950' },
  rose: { head: 'bg-rose-700 text-white', stripe: 'bg-rose-50/40', firstCol: 'text-rose-950' },
  amber: { head: 'bg-amber-700 text-white', stripe: 'bg-amber-50/40', firstCol: 'text-amber-950' },
  orange: { head: 'bg-orange-700 text-white', stripe: 'bg-orange-50/40', firstCol: 'text-orange-950' },
  green: { head: 'bg-emerald-700 text-white', stripe: 'bg-emerald-50/40', firstCol: 'text-emerald-950' },
  teal: { head: 'bg-teal-700 text-white', stripe: 'bg-teal-50/40', firstCol: 'text-teal-950' },
  cyan: { head: 'bg-cyan-700 text-white', stripe: 'bg-cyan-50/40', firstCol: 'text-cyan-950' },
  purple: { head: 'bg-purple-700 text-white', stripe: 'bg-purple-50/40', firstCol: 'text-purple-950' },
  indigo: { head: 'bg-indigo-700 text-white', stripe: 'bg-indigo-50/40', firstCol: 'text-indigo-950' },
  slate: { head: 'bg-slate-700 text-white', stripe: 'bg-slate-50', firstCol: 'text-slate-900' },
};

const STEP_BADGES = {
  blue: 'bg-blue-600 text-white',
  red: 'bg-red-600 text-white',
  rose: 'bg-rose-600 text-white',
  amber: 'bg-amber-600 text-white',
  orange: 'bg-orange-600 text-white',
  green: 'bg-emerald-600 text-white',
  teal: 'bg-teal-600 text-white',
  cyan: 'bg-cyan-600 text-white',
  purple: 'bg-purple-600 text-white',
  indigo: 'bg-indigo-600 text-white',
  slate: 'bg-slate-700 text-white',
};

const BULLET_COLORS = {
  blue: 'text-blue-500',
  red: 'text-red-500',
  rose: 'text-rose-500',
  amber: 'text-amber-600',
  orange: 'text-orange-500',
  green: 'text-emerald-600',
  teal: 'text-teal-600',
  cyan: 'text-cyan-600',
  purple: 'text-purple-500',
  indigo: 'text-indigo-500',
  slate: 'text-slate-500',
};

const GRID_COLS = {
  1: 'grid-cols-1',
  2: 'grid-cols-1 sm:grid-cols-2',
  3: 'grid-cols-1 sm:grid-cols-3',
};

function RichText({ text }) {
  if (text == null) return null;
  const str = String(text);
  const parts = str.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}

function ProtocolSection({ iconName, title, color = 'blue', children }) {
  const IconComp = ICON_MAP[iconName] || ClipboardList;
  const headerClass = SECTION_THEMES[color] || SECTION_THEMES.blue;
  return (
    <section className="bg-white border border-border rounded-2xl shadow-sm overflow-hidden">
      <div className={`flex flex-wrap items-center gap-2.5 px-4 sm:px-5 py-3.5 border-b border-border ${headerClass}`}>
        <IconComp className="w-4 h-4 flex-shrink-0" />
        <h3 className="text-sm font-bold leading-snug">{title}</h3>
      </div>
      <div className="px-4 sm:px-5 py-4 space-y-3.5">{children}</div>
    </section>
  );
}

function renderBlock(block, idx, sectionColor) {
  if (!block || !block.type) return null;

  if (block.type === 'text') {
    return (
      <p key={idx} className="text-sm text-foreground leading-relaxed whitespace-pre-line">
        <RichText text={block.content} />
      </p>
    );
  }

  if (block.type === 'subheading') {
    return (
      <p key={idx} className="text-xs font-bold uppercase tracking-wide text-muted-foreground pt-1">
        {block.text}
      </p>
    );
  }

  if (block.type === 'list') {
    const bulletColor = BULLET_COLORS[block.color || sectionColor] || BULLET_COLORS.blue;
    if (block.ordered) {
      return (
        <ol key={idx} className="space-y-1.5 text-sm text-foreground list-decimal list-inside">
          {(block.items || []).map((item, i) => (
            <li key={i} className="leading-relaxed">
              {typeof item === 'string' ? (
                <RichText text={item} />
              ) : (
                <>
                  {item.label && <strong className="font-semibold">{item.label}: </strong>}
                  <RichText text={item.text} />
                </>
              )}
            </li>
          ))}
        </ol>
      );
    }
    return (
      <ul key={idx} className="space-y-1.5 text-sm text-foreground">
        {(block.items || []).map((item, i) => (
          <li key={i} className="flex gap-2 leading-relaxed">
            <span className={`${bulletColor} flex-shrink-0 mt-0.5`}>•</span>
            <span>
              {typeof item === 'string' ? (
                <RichText text={item} />
              ) : (
                <>
                  {item.label && <strong className="font-semibold">{item.label}: </strong>}
                  <RichText text={item.text} />
                </>
              )}
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === 'callout') {
    const theme = CALLOUT_THEMES[block.tone] || CALLOUT_THEMES.blue;
    return (
      <div key={idx} className={`rounded-xl border p-3.5 text-xs leading-relaxed ${theme.box}`}>
        {block.title && <p className="font-bold text-xs mb-1.5">{block.title}</p>}
        {block.text && (
          <p className="whitespace-pre-line">
            <RichText text={block.text} />
          </p>
        )}
        {Array.isArray(block.items) && block.items.length > 0 && (
          <ul className={`space-y-1 ${block.text ? 'mt-2' : ''}`}>
            {block.items.map((item, i) => (
              <li key={i} className="flex gap-1.5">
                <span className={`${theme.bullet} flex-shrink-0`}>•</span>
                <span>
                  {typeof item === 'string' ? (
                    <RichText text={item} />
                  ) : (
                    <>
                      {item.label && <strong className="font-semibold">{item.label}: </strong>}
                      <RichText text={item.text} />
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  if (block.type === 'cards') {
    const gridClass = GRID_COLS[block.cols] || GRID_COLS[2];
    return (
      <div key={idx} className={`grid ${gridClass} gap-3`}>
        {(block.items || []).map((card, i) => {
          const theme = CALLOUT_THEMES[card.tone] || CALLOUT_THEMES.slate;
          return (
            <div key={i} className={`rounded-xl border p-3.5 text-xs leading-relaxed ${theme.box}`}>
              {(card.badge || card.title) && (
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  {card.badge && (
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full ${theme.badge}`}>
                      {card.badge}
                    </span>
                  )}
                  {card.title && <p className="font-bold text-xs">{card.title}</p>}
                </div>
              )}
              {card.text && (
                <p className="whitespace-pre-line">
                  <RichText text={card.text} />
                </p>
              )}
              {Array.isArray(card.items) && card.items.length > 0 && (
                <ul className={`space-y-1 ${card.text ? 'mt-2' : ''}`}>
                  {card.items.map((item, j) => (
                    <li key={j} className="flex gap-1.5">
                      <span className={`${theme.bullet} flex-shrink-0`}>•</span>
                      <span>
                        {typeof item === 'string' ? (
                          <RichText text={item} />
                        ) : (
                          <>
                            {item.label && <strong className="font-semibold">{item.label}: </strong>}
                            <RichText text={item.text} />
                          </>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (block.type === 'table') {
    const theme = TABLE_THEMES[block.color || sectionColor] || TABLE_THEMES.blue;
    const alignments = block.alignments || [];
    return (
      <div key={idx} className="space-y-1.5">
        {block.caption && (
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">{block.caption}</p>
        )}
        <div className="overflow-x-auto rounded-xl border border-border shadow-xs">
          <table className="min-w-full text-xs border-collapse">
            <thead>
              <tr className={theme.head}>
                {(block.headers || []).map((header, i) => (
                  <th
                    key={i}
                    className={`px-3 py-2.5 font-bold whitespace-nowrap ${
                      alignments[i] === 'center' ? 'text-center' : alignments[i] === 'right' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {(block.rows || []).map((row, rIdx) => (
                <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : theme.stripe}>
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-3 py-2 align-top leading-relaxed whitespace-pre-line ${
                        cIdx === 0 ? `font-semibold ${theme.firstCol}` : 'text-foreground'
                      } ${
                        alignments[cIdx] === 'center' ? 'text-center' : alignments[cIdx] === 'right' ? 'text-right' : 'text-left'
                      }`}
                    >
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {block.note && (
          <p className="text-[11px] text-muted-foreground leading-relaxed px-0.5">
            <RichText text={block.note} />
          </p>
        )}
      </div>
    );
  }

  if (block.type === 'steps') {
    return (
      <div key={idx} className="space-y-2.5">
        {block.title && (
          <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{block.title}</p>
        )}
        <div className="space-y-2">
          {(block.steps || []).map((st, sIdx) => {
            const tone = st.tone || sectionColor || 'blue';
            const theme = CALLOUT_THEMES[tone] || CALLOUT_THEMES.blue;
            const badgeClass = STEP_BADGES[tone] || STEP_BADGES.blue;
            return (
              <div key={sIdx} className={`rounded-xl border p-3.5 text-xs ${theme.box}`}>
                <div className="flex items-start gap-2.5">
                  <span className={`inline-flex items-center justify-center min-w-[24px] h-6 px-1.5 rounded-lg text-[11px] font-bold flex-shrink-0 ${badgeClass}`}>
                    {st.step ?? sIdx + 1}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1">
                    {st.label && <p className="font-bold text-xs">{st.label}</p>}
                    {st.text && (
                      <p className="leading-relaxed whitespace-pre-line">
                        <RichText text={st.text} />
                      </p>
                    )}
                    {Array.isArray(st.items) && st.items.length > 0 && (
                      <ul className="space-y-0.5 pt-0.5">
                        {st.items.map((item, k) => (
                          <li key={k} className="flex gap-1.5 leading-relaxed">
                            <span className={`${theme.bullet} flex-shrink-0`}>•</span>
                            <span>
                              {typeof item === 'string' ? (
                                <RichText text={item} />
                              ) : (
                                <>
                                  {item.label && <strong className="font-semibold">{item.label}: </strong>}
                                  <RichText text={item.text} />
                                </>
                              )}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (block.type === 'kv') {
    return (
      <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {(block.items || []).map((item, i) => (
          <div key={i} className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs">
            <p className="font-bold text-slate-800">{item.key}</p>
            <p className="text-slate-600 mt-0.5 leading-relaxed whitespace-pre-line">
              <RichText text={item.value} />
            </p>
          </div>
        ))}
      </div>
    );
  }

  return null;
}

export default function StructuredProtocolRenderer({ protocol }) {
  if (!protocol) return null;
  const hero = HERO_GRADIENTS[protocol.color] || HERO_GRADIENTS.blue;
  const introParagraphs = Array.isArray(protocol.intro)
    ? protocol.intro
    : protocol.intro
      ? [protocol.intro]
      : [];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className={`bg-gradient-to-br ${hero.bg} rounded-2xl p-5 text-white shadow-sm`}>
        <p className={`${hero.sub} text-xs font-semibold mb-0.5`}>
          Protocolo Clínico · {protocol.especialidade}
        </p>
        <h1 className="text-xl sm:text-2xl font-extrabold leading-tight">
          {protocol.icon ? `${protocol.icon} ` : ''}
          {protocol.title}
        </h1>
        {protocol.subtitle && (
          <p className={`${hero.sub} text-sm mt-0.5`}>{protocol.subtitle}</p>
        )}
        {protocol.source && (
          <p className={`${hero.meta} text-xs mt-3 border-t pt-2`}>
            {protocol.source}
          </p>
        )}
      </div>

      {/* Optional Calculator Shortcut */}
      {protocol.shortcut && (
        <Link to={protocol.shortcut.path} className="block">
          <div className="flex items-center gap-3 bg-sky-50 border-2 border-sky-300 rounded-2xl px-4 py-3 hover:bg-sky-100 transition-colors cursor-pointer">
            <div className="w-9 h-9 bg-sky-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Calculator className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-sky-900">{protocol.shortcut.label}</p>
              {protocol.shortcut.desc && (
                <p className="text-xs text-sky-700">{protocol.shortcut.desc}</p>
              )}
            </div>
            <ChevronRight className="w-4 h-4 text-sky-500 flex-shrink-0" />
          </div>
        </Link>
      )}

      {/* Intro / Definition */}
      {introParagraphs.length > 0 && (
        <div className={`rounded-2xl border p-4 text-sm leading-relaxed space-y-2 ${hero.intro}`}>
          {introParagraphs.map((para, i) => (
            <p key={i}>
              <RichText text={para} />
            </p>
          ))}
        </div>
      )}

      {/* Clinical Sections */}
      {(protocol.sections || []).map((section, sIdx) => (
        <ProtocolSection
          key={sIdx}
          iconName={section.icon}
          title={section.title}
          color={section.color || protocol.color || 'blue'}
        >
          {(section.blocks || []).map((block, bIdx) =>
            renderBlock(block, bIdx, section.color || protocol.color || 'blue')
          )}
        </ProtocolSection>
      ))}

      {/* References */}
      {Array.isArray(protocol.references) && protocol.references.length > 0 && (
        <ProtocolSection iconName="info" title="Referências Bibliográficas" color="purple">
          <ul className="space-y-1.5 text-xs text-muted-foreground">
            {protocol.references.map((ref, i) => (
              <li key={i} className="flex gap-2 leading-relaxed">
                <span className="font-bold text-purple-700 flex-shrink-0">[{i + 1}]</span>
                <span>{ref}</span>
              </li>
            ))}
          </ul>
        </ProtocolSection>
      )}
    </div>
  );
}
