/**
 * Crisp geometric packaging wireframe SVG illustrations styled in the
 * SetuzPackaging royal blue & white palette for secondary catalog cards.
 */
interface PackagingDiagramProps {
  variant: 'eflute' | 'materials' | 'marketing' | 'rigid';
}

export function PackagingDiagram({ variant }: PackagingDiagramProps) {
  return (
    <div className="relative flex h-44 w-full items-center justify-center overflow-hidden bg-[#2A4A56] px-6 py-5">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 75% 25%, rgba(23,219,236,0.28), transparent 55%)',
        }}
      />
      {variant === 'eflute' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-28 w-auto" fill="none">
          <path d="M28 48L110 20L192 48V88L110 112L28 88V48Z" stroke="#FFFFFF" strokeWidth="1.6" fill="#003E53" />
          <path d="M28 48L110 74L192 48" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M110 74V112" stroke="#FFFFFF" strokeWidth="1.4" />
          <path d="M28 48L62 31L144 57L110 74L28 48Z" fill="#3D6B77" stroke="#7CEBF5" strokeWidth="1.2" />
          <path d="M192 48L158 31L76 57" stroke="#17DBEC" strokeWidth="1" strokeDasharray="3 3" opacity="0.75" />
          <path
            d="M44 96C50 86 58 86 64 96C70 106 78 106 84 96C90 86 98 86 104 96"
            stroke="#7CEBF5"
            strokeWidth="1.5"
            transform="translate(120, -76) scale(0.7)"
          />
          <line x1="150" y1="2" x2="198" y2="2" stroke="#17DBEC" strokeWidth="1" opacity="0.6" />
          <line x1="150" y1="16" x2="198" y2="16" stroke="#17DBEC" strokeWidth="1" opacity="0.6" />
        </svg>
      )}
      {variant === 'materials' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-28 w-auto" fill="none">
          <circle cx="72" cy="60" r="32" fill="#003E53" stroke="#FFFFFF" strokeWidth="1.6" />
          <circle cx="72" cy="60" r="14" stroke="#7CEBF5" strokeWidth="1.3" />
          <circle cx="72" cy="60" r="23" stroke="#17DBEC" strokeWidth="0.9" strokeDasharray="3 3" opacity="0.75" />
          <path d="M72 28H166C183 28 194 42 194 60C194 78 183 92 166 92H72" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M104 60H188" stroke="#17DBEC" strokeWidth="1" strokeDasharray="4 4" opacity="0.65" />
          <path d="M112 92H178V104H112V92Z" fill="#3D6B77" stroke="#7CEBF5" strokeWidth="1.2" />
        </svg>
      )}
      {variant === 'marketing' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-28 w-auto" fill="none">
          <rect x="34" y="24" width="68" height="82" rx="2" fill="#003E53" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M102 30L154 20V96L102 106V30Z" fill="#3D6B77" stroke="#7CEBF5" strokeWidth="1.3" />
          <line x1="48" y1="42" x2="88" y2="42" stroke="#FFFFFF" strokeWidth="1.5" />
          <line x1="48" y1="54" x2="80" y2="54" stroke="#17DBEC" strokeWidth="1" opacity="0.8" />
          <line x1="48" y1="64" x2="86" y2="64" stroke="#17DBEC" strokeWidth="1" opacity="0.8" />
          <rect x="48" y="76" width="38" height="16" stroke="#7CEBF5" strokeWidth="1" opacity="0.85" />
          <rect x="138" y="54" width="52" height="54" rx="2" fill="#2A4A56" stroke="#FFFFFF" strokeWidth="1.4" />
          <circle cx="164" cy="76" r="10" stroke="#7CEBF5" strokeWidth="1.2" />
        </svg>
      )}
      {variant === 'rigid' && (
        <svg viewBox="0 0 220 120" className="relative z-10 h-28 w-auto" fill="none">
          <path d="M40 50L110 22L180 50V90L110 112L40 90V50Z" fill="#003E53" stroke="#FFFFFF" strokeWidth="1.6" />
          <path d="M40 50L110 74L180 50" stroke="#7CEBF5" strokeWidth="1.5" />
          <path d="M36 42L110 14L184 42L184 54L110 80L36 54V42Z" fill="#3D6B77" stroke="#FFFFFF" strokeWidth="1.5" />
          <path d="M110 80V112" stroke="#FFFFFF" strokeWidth="1.3" />
          <path d="M84 48L110 58L136 48" stroke="#7CEBF5" strokeWidth="1.2" />
        </svg>
      )}
    </div>
  );
}
