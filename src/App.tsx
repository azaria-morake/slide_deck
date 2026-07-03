import React, { useState, useCallback, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Globe,
  Compass,
  ShieldCheck,
  Sliders,
  Cpu,
  Database,
  Code,
  Terminal,
} from 'lucide-react';

// ─── Design System Tokens ────────────────────────────────────────────────────
const T = {
  red: '#D94141',
  ink: '#2b2927',
  dark: '#1a1614',
  muted: '#8c857b',
  border: '#c4beb3',
  cream: '#faf8f5',
  warm: '#f1ede6',
  rexGold: '#C89A2E',
  rexNavy: '#1B3A5C',
  boostCyan: '#00FFFF',
};

// ─── Enums ────────────────────────────────────────────────────────────────────
enum Language { ENGLISH = 'ENGLISH', ARABIC = 'ARABIC' }
enum NavigationMode { BASE = 'BASE', ADVANCED = 'ADVANCED' }
enum UserRole { PUBLIC = 'PUBLIC', VERIFIED_INVESTOR = 'VERIFIED_INVESTOR', MOBILE_ADMIN = 'MOBILE_ADMIN' }

// ─── Logo Components ─────────────────────────────────────────────────────────

/** UX Giants Logo — rendered as the actual PNG or inline SVG fallback */
const UXGiantsLogo: React.FC<{ size?: number; className?: string }> = ({ size = 120, className = '' }) => (
  <img
    src="/uxgiants-logo-D94141.png"
    alt="UX Giants"
    width={size}
    className={`object-contain ${className}`}
    onError={(e) => {
      // Inline SVG fallback
      const target = e.currentTarget;
      target.style.display = 'none';
      const svg = document.createElement('div');
      svg.innerHTML = `<svg width="${size}" height="${Math.round(size * 1.4)}" viewBox="0 0 120 168" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="0" width="100" height="110" rx="14" fill="${T.red}"/>
        <rect x="24" y="14" width="72" height="82" rx="6" fill="white" opacity="0.15"/>
        <text x="60" y="72" font-family="Arial Black,sans-serif" font-weight="900" font-size="36" fill="white" text-anchor="middle">UX</text>
        <text x="60" y="148" font-family="Arial Black,sans-serif" font-weight="900" font-size="22" fill="${T.red}" text-anchor="middle">GIANTS</text>
      </svg>`;
      target.parentNode?.insertBefore(svg.firstChild!, target.nextSibling);
    }}
  />
);

/** REX Logo */
const RexLogo: React.FC<{ size?: number; className?: string }> = ({ size = 220, className = '' }) => (
  <img
    src="/rex.png"
    alt="REX — Realty Exchange Token"
    width={size}
    className={`object-contain ${className}`}
  />
);

/** BoostOn Logo - shown on dark background, the PNG has white+cyan branding */
const BoostOnLogo: React.FC<{ size?: number; className?: string }> = ({ size = 200, className = '' }) => (
  <img
    src="/Logo-BOOSTON-biz-480x242.png"
    alt="BoostOn"
    width={size}
    className={`object-contain ${className}`}
  />
);

// ─── Slide Components ─────────────────────────────────────────────────────────

interface SlideProps {
  language: Language;
  navMode: NavigationMode;
  activeRole: UserRole;
  onLanguageToggle: () => void;
  onNavModeToggle: () => void;
  onRoleCycle: () => void;
}

