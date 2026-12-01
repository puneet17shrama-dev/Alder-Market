import { useState } from 'react';
import { Leaf } from 'lucide-react';
import type { IllustrationVariant, ProductVisualAsset } from '../data/products';

interface ProductVisualProps {
  visual: ProductVisualAsset;
  className?: string;
}

function StudioIllustration({
  variant,
  label,
  sublabel,
}: {
  variant: IllustrationVariant;
  label: string;
  sublabel: string;
}) {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#F2F1ED] p-6 select-none">
      {/* Subtle stone plinth shadow */}
      <div className="absolute inset-x-10 bottom-7 h-3 rounded-full bg-zinc-900/[0.05] blur-[3px]" />

      {variant === 'wildflower-honey' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <rect x="64" y="18" width="52" height="12" rx="2" fill="#D4B483" stroke="#785A28" strokeWidth="1.5" />
          <path d="M56 34 C56 30, 124 30, 124 34 L128 108 C128 116, 122 120, 114 120 L66 120 C58 120, 52 116, 52 108 Z" fill="#E39D2E" stroke="#785A28" strokeWidth="1.5" />
          <path d="M58 38 C58 35, 72 35, 72 38 L72 110 C72 113, 58 113, 58 110 Z" fill="#F6C453" opacity="0.5" />
          <rect x="63" y="54" width="54" height="40" rx="2" fill="#FAFAF8" stroke="#D6D3CD" strokeWidth="1" />
          <text x="90" y="72" textAnchor="middle" fill="#18181B" fontSize="8" fontWeight="600" fontFamily="serif">SIERRA</text>
          <text x="90" y="83" textAnchor="middle" fill="#52525B" fontSize="6" letterSpacing="1">RAW HONEY</text>
        </svg>
      )}

      {variant === 'sea-salt-crock' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <ellipse cx="90" cy="40" rx="34" ry="8" fill="#C9A87C" stroke="#6B5335" strokeWidth="1.5" />
          <rect x="83" y="28" width="14" height="8" rx="3" fill="#B59163" stroke="#6B5335" strokeWidth="1.5" />
          <path d="M54 44 L126 44 L122 112 C122 118, 116 121, 90 121 C64 121, 58 118, 58 112 Z" fill="#E7E5DF" stroke="#71717A" strokeWidth="1.5" />
          <rect x="66" y="64" width="48" height="32" rx="1" fill="#FFFFFF" stroke="#D4D4D8" strokeWidth="1" />
          <text x="90" y="78" textAnchor="middle" fill="#18181B" fontSize="7.5" fontWeight="600" fontFamily="serif">PACIFIC</text>
          <text x="90" y="88" textAnchor="middle" fill="#52525B" fontSize="5.5" letterSpacing="1">FLAKY SALT</text>
        </svg>
      )}

      {variant === 'heritage-eggs' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <rect x="34" y="54" width="112" height="58" rx="6" fill="#DDD7CB" stroke="#71717A" strokeWidth="1.5" />
          <ellipse cx="62" cy="54" rx="14" ry="18" fill="#D4A373" stroke="#7F5539" strokeWidth="1.3" />
          <ellipse cx="90" cy="52" rx="14" ry="18" fill="#B5C4B1" stroke="#4F634C" strokeWidth="1.3" />
          <ellipse cx="118" cy="54" rx="14" ry="18" fill="#F2E9DF" stroke="#8C7A6B" strokeWidth="1.3" />
          <rect x="52" y="70" width="76" height="28" rx="2" fill="#FAFAF8" stroke="#C4BEB3" strokeWidth="1" />
          <text x="90" y="82" textAnchor="middle" fill="#18181B" fontSize="7" fontWeight="600" fontFamily="serif">PETALUMA</text>
          <text x="90" y="92" textAnchor="middle" fill="#52525B" fontSize="5.5" letterSpacing="0.8">PASTURE EGGS</text>
        </svg>
      )}

      {variant === 'rolled-oats' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <path d="M56 26 L124 26 L130 116 L50 116 Z" fill="#D9C3A3" stroke="#7A6243" strokeWidth="1.5" />
          <path d="M56 26 L62 18 L118 18 L124 26 Z" fill="#C7AE8B" stroke="#7A6243" strokeWidth="1.5" />
          <rect x="64" y="46" width="52" height="48" rx="2" fill="#FAFAF8" stroke="#B59F7E" strokeWidth="1" />
          <text x="90" y="64" textAnchor="middle" fill="#14532D" fontSize="7.5" fontWeight="600" fontFamily="serif">ALDER MILL</text>
          <text x="90" y="75" textAnchor="middle" fill="#27272A" fontSize="6" letterSpacing="0.8">ROLLED OATS</text>
          <line x1="74" y1="82" x2="106" y2="82" stroke="#D4D4D8" strokeWidth="1" />
          <text x="90" y="90" textAnchor="middle" fill="#71717A" fontSize="5">WHOLE GRAIN</text>
        </svg>
      )}

      {variant === 'espresso-tin' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <rect x="58" y="28" width="64" height="88" rx="5" fill="#27272A" stroke="#18181B" strokeWidth="1.5" />
          <rect x="56" y="24" width="68" height="10" rx="3" fill="#3F3F46" stroke="#18181B" strokeWidth="1.5" />
          <rect x="66" y="48" width="48" height="48" rx="2" fill="#F5F5F0" />
          <text x="90" y="66" textAnchor="middle" fill="#18181B" fontSize="8" fontWeight="600" fontFamily="serif">HUILA</text>
          <text x="90" y="77" textAnchor="middle" fill="#52525B" fontSize="5.5" letterSpacing="1">WHOLE BEAN</text>
          <text x="90" y="88" textAnchor="middle" fill="#14532D" fontSize="5">SINGLE ESTATE</text>
        </svg>
      )}

      {variant === 'uji-matcha' && (
        <svg viewBox="0 0 180 140" className="h-32 w-40 drop-shadow-sm" aria-hidden="true">
          <rect x="62" y="38" width="56" height="76" rx="4" fill="#14532D" stroke="#052E16" strokeWidth="1.5" />
          <rect x="60" y="34" width="60" height="10" rx="2" fill="#166534" stroke="#052E16" strokeWidth="1.5" />
          <rect x="70" y="54" width="40" height="44" rx="1" fill="#FAFAF8" />
          <text x="90" y="71" textAnchor="middle" fill="#14532D" fontSize="8" fontWeight="600" fontFamily="serif">UJI</text>
          <text x="90" y="82" textAnchor="middle" fill="#3F3F46" fontSize="5.5" letterSpacing="1">MATCHA</text>
          <text x="90" y="92" textAnchor="middle" fill="#71717A" fontSize="4.8">FIRST HARVEST</text>
        </svg>
      )}

      <div className="mt-1 text-center">
        <p className="text-xs font-medium text-zinc-700">{label}</p>
        <p className="text-[11px] text-zinc-500">{sublabel}</p>
      </div>
    </div>
  );
}

export function ProductVisual({ visual, className = '' }: ProductVisualProps) {
  const [failed, setFailed] = useState(false);

  if (visual.type === 'illustration' || failed) {
    if (visual.type === 'illustration') {
      return (
        <div className={`overflow-hidden bg-[#F2F1ED] ${className}`}>
          <StudioIllustration
            variant={visual.variant}
            label={visual.label}
            sublabel={visual.sublabel}
          />
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-stone-100 p-6 text-center ${className}`}
      >
        <Leaf className="h-6 w-6 text-emerald-800/70" aria-hidden="true" />
        <span className="text-xs font-medium text-zinc-600">{visual.alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-stone-100 ${className}`}>
      <img
        src={visual.src}
        alt={visual.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
      />
    </div>
  );
}
