import { useState } from 'react';
import type { Product } from '../types/shop';

interface ProductVisualProps {
  product: Product;
  className?: string;
  accentHex?: string;
}

function ArtMonographArtwork({ accentHex = '#4f1b3d' }: { accentHex?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#231024] p-6 select-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            'radial-gradient(circle at 25% 25%, #e7be6a 1px, transparent 1px), radial-gradient(circle at 75% 75%, #c8922a 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <svg
        viewBox="0 0 360 270"
        className="relative h-full w-full max-w-[300px] drop-shadow-2xl"
        role="img"
        aria-label="Ornate gold-foil clothbound hardcover monograph book"
      >
        {/* Cast shadow */}
        <polygon points="88,228 286,214 304,230 104,244" fill="#000000" opacity="0.45" />
        {/* Book gilt pages edge */}
        <polygon points="256,34 274,44 274,224 256,216" fill="#d9b05c" />
        <line x1="261" y1="38" x2="261" y2="218" stroke="#9e7220" strokeWidth="0.7" />
        <line x1="266" y1="40" x2="266" y2="220" stroke="#9e7220" strokeWidth="0.7" />
        {/* Spine */}
        <polygon points="82,42 104,34 104,216 82,226" fill="#1a0b1b" />
        <line x1="88" y1="68" x2="98" y2="64" stroke="#e7be6a" strokeWidth="1.2" />
        <line x1="88" y1="186" x2="98" y2="182" stroke="#e7be6a" strokeWidth="1.2" />
        {/* Cloth cover */}
        <rect x="104" y="34" width="152" height="182" rx="2" fill={accentHex} />
        <rect
          x="116"
          y="46"
          width="128"
          height="158"
          fill="none"
          stroke="#e7be6a"
          strokeWidth="1.4"
        />
        <rect
          x="122"
          y="52"
          width="116"
          height="146"
          fill="none"
          stroke="#c8922a"
          strokeWidth="0.7"
        />
        {/* Arch motif */}
        <path
          d="M 142 162 L 142 126 A 38 38 0 0 1 218 126 L 218 162 Z"
          fill="none"
          stroke="#e7be6a"
          strokeWidth="1.2"
        />
        <circle cx="180" cy="126" r="14" fill="none" stroke="#e7be6a" strokeWidth="1" />
        <circle cx="180" cy="126" r="4" fill="#e7be6a" />
        {/* Title text */}
        <text
          x="180"
          y="74"
          textAnchor="middle"
          fontSize="11"
          letterSpacing="2.4"
          fill="#f4d790"
          fontFamily="Playfair Display, Georgia, serif"
        >
          THE GRAND
        </text>
        <text
          x="180"
          y="92"
          textAnchor="middle"
          fontSize="16"
          fontStyle="italic"
          fill="#fff5dc"
          fontFamily="Playfair Display, Georgia, serif"
        >
          Tour
        </text>
        <text
          x="180"
          y="184"
          textAnchor="middle"
          fontSize="7.5"
          letterSpacing="2"
          fill="#e7be6a"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EDITIONS MERIDIAN
        </text>
        {/* Silk bookmark ribbon */}
        <path d="M 190 216 L 190 248 L 198 240 L 206 248 L 206 216 Z" fill="#b83b32" />
      </svg>
    </div>
  );
}

function TravelWeekenderArtwork({ accentHex = '#142544' }: { accentHex?: string }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center bg-[#182233] p-6 select-none overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(-45deg, #c8922a 0, #c8922a 1px, transparent 1px, transparent 18px)',
        }}
      />
      <svg
        viewBox="0 0 380 270"
        className="relative h-full w-full max-w-[330px] drop-shadow-2xl"
        role="img"
        aria-label="Waxed canvas weekender holdall travel bag with bridle leather straps"
      >
        <ellipse cx="190" cy="222" rx="138" ry="16" fill="#000000" opacity="0.42" />
        {/* Handles */}
        <path
          d="M 142 106 C 142 46, 238 46, 238 106"
          fill="none"
          stroke="#8a5229"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M 142 106 C 142 46, 238 46, 238 106"
          fill="none"
          stroke="#b97542"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Body */}
        <path
          d="M 62 128 Q 62 96 112 96 L 268 96 Q 318 96 318 128 L 328 198 Q 328 220 296 220 L 84 220 Q 52 220 52 198 Z"
          fill={accentHex}
          stroke="#e7be6a"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
        {/* Bottom leather reinforcement */}
        <path
          d="M 55 190 L 325 190 L 328 198 Q 328 220 296 220 L 84 220 Q 52 220 52 198 Z"
          fill="#6e3f1f"
        />
        {/* Zipper top line */}
        <line x1="88" y1="100" x2="292" y2="100" stroke="#e7be6a" strokeWidth="2.4" strokeDasharray="4 2" />
        {/* Leather vertical harness straps */}
        <rect x="128" y="96" width="18" height="124" fill="#8a5229" />
        <rect x="234" y="96" width="18" height="124" fill="#8a5229" />
        {/* Brass buckles */}
        <rect x="125" y="138" width="24" height="18" rx="2" fill="none" stroke="#e7be6a" strokeWidth="3" />
        <rect x="231" y="138" width="24" height="18" rx="2" fill="none" stroke="#e7be6a" strokeWidth="3" />
        <circle cx="137" cy="147" r="2.2" fill="#e7be6a" />
        <circle cx="243" cy="147" r="2.2" fill="#e7be6a" />
        {/* Side brass D-rings */}
        <circle cx="52" cy="134" r="6" fill="none" stroke="#e7be6a" strokeWidth="2.5" />
        <circle cx="328" cy="134" r="6" fill="none" stroke="#e7be6a" strokeWidth="2.5" />
        {/* Subtle luggage patch */}
        <rect x="172" y="132" width="36" height="22" rx="2" fill="#522c14" stroke="#e7be6a" strokeWidth="0.9" />
        <text
          x="190"
          y="146"
          textAnchor="middle"
          fontSize="7"
          letterSpacing="1.6"
          fill="#f4d790"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          42 L
        </text>
        <text
          x="190"
          y="252"
          textAnchor="middle"
          fontSize="9"
          letterSpacing="2"
          fill="#e7be6a"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          18 OZ WAXED CANVAS · BRIDLE LEATHER
        </text>
      </svg>
    </div>
  );
}

export function ProductVisual({ product, className = '', accentHex }: ProductVisualProps) {
  const [imageError, setImageError] = useState(false);

  if (product.customVisual === 'art-monograph') {
    return (
      <div className={`overflow-hidden bg-[#231024] ${className}`}>
        <ArtMonographArtwork accentHex={accentHex} />
      </div>
    );
  }

  if (product.customVisual === 'travel-weekender') {
    return (
      <div className={`overflow-hidden bg-[#182233] ${className}`}>
        <TravelWeekenderArtwork accentHex={accentHex} />
      </div>
    );
  }

  if (!product.imageUrl || imageError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#f0f2f2] px-6 text-center text-[#0f1111] ${className}`}
      >
        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#007185]">
          {product.category}
        </span>
        <span className="mt-1.5 text-sm font-medium">{product.name}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#f7f8f8] ${className}`}>
      <img
        src={product.imageUrl}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}