/** SLIDE 0 — Cover */
const SlideCover: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full">
    {/* Top accent bar */}
    <div className="h-1 bg-uxg-red flex-shrink-0" />

    <div className="flex-1 grid grid-cols-12 min-h-0">
      {/* Left: Deep dark panel */}
      <div className="col-span-5 bg-uxg-dark flex flex-col justify-between p-10 lg:p-14">
        <div className="animate-fade-up opacity-0 stagger-1">
          <UXGiantsLogo size={100} />
        </div>

        <div className="space-y-6 animate-fade-up opacity-0 stagger-3">
          <div className="space-y-2">
            <div className="w-10 h-0.5 bg-uxg-red" />
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-uxg-muted">Presented By</p>
            <h3 className="text-white font-bold text-xl leading-tight">Azaria Morake</h3>
            <p className="text-uxg-muted text-sm font-medium">Chief Product Engineer</p>
          </div>
          <div className="space-y-1 font-mono text-[10px]">
            <p className="text-uxg-muted uppercase tracking-widest">UX Giants Technologies</p>
            <p className="text-uxg-muted opacity-60">uxgiantscompany@gmail.com</p>
            <p className="text-uxg-muted opacity-60">Johannesburg, South Africa</p>
          </div>
        </div>

        <div className="animate-fade-up opacity-0 stagger-5">
          <p className="font-mono text-[9px] text-uxg-muted/40 uppercase tracking-widest">REF: UXG-2026-BIF01</p>
        </div>
      </div>

      {/* Right: Main content */}
      <div className="col-span-7 bg-uxg-cream flex flex-col justify-center px-12 lg:px-16 py-12 relative overflow-hidden">
        {/* Background grid texture */}
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(${T.ink} 1px, transparent 1px), linear-gradient(90deg, ${T.ink} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="relative space-y-8">
          <div className="animate-slide-in opacity-0 stagger-2">
            <span
              className="inline-block px-2.5 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-white"
              style={{ backgroundColor: T.red }}
            >
              Technical Architecture Blueprint
            </span>
          </div>

          <div className="animate-slide-in opacity-0 stagger-3 space-y-2">
            <h1 className="font-black text-5xl lg:text-6xl xl:text-7xl uppercase leading-[0.9] tracking-tight text-uxg-ink">
              REX<br/>
              <span style={{ color: T.red }}>Digital</span><br/>
              Real Estate<br/>
              Investment
            </h1>
            <p className="font-black text-2xl lg:text-3xl uppercase text-uxg-ink">Platform</p>
          </div>

          <div className="animate-slide-in opacity-0 stagger-4 pt-2">
            <div className="grid grid-cols-3 gap-0 border border-uxg-border">
              {[
                { label: 'Stack', value: 'React Native' },
                { label: 'Framework', value: 'Tier 2 Shell' },
                { label: 'Phase', value: 'Architecture' },
              ].map((item, i) => (
                <div key={i} className={`p-3 ${i < 2 ? 'border-r border-uxg-border' : ''}`}>
                  <p className="font-mono text-[8px] uppercase tracking-widest text-uxg-muted">{item.label}</p>
                  <p className="font-bold text-xs text-uxg-ink mt-0.5">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-in opacity-0 stagger-5">
            <p className="text-uxg-muted text-sm leading-relaxed max-w-md">
              A production-ready structural shell implementing Object-Oriented Architecture principles across the full REX investment platform lifecycle.
            </p>
          </div>
        </div>

        {/* Corner mark */}
        <div
          className="absolute bottom-0 right-0 w-16 h-16"
          style={{ background: `linear-gradient(135deg, transparent 50%, ${T.red} 50%)` }}
        />
      </div>
    </div>
  </div>
);

/** SLIDE 1 — REX × BoostOn Partnership */
const SlidePartnership: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 grid grid-cols-2 min-h-0">
      {/* REX Panel */}
      <div
        className="flex flex-col items-center justify-center gap-8 p-12 relative overflow-hidden"
        style={{ background: '#003756' }}
      >
        {/* Subtle diagonal pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #C89A2E 0px, #C89A2E 1px, transparent 1px, transparent 60px)`,
          }}
        />
        <div className="relative space-y-6 text-center animate-fade-up opacity-0 stagger-1">
          <RexLogo size={260} className="mx-auto drop-shadow-xl" />
          <div className="space-y-1">
            <p className="text-white/60 font-mono text-xs uppercase tracking-widest">Realty Exchange Token</p>
            <p className="text-white/40 font-mono text-[9px]">Digital Real Estate Investment Infrastructure</p>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2">
            {[
              { label: 'Fractional', desc: 'Token Investment' },
              { label: 'VARA', desc: 'Compliant' },
            ].map((item, i) => (
              <div key={i} className="border p-3 text-center" style={{ borderColor: `${T.rexGold}30` }}>
                <p className="font-bold text-sm" style={{ color: T.rexGold }}>{item.label}</p>
                <p className="text-white/50 text-[10px] font-mono mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BoostOn Panel — logo only */}
      <div
        className="flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, #0a0a0a 0%, #111 100%)` }}
      >
        {/* Cyan glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
          style={{ backgroundColor: T.boostCyan }}
        />
        <div className="relative animate-fade-up opacity-0 stagger-2">
          <BoostOnLogo size={280} className="drop-shadow-xl" />
        </div>
      </div>
    </div>

    {/* Connector strip */}
    <div className="bg-uxg-ink flex items-center justify-center py-4 gap-6">
      <span className="font-mono text-[10px] uppercase tracking-widest text-uxg-muted">Strategic Partnership</span>
      <div className="flex items-center gap-3">
        <span className="font-bold text-sm text-uxg-muted font-mono" style={{ color: T.rexGold }}>REX{'}'}</span>
        <div className="w-8 h-px bg-uxg-red" />
        <span className="font-bold text-sm font-mono" style={{ color: T.boostCyan }}>BoostOn</span>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-widest text-uxg-muted">Powered by UX Giants</span>
    </div>
  </div>
);

/** SLIDE 2 — Executive Summary */
const SlideExecutiveSummary: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 grid grid-cols-12 min-h-0">
      {/* Left sidebar */}
      <div className="col-span-3 bg-uxg-ink border-r border-uxg-ink/20 flex flex-col justify-between p-8">
        <div className="space-y-6">
          <div className="animate-fade-up opacity-0 stagger-1">
            <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-red mb-1">Slide 01</p>
            <h2 className="font-black text-white text-xl uppercase leading-tight">Executive<br/>Summary</h2>
            <div className="w-8 h-0.5 bg-uxg-red mt-3" />
          </div>
          <div className="animate-fade-up opacity-0 stagger-2">
            <div className="flex items-center gap-2 text-uxg-red">
              <Layers className="w-4 h-4" />
              <span className="font-mono text-[9px] uppercase tracking-wider">Structural Framework</span>
            </div>
          </div>
        </div>
        <div className="animate-fade-up opacity-0 stagger-5">
          <blockquote className="border-l-2 border-uxg-red pl-3">
            <p className="text-uxg-muted text-[10px] font-mono italic leading-relaxed">
              "Engineering discipline as the foundation of experience design."
            </p>
          </blockquote>
        </div>
      </div>

      {/* Main content */}
      <div className="col-span-9 overflow-auto p-8 lg:p-12 space-y-8">
        <div className="animate-slide-in opacity-0 stagger-2">
          <p className="text-lg font-semibold leading-relaxed text-uxg-ink max-w-2xl">
            This presentation delivers the foundational{' '}
            <span className="font-black" style={{ color: T.red }}>Object-Oriented Architecture</span>{' '}
            (OOA/OOD/OOP) for the REX digital real estate investment platform — a highly structural, data-agnostic frontend architecture aligned to the{' '}
            <span className="font-bold">Tier 2 Professional Structural Shell</span> framework.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 animate-fade-up opacity-0 stagger-3">
          {[
            {
              color: T.red,
              title: 'Data-Agnostic Interface',
              body: 'Completely decoupled UX workflows from underlying real-time transactional and database data streams.',
            },
            {
              color: T.ink,
              title: 'Isolated Foundation',
              body: 'Operates seamlessly as an isolated frontend framework, proving structural pathways directly to stakeholders.',
            },
            {
              color: T.muted,
              title: 'Future-Proof Integration',
              body: 'Prepared to absorb Fireblocks, UAE Pass KYC, and VARA smart contracts without structural redesign.',
            },
          ].map((card, i) => (
            <div
              key={i}
              className="border border-uxg-border bg-white p-5 hover:shadow-md transition-shadow duration-200"
              style={{ borderLeftColor: card.color, borderLeftWidth: 4 }}
            >
              <h3 className="font-black text-sm uppercase mb-2" style={{ color: card.color }}>{card.title}</h3>
              <p className="text-xs text-uxg-muted leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        <div
          className="border-l-4 p-5 animate-fade-up opacity-0 stagger-4"
          style={{ backgroundColor: T.ink, borderLeftColor: T.red }}
        >
          <span className="font-mono text-[9px] uppercase tracking-widest font-bold block mb-2" style={{ color: T.red }}>
            Executive Objective
          </span>
          <p className="text-uxg-cream/80 text-sm leading-relaxed font-mono">
            This session maps the underlying engineering classes, structural workflows, and interface abstractions — guaranteeing a resilient, regulatory-compliant asset capable of immediate stakeholder alignment and seamless enterprise-level scaling.
          </p>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 3 — Core Architectural Pillars */
const SlideArchitecturePillars: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-8">
      <div className="flex items-start justify-between animate-fade-up opacity-0 stagger-1">
        <div>
          <div className="flex items-center gap-2 text-uxg-red mb-2">
            <Cpu className="w-5 h-5" />
            <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 02 // Engineering Philosophy</span>
          </div>
          <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">Core Architectural Pillars</h2>
          <p className="text-uxg-muted text-sm mt-2">Our approach treats UX design as a direct, predictable outcome of rigid software engineering discipline.</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 animate-fade-up opacity-0 stagger-2">
        {[
          {
            num: '01',
            color: T.red,
            title: 'Strict Separation of Concerns',
            detail: 'Visual presentation tokens — language configurations, dual-mode navigation engines, and role-based access layouts — are managed independently of external data streams.',
          },
          {
            num: '02',
            color: T.ink,
            title: 'Encapsulation of Brand Logic',
            detail: 'Design primitives including dual typography matrices (MADE TOMMY for LTR, TAJAWAL for RTL) and strict brand color tokens are treated as rigid structural rules governed by an internal global state engine.',
          },
          {
            num: '03',
            color: T.muted,
            title: 'Interface-Driven Integration Readiness',
            detail: "Target data dependencies are abstracted into strictly typed Service Interfaces. When backend frameworks go live, engineers connect APIs straight to these existing interfaces — the entire visual shell is preserved.",
          },
        ].map((pillar, i) => (
          <div key={i} className="flex flex-col bg-uxg-warm border border-uxg-border hover:shadow-lg transition-all duration-200 group">
            <div className="p-5 flex-1">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="font-mono text-xs font-bold text-white px-2 py-1"
                  style={{ backgroundColor: pillar.color }}
                >
                  {pillar.num}
                </span>
                <div className="flex-1 h-px bg-uxg-border" />
              </div>
              <h4 className="font-black text-sm uppercase mb-3" style={{ color: pillar.color }}>{pillar.title}</h4>
              <p className="text-xs text-uxg-muted leading-relaxed">{pillar.detail}</p>
            </div>
            <div className="h-1 group-hover:opacity-100 opacity-0 transition-opacity" style={{ backgroundColor: pillar.color }} />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-4 gap-0 border border-uxg-border animate-fade-up opacity-0 stagger-4">
        {[
          { label: 'Frontend', value: 'React Native' },
          { label: 'Styling', value: 'Tailwind CSS' },
          { label: 'Backend (Phase 2)', value: 'Python FastAPI' },
          { label: 'Compliance', value: 'VARA / UAE Pass' },
        ].map((item, i) => (
          <div key={i} className={`p-4 ${i < 3 ? 'border-r border-uxg-border' : ''}`}>
            <p className="font-mono text-[8px] uppercase tracking-widest text-uxg-muted">{item.label}</p>
            <p className="font-bold text-xs text-uxg-ink mt-1">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** SLIDE 4 — OOA: Domain Entities */
const SlideDomainEntities: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Database className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 03 // Conceptual Decomposition</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOA — Core Domain Entities</h2>
        <p className="text-uxg-muted text-sm mt-2">Mapping real-world domain entities, behaviors, and constraints into an abstract conceptual model.</p>
      </div>

      <div className="grid grid-cols-5 gap-4 animate-fade-up opacity-0 stagger-2">
        {[
          { name: 'User / Actor', desc: 'Base identity interacting with system viewports.', attrs: ['sessionState', 'currentLanguage', 'navigationMode'], color: T.red },
          { name: 'Role', desc: 'Defines permissions and configuration boundaries.', attrs: ['PublicUser', 'VerifiedInvestor', 'MobileAdministrator'], color: T.red },
          { name: 'PropertyAsset', desc: 'Structural representation of a fractional token asset.', attrs: ['titleDeedRef', 'assetValueAED', 'tokenPrice'], color: T.ink },
          { name: 'Wallet', desc: 'UI container handling financial state mechanics.', attrs: ['totalBalance', 'fiatFormState', 'withdrawalState'], color: T.ink },
          { name: 'Transaction', desc: 'Abstract placeholder for systemic activity tracking.', attrs: ['transactionId', 'amount', 'status'], color: T.muted },
        ].map((entity, i) => (
          <div key={i} className="bg-white border border-uxg-border flex flex-col">
            <div className="p-3 border-b border-uxg-border/50">
              <span className="font-mono text-[9px] font-bold block" style={{ color: entity.color }}>■ {entity.name}</span>
              <p className="text-[10px] text-uxg-muted mt-1 leading-tight">{entity.desc}</p>
            </div>
            <div className="p-2 bg-uxg-warm flex-1">
              {entity.attrs.map((attr, j) => (
                <div key={j} className="font-mono text-[9px] text-uxg-ink py-0.5 border-b border-uxg-border/30 last:border-0">
                  <span className="text-uxg-muted">+ </span>{attr}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="animate-fade-up opacity-0 stagger-3 grid grid-cols-2 gap-6">
        <div className="bg-uxg-ink p-5 border-l-4 border-uxg-red">
          <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-red font-bold mb-2">Key Principle</p>
          <p className="text-uxg-cream/80 text-sm leading-relaxed">These domain entities act as pure data-agnostic interfaces — they define shape and behavior without coupling to live backend data sources.</p>
        </div>
        <div className="border-2 border-dashed border-uxg-border p-5">
          <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-3">Integration Readiness</p>
          <div className="space-y-2">
            {['Fireblocks API ← WalletData', 'UAE Pass ← UserSession', 'VARA ← Transaction', 'Dubai Land Dept ← PropertyAsset'].map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-uxg-red flex-shrink-0" />
                <span className="font-mono text-uxg-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 5 — System Constraints */
const SlideSystemConstraints: React.FC<SlideProps> = ({ language, onLanguageToggle }) => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Globe className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 04 // System Logic Constraints</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOA — System Constraints &amp; Rules</h2>
      </div>

      <div className="grid grid-cols-2 gap-6 animate-fade-up opacity-0 stagger-2">
        {/* Rule A */}
        <div className="border-2 border-uxg-ink bg-white p-6 relative">
          <div className="absolute top-0 right-0 bg-uxg-ink text-white font-mono text-[9px] uppercase px-2 py-1">Rule Matrix A</div>
          <h3 className="font-black text-sm uppercase mt-2 mb-3" style={{ color: T.red }}>Localization Execution</h3>
          <p className="text-xs text-uxg-muted mb-4 leading-relaxed">
            If <code className="bg-uxg-warm px-1.5 py-0.5 font-mono text-[10px] font-bold">currentLanguage</code> evaluates to <code className="bg-uxg-warm px-1.5 py-0.5 font-mono text-[10px] font-bold">ARABIC</code>, the layout engine shifts globally to RTL and typography swaps to <strong>TAJAWAL</strong>. English forces LTR with <strong>MADE TOMMY</strong>.
          </p>

          <div className="border border-dashed border-uxg-border p-4 bg-uxg-cream space-y-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-muted font-bold">Live Runtime Emulator:</p>
            <button
              id="language-toggle-btn"
              onClick={onLanguageToggle}
              className="w-full text-white font-mono text-[10px] font-bold uppercase py-2.5 transition-colors duration-150 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-uxg-red"
              style={{ backgroundColor: T.red }}
            >
              Trigger handleLanguageToggle()
            </button>
            <div className="bg-uxg-ink p-3 font-mono text-[10px]">
              <span className="text-uxg-muted">Font: </span>
              <span className="font-bold" style={{ color: T.red }}>
                {language === Language.ENGLISH ? 'MADE TOMMY (Sans)' : 'TAJAWAL (Arabic UI)'}
              </span>
              <br />
              <span className="text-uxg-muted">Direction: </span>
              <span className="font-bold" style={{ color: T.red }}>
                {language === Language.ENGLISH ? 'LTR →' : '← RTL'}
              </span>
            </div>
          </div>
        </div>

        {/* Rule B */}
        <div className="border-2 border-uxg-ink bg-white p-6 relative">
          <div className="absolute top-0 right-0 bg-uxg-red text-white font-mono text-[9px] uppercase px-2 py-1">Rule Matrix B</div>
          <h3 className="font-black text-sm uppercase mt-2 mb-3 text-uxg-ink">Navigation Mechanics</h3>
          <p className="text-xs text-uxg-muted mb-4 leading-relaxed">
            Viewports dynamically toggle behavior based on state: <code className="bg-uxg-warm px-1.5 py-0.5 font-mono text-[10px] font-bold">BASE</code> (tactile navigation + standard inputs) or <code className="bg-uxg-warm px-1.5 py-0.5 font-mono text-[10px] font-bold">ADVANCED</code> (gesture-focused power interface).
          </p>
          <div className="border-t border-uxg-border pt-4">
            <h4 className="font-black text-xs uppercase text-uxg-muted mb-2">Role-Based Access Control (RBAC)</h4>
            <p className="text-xs text-uxg-muted leading-relaxed">
              Unauthenticated routes restrict the state engine to <code className="bg-uxg-warm px-1 font-mono text-[9px]">PublicUser</code> components, blocking rendering vectors into investor metrics or admin ingestion pipelines.
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            {['PUBLIC', 'INVESTOR', 'ADMIN'].map((role, i) => (
              <div key={i} className="text-center py-2 border border-uxg-border font-mono text-[9px] font-bold text-uxg-muted">
                {role}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 6 — OOD Core Managers */
const SlideCoreManagers: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Sliders className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 05 // Class Modeling</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOD — Core Managers</h2>
        <p className="text-uxg-muted text-sm mt-2">Transitioning from conceptual analysis to clean architecture — defining operational parameters and behavioral controller encapsulation.</p>
      </div>

      <div className="grid grid-cols-2 gap-6 animate-fade-up opacity-0 stagger-2">
        {[
          {
            className: 'AppStateManager',
            tag: 'Global Manager',
            tagColor: T.red,
            headerColor: T.ink,
            role: 'Orchestrates and encapsulates global visual presentation states including theme, direction rules, and navigation gesture preferences.',
            methods: ['toggleLanguage(): void', 'setNavigationMode(mode: NavigationMode): void', 'applyGlobalLocalizationTokens(): void'],
          },
          {
            className: 'LocalizationConfig',
            tag: 'Immutable',
            tagColor: T.ink,
            headerColor: T.muted,
            role: 'Encapsulates translation vectors and config mappings, binding fonts and directions strictly to the global state controller rules.',
            methods: ['getFontFamily(): string', 'getLayoutDirection(): Direction', 'getTranslationVector(key: string): string'],
          },
        ].map((cls, i) => (
          <div key={i} className="bg-white border border-uxg-ink font-mono text-xs overflow-hidden">
            <div className="flex justify-between items-center px-4 py-3" style={{ backgroundColor: cls.headerColor }}>
              <span className="font-bold text-white">class {cls.className}</span>
              <span className="text-[9px] text-white px-1.5 py-0.5 font-bold" style={{ backgroundColor: cls.tagColor + '99' }}>{cls.tag}</span>
            </div>
            <div className="p-4 space-y-3">
              <div>
                <p className="text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-1">Responsibilities:</p>
                <p className="text-[11px] font-sans text-uxg-ink leading-relaxed">{cls.role}</p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-2">Public Methods:</p>
                {cls.methods.map((method, j) => (
                  <div key={j} className="py-1 border-b border-uxg-border/40 last:border-0">
                    <span className="text-uxg-red font-bold">+ </span>
                    <span className="text-uxg-ink">{method}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Architecture flow */}
      <div className="animate-fade-up opacity-0 stagger-3 bg-uxg-warm border border-uxg-border p-5">
        <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-3">Architecture Flow</p>
        <div className="flex items-center gap-2 overflow-x-auto">
          {['UserInput', '→', 'AppStateManager', '→', 'LocalizationConfig', '→', 'ViewportShell', '→', 'DOM Render'].map((step, i) => (
            <span
              key={i}
              className={`flex-shrink-0 ${step === '→' ? 'text-uxg-red font-bold' : 'bg-white border border-uxg-border px-2 py-1'} font-mono text-[10px] font-bold text-uxg-ink`}
            >
              {step}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 7 — Authentication */
const SlideAuthentication: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <ShieldCheck className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 06 // Domain Authorization</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOD — Authentication &amp; Viewport Shells</h2>
      </div>

      <div className="animate-fade-up opacity-0 stagger-2 bg-white border-2 border-uxg-ink p-5 font-mono text-xs">
        <div className="border-b border-uxg-border pb-3 mb-4 flex items-center gap-3">
          <span className="text-white px-2 py-0.5 text-[9px] uppercase font-bold" style={{ backgroundColor: T.red }}>Context Entity</span>
          <strong className="text-sm text-uxg-ink">class UserSession</strong>
        </div>
        <p className="font-sans text-xs text-uxg-muted mb-3">Tracks ongoing session validation and runs structural authorization checks to map client viewports to proper routes.</p>
        <div className="p-3" style={{ backgroundColor: T.warm }}>
          <div className="font-bold" style={{ color: T.red }}>+ authenticate(credentials: Dictionary): boolean</div>
          <div className="font-bold" style={{ color: T.red }}>+ getCurrentRole(): Role</div>
          <div className="font-bold text-uxg-muted">+ invalidateSession(): void</div>
        </div>
      </div>

      <div className="animate-fade-up opacity-0 stagger-3 border border-uxg-border bg-uxg-warm p-5">
        <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-4">Abstract Polymorphic Role Strategy — Hierarchy Model</p>
        <div className="flex items-stretch gap-3">
          <div className="border-2 border-uxg-ink bg-white p-4 font-mono text-xs text-center min-w-[140px]">
            <div className="font-bold text-xs uppercase" style={{ color: T.red }}>abstract class Role</div>
            <div className="text-[9px] text-uxg-muted mt-2">+ getAccessibleRoutes()</div>
            <div className="text-[9px] text-uxg-muted">+ canAccessFeature()</div>
          </div>
          <div className="flex items-center">
            <div className="flex flex-col items-start gap-1">
              {['PublicUserRole', 'VerifiedInvestorRole', 'MobileAdminRole'].map((role, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-8 h-px bg-uxg-muted" />
                  <div className="border border-dashed border-uxg-border bg-white px-3 py-2 font-mono text-[10px] font-bold text-uxg-ink whitespace-nowrap">
                    {role}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 8 — Viewport Component Shells */
const SlideViewportShells: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Compass className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 07 // Structural Components</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOD — Viewport Component Shells</h2>
        <p className="text-uxg-muted text-sm mt-2">Data-agnostic presentation layers generating screen layouts without local state mutation side effects.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 animate-fade-up opacity-0 stagger-2">
        {[
          { name: 'MarketplaceShell', color: T.ink, desc: 'Renders property layout blocks based on abstract listing interfaces.', methods: ['renderListingGrid(): JSX', 'applyFilters(criteria): void', 'renderEmptyState(): JSX'] },
          { name: 'PropertyDetailBlueprint', color: T.ink, desc: 'Handles localized dynamic display math without server dependency.', methods: ['calculateFractionalValue(sqm, val)', 'renderTokenMetrics(): JSX', 'renderMediaGallery(): JSX'] },
          { name: 'InvestorDashboardFramework', color: T.muted, desc: 'Assembles composite visual panels for wallet metrics and portfolio asset arrays.', methods: ['renderWallet(): JSX', 'renderPortfolioGrid(): JSX', 'renderReturnMetrics(): JSX'] },
          { name: 'AdminDashboardFramework', color: T.muted, desc: 'Builds data-entry forms and manual control loops for operators.', methods: ['renderIngestionForm(): JSX', 'renderPurchaseDriveConsole(): JSX', 'renderVelocityChart(): JSX'] },
        ].map((shell, i) => (
          <div key={i} className="bg-white border border-uxg-border p-4 hover:border-uxg-red transition-colors duration-200" style={{ borderLeftColor: shell.color, borderLeftWidth: 3 }}>
            <h4 className="font-black text-sm uppercase mb-1.5 font-mono" style={{ color: shell.color }}>{shell.name}</h4>
            <p className="text-xs text-uxg-muted mb-3">{shell.desc}</p>
            <div className="space-y-1">
              {shell.methods.map((m, j) => (
                <div key={j} className="font-mono text-[9px] text-uxg-ink">
                  <span className="text-uxg-red">→ </span>{m}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/** SLIDE 9 — OOP Types */
const SlideOOPTypes: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Code className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 08 // TypeScript Contracts</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOP Blueprint — Core Types &amp; Interfaces</h2>
        <p className="text-uxg-muted text-sm mt-2">Strict Service Interfaces acting as data-abstracted contracts for the Tier 2 Professional Structural Shell.</p>
      </div>

      <div className="animate-fade-up opacity-0 stagger-2">
        <div className="bg-uxg-ink border-l-4 p-5 font-mono text-xs overflow-x-auto" style={{ borderLeftColor: T.red }}>
          <div className="text-uxg-muted text-[9px] uppercase tracking-widest mb-3">// Global Configuration Enums</div>
          <pre className="text-uxg-cream leading-relaxed">{`enum Language { ENGLISH, ARABIC }
enum NavigationMode { BASE, ADVANCED }
enum UserRole { PUBLIC, VERIFIED_INVESTOR, MOBILE_ADMIN }

// Data-agnostic domain model structures
structure PropertyAsset {
    string  titleDeedReference
    string  propertyName
    double  assetValueAED
    double  squareMeters
    double  tokenPrice
}

structure WalletData {
    double          totalBalance
    list<Transaction> ledgerHistory
}

structure Transaction {
    string  transactionId
    double  amount
    string  status
    string  timestamp
}`}</pre>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 10 — Service Layer Strategy */
const SlideServiceLayer: React.FC<SlideProps> = () => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Terminal className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 09 // Abstract Layer Interfaces</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOP Blueprint — Service Layer Strategy</h2>
        <p className="text-uxg-muted text-sm mt-2">Phase 1: structural mock states. Phase 2: API connectors implement these exact signatures — zero UI redesign.</p>
      </div>

      <div className="animate-fade-up opacity-0 stagger-2">
        <div className="bg-uxg-ink border-l-4 p-5 font-mono text-xs overflow-auto max-h-72" style={{ borderLeftColor: T.muted }}>
          <pre className="text-uxg-cream leading-relaxed">{`interface IMarketplaceService {
    function fetchMarketplaceListings(): List<PropertyAsset>
    function filterProperties(criteria: Dictionary): List<PropertyAsset>
    function fetchPropertyDetail(id: string): PropertyAsset
}

interface IInvestorService {
    function fetchWalletBalances(): WalletData
    function fetchOwnedPortfolio(): List<PropertyAsset>
    function requestWithdrawal(
        amount: double, 
        bankDetails: Dictionary
    ): boolean
}

interface IAdminService {
    function submitPropertyIngestion(newAsset: PropertyAsset): boolean
    function fetchTransactionVelocity(): List<Transaction>
    function triggerManualActionRetry(transactionId: string): boolean
}`}</pre>
        </div>
      </div>
    </div>
  </div>
);

/** SLIDE 11 — Behavioral State Controller */
const SlideBehavioralController: React.FC<SlideProps> = ({ navMode, activeRole, onNavModeToggle, onRoleCycle }) => (
  <div className="flex flex-col h-full bg-uxg-cream">
    <div className="h-1 bg-uxg-red flex-shrink-0" />
    <div className="flex-1 overflow-auto p-8 lg:p-12 space-y-6">
      <div className="animate-fade-up opacity-0 stagger-1">
        <div className="flex items-center gap-2 text-uxg-red mb-2">
          <Cpu className="w-5 h-5" />
          <span className="font-mono text-[10px] uppercase tracking-wider font-bold">Slide 10 // Business Behavioral Logic</span>
        </div>
        <h2 className="font-black text-4xl uppercase border-b-2 border-uxg-ink pb-3">OOP Blueprint — Behavioral State Controller</h2>
      </div>

      <div className="grid grid-cols-2 gap-6 animate-fade-up opacity-0 stagger-2">
        <div className="bg-uxg-ink border-l-4 p-4 font-mono text-[10px] overflow-auto max-h-56" style={{ borderLeftColor: T.red }}>
          <pre className="text-uxg-cream leading-relaxed">{`class AppStateController {
    private Language currentLanguage
    private NavigationMode currentNavMode
    
    public function handleLanguageToggle() {
        if (this.currentLanguage == ENGLISH) {
            this.currentLanguage = ARABIC
        } else {
            this.currentLanguage = ENGLISH
        }
        this.applyGlobalLocalizationTokens()
    }
    
    private function applyGlobalLocalizationTokens() {
        if (this.currentLanguage == ARABIC) {
            // Layout → RTL, Font → TAJAWAL
        } else {
            // Layout → LTR, Font → MADE TOMMY
        }
    }
}`}</pre>
        </div>

        <div className="space-y-4">
          <div className="border border-uxg-border bg-white p-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-uxg-muted font-bold mb-3">Live System State Emulator</p>
            <div className="space-y-2">
              <button
                id="nav-mode-toggle-btn"
                onClick={onNavModeToggle}
                className="w-full py-2.5 text-white font-mono text-[10px] font-bold uppercase transition-colors duration-150 hover:opacity-90"
                style={{ backgroundColor: T.ink }}
              >
                Toggle NavMode: <span style={{ color: T.red }}>{navMode}</span>
              </button>
              <button
                id="role-cycle-btn"
                onClick={onRoleCycle}
                className="w-full py-2.5 text-white font-mono text-[10px] font-bold uppercase transition-colors duration-150 hover:opacity-90"
                style={{ backgroundColor: T.muted }}
              >
                Cycle Role: <span className="text-white font-black">{activeRole}</span>
              </button>
            </div>
          </div>

          <div className="border border-uxg-border overflow-hidden">
            <table className="w-full text-[10px]">
              <thead>
                <tr className="font-mono uppercase" style={{ backgroundColor: T.ink, color: '#faf8f5' }}>
                  <th className="p-2 text-left">Layer</th>
                  <th className="p-2 text-left">Stack</th>
                  <th className="p-2 text-left">Strategy</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { layer: 'Frontend', stack: 'React Native', strategy: 'Strict error boundaries, zero bundle overhead' },
                  { layer: 'Backend', stack: 'Python FastAPI', strategy: 'Eager loading, N+1 prevention' },
                  { layer: 'Compliance', stack: 'VARA / UAE Pass', strategy: 'KYC gating at route layer' },
                ].map((row, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-uxg-warm'}>
                    <td className="p-2 font-bold font-mono text-uxg-ink">{row.layer}</td>
                    <td className="p-2 font-mono text-uxg-muted">{row.stack}</td>
                    <td className="p-2 text-uxg-muted">{row.strategy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="animate-fade-up opacity-0 stagger-4 border-t border-uxg-border pt-4 text-center font-mono text-[10px] text-uxg-muted">
        Architectural review or updates: <span style={{ color: T.red }} className="font-bold">uxgiantscompany@gmail.com</span>
      </div>
    </div>
  </div>
);

// ─── Slide Registry ───────────────────────────────────────────────────────────
const SLIDES = [
  { id: 'cover', label: 'Cover', Component: SlideCover },
  { id: 'partnership', label: 'Partnership', Component: SlidePartnership },
  { id: 'executive-summary', label: 'Executive Summary', Component: SlideExecutiveSummary },
  { id: 'architecture-pillars', label: 'Architecture Pillars', Component: SlideArchitecturePillars },
  { id: 'domain-entities', label: 'Domain Entities', Component: SlideDomainEntities },
  { id: 'system-constraints', label: 'System Constraints', Component: SlideSystemConstraints },
  { id: 'core-managers', label: 'Core Managers', Component: SlideCoreManagers },
  { id: 'authentication', label: 'Authentication', Component: SlideAuthentication },
  { id: 'viewport-shells', label: 'Viewport Shells', Component: SlideViewportShells },
  { id: 'oop-types', label: 'OOP Types', Component: SlideOOPTypes },
  { id: 'service-layer', label: 'Service Layer', Component: SlideServiceLayer },
  { id: 'behavioral-controller', label: 'State Controller', Component: SlideBehavioralController },
];

// ─── App ─────────────────────────────────────────────────────────────────────
export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [animDir, setAnimDir] = useState<'forward' | 'back'>('forward');
  const [isAnimating, setIsAnimating] = useState(false);

  // Simulated architecture states
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [navMode, setNavMode] = useState<NavigationMode>(NavigationMode.BASE);
  const [activeRole, setActiveRole] = useState<UserRole>(UserRole.PUBLIC);

  const totalSlides = SLIDES.length;

  const goTo = useCallback((index: number) => {
    if (isAnimating || index === currentSlide) return;
    const dir = index > currentSlide ? 'forward' : 'back';
    setAnimDir(dir);
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentSlide(index);
      setIsAnimating(false);
    }, 350);
  }, [currentSlide, isAnimating]);

  const nextSlide = useCallback(() => goTo(Math.min(currentSlide + 1, totalSlides - 1)), [currentSlide, goTo, totalSlides]);
  const prevSlide = useCallback(() => goTo(Math.max(currentSlide - 1, 0)), [currentSlide, goTo]);

  const handleLanguageToggle = useCallback(() =>
    setLanguage(prev => prev === Language.ENGLISH ? Language.ARABIC : Language.ENGLISH), []);

  const handleNavModeToggle = useCallback(() =>
    setNavMode(prev => prev === NavigationMode.BASE ? NavigationMode.ADVANCED : NavigationMode.BASE), []);

  const handleRoleCycle = useCallback(() =>
    setActiveRole(prev => {
      if (prev === UserRole.PUBLIC) return UserRole.VERIFIED_INVESTOR;
      if (prev === UserRole.VERIFIED_INVESTOR) return UserRole.MOBILE_ADMIN;
      return UserRole.PUBLIC;
    }), []);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') nextSlide();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prevSlide();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide]);

  const { Component } = SLIDES[currentSlide];
  const slideProps: SlideProps = { language, navMode, activeRole, onLanguageToggle: handleLanguageToggle, onNavModeToggle: handleNavModeToggle, onRoleCycle: handleRoleCycle };

  return (
    <div
      className="h-screen w-screen flex flex-col overflow-hidden select-none"
      style={{ backgroundColor: T.cream, direction: language === Language.ARABIC ? 'rtl' : 'ltr' }}
    >
      {/* ── Top Header Bar ── */}
      <header className="flex-shrink-0 h-12 border-b-2 border-uxg-ink bg-uxg-cream flex items-center justify-between px-6 z-20">
        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <div
            className="w-7 h-7 flex items-center justify-center font-black text-white text-[10px] tracking-tighter flex-shrink-0"
            style={{ backgroundColor: T.red }}
          >
            UXG
          </div>
          <div className="hidden sm:block">
            <span className="font-black uppercase text-[11px] tracking-wider text-uxg-ink block leading-none">UX Giants Technologies</span>
            <span className="font-mono text-[8px] text-uxg-muted">REF: UXG-2026-BIF01</span>
          </div>
        </div>

        {/* Center: Slide name */}
        <div className="font-mono text-[10px] uppercase tracking-widest text-uxg-muted hidden md:block">
          {SLIDES[currentSlide].label}
        </div>

        {/* Right: Live state indicators */}
        <div className="flex items-center gap-3 font-mono text-[9px]">
          <div className="flex items-center gap-1.5">
            <span className="text-uxg-muted uppercase">LANG:</span>
            <span className="bg-uxg-warm border border-uxg-border px-1.5 py-0.5 font-bold" style={{ color: T.red }}>{language}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="text-uxg-muted uppercase">NAV:</span>
            <span className="bg-uxg-warm border border-uxg-border px-1.5 py-0.5 font-bold text-uxg-ink">{navMode}</span>
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <span className="text-uxg-muted uppercase">ROLE:</span>
            <span className="bg-uxg-ink text-uxg-cream px-1.5 py-0.5 font-bold">{activeRole}</span>
          </div>
        </div>
      </header>

      {/* ── Slide Area ── */}
      <main className="flex-1 relative overflow-hidden">
        <div
          key={currentSlide}
          className={`absolute inset-0 ${animDir === 'forward' ? 'animate-slide-in' : 'animate-slide-in-left'}`}
          style={{ animationFillMode: 'both' }}
        >
          <Component {...slideProps} />
        </div>

        {/* Large nav arrows - left/right of slide (Hidden per request) */}
        <button
          id="prev-slide-btn"
          onClick={prevSlide}
          disabled={currentSlide === 0}
          aria-label="Previous slide"
          className="hidden absolute left-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center border-2 border-uxg-ink bg-uxg-cream/90 backdrop-blur-sm hover:bg-uxg-ink hover:text-uxg-cream transition-all duration-150 disabled:opacity-0 disabled:pointer-events-none shadow-lg"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          id="next-slide-btn"
          onClick={nextSlide}
          disabled={currentSlide === totalSlides - 1}
          aria-label="Next slide"
          className="hidden absolute right-4 top-1/2 -translate-y-1/2 z-30 w-11 h-11 flex items-center justify-center border-2 border-uxg-ink bg-uxg-cream/90 backdrop-blur-sm hover:bg-uxg-ink hover:text-uxg-cream transition-all duration-150 disabled:opacity-0 disabled:pointer-events-none shadow-lg"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </main>

      {/* ── Bottom Footer Nav ── */}
      <footer className="flex-shrink-0 h-11 border-t-2 border-uxg-ink bg-uxg-warm flex items-center justify-between px-6 z-20">
        {/* Left: Slide counter */}
        <div className="flex items-center gap-3">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            aria-label="Previous slide"
            id="prev-slide-footer-btn"
            className="w-8 h-8 flex items-center justify-center border-2 border-uxg-ink bg-transparent hover:bg-uxg-ink hover:text-uxg-cream transition-all duration-150 disabled:opacity-20 disabled:pointer-events-none"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="font-mono text-[10px] font-bold text-uxg-ink">
            <span style={{ color: T.red }}>{String(currentSlide + 1).padStart(2, '0')}</span>
            <span className="text-uxg-muted"> / {String(totalSlides).padStart(2, '0')}</span>
          </span>
          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            aria-label="Next slide"
            id="next-slide-footer-btn"
            className="w-8 h-8 flex items-center justify-center border-2 border-uxg-ink bg-transparent hover:bg-uxg-ink hover:text-uxg-cream transition-all duration-150 disabled:opacity-20 disabled:pointer-events-none"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Center: Progress dots */}
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide navigation">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.id}
              id={`slide-dot-${i}`}
              role="tab"
              aria-selected={i === currentSlide}
              aria-label={`Go to slide ${i + 1}: ${slide.label}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-6' : 'w-1.5 hover:w-3'}`}
              style={{ backgroundColor: i === currentSlide ? T.red : T.border }}
            />
          ))}
        </div>

        {/* Right: Presenter info */}
        <div className="font-mono text-[9px] text-uxg-muted hidden md:block">
          <span className="font-bold text-uxg-ink">Azaria Morake</span> · Chief Product Engineer
        </div>
      </footer>
    </div>
  );
}
