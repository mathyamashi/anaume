export type MoleMood = 'idle' | 'thinking' | 'happy' | 'oops' | 'celebrate';

interface MoleMascotProps {
  mood?: MoleMood;
  className?: string;
}

export function MoleMascot({
  mood = 'idle',
  className = 'w-16 h-16',
}: MoleMascotProps) {
  const isHappy = mood === 'happy' || mood === 'celebrate';
  const isOops = mood === 'oops';

  return (
    <svg
      viewBox="0 0 120 116"
      className={`${className} select-none shrink-0`}
      role="img"
      aria-label="ピンクのヘルメットをかぶったかわいいモグラのマスコット"
    >
      {/* Cute sparkles / hearts for happy & celebrate */}
      {isHappy && (
        <g>
          <path
            d="M15 26 C15 22, 20 22, 20 26 C20 22, 25 22, 25 26 C25 30, 20 34, 20 34 C20 34, 15 30, 15 26 Z"
            fill="#F472B6"
          />
          <path
            d="M97 22 C97 19, 101 19, 101 22 C101 19, 105 19, 105 22 C105 25, 101 28, 101 28 C101 28, 97 25, 97 22 Z"
            fill="#FBBF24"
          />
          <circle cx="24" cy="14" r="2.2" fill="#FBBF24" />
          <circle cx="96" cy="36" r="2.2" fill="#F472B6" />
        </g>
      )}

      {/* Mole rounded body & head in soft caramel-cocoa */}
      <path
        d="M25 90 C25 46, 36 22, 60 22 C84 22, 95 46, 95 90 Z"
        fill="#A1887F"
        stroke="#5D3A2E"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Soft cream-vanilla lower face / tummy */}
      <path
        d="M35 88 C35 61, 44 48, 60 48 C76 48, 85 61, 85 88 Z"
        fill="#FFF5EB"
      />

      {/* Cute pink mole helmet with +, -, × pattern */}
      <g>
        {/* Helmet dome */}
        <path
          d="M31 37 C31 15, 44 9, 60 9 C76 9, 89 15, 89 37 Z"
          fill="#F472B6"
          stroke="#5D3A2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Helmet gloss highlight */}
        <path
          d="M42 16 Q50 12 58 12"
          fill="none"
          stroke="#FBCFE8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Math symbol patterns: ＋, −, × */}
        <g stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round">
          {/* ＋ on left */}
          <line x1="42" y1="21" x2="42" y2="29" />
          <line x1="38" y1="25" x2="46" y2="25" />
          {/* − in center */}
          <line x1="56" y1="23" x2="64" y2="23" />
          {/* × on right */}
          <line x1="74" y1="21" x2="81" y2="28" />
          <line x1="81" y1="21" x2="74" y2="28" />
        </g>
        {/* Helmet brim */}
        <path
          d="M27 36 Q60 30 93 36 Q95 40 90 41 Q60 35 30 41 Q25 40 27 36 Z"
          fill="#EC4899"
          stroke="#5D3A2E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
      </g>

      {/* Extra rosy blush cheeks */}
      <ellipse cx="37" cy="59" rx="7" ry="4.5" fill="#FDA4AF" opacity="0.9" />
      <ellipse cx="83" cy="59" rx="7" ry="4.5" fill="#FDA4AF" opacity="0.9" />

      {/* Big sparkling kawaii eyes */}
      {isHappy ? (
        <g
          fill="none"
          stroke="#5D3A2E"
          strokeWidth="3.2"
          strokeLinecap="round"
        >
          <path d="M38 49 Q44 41 50 49" />
          <path d="M70 49 Q76 41 82 49" />
        </g>
      ) : isOops ? (
        <g
          fill="none"
          stroke="#5D3A2E"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M39 44 L47 48 L39 52" />
          <path d="M81 44 L73 48 L81 52" />
        </g>
      ) : (
        <g>
          <circle cx="44" cy="48" r="5.5" fill="#4A2535" />
          <circle cx="76" cy="48" r="5.5" fill="#4A2535" />
          <circle cx="46" cy="45.8" r="2.1" fill="#FFFFFF" />
          <circle cx="78" cy="45.8" r="2.1" fill="#FFFFFF" />
          <circle cx="42.5" cy="50" r="1" fill="#FFFFFF" />
          <circle cx="74.5" cy="50" r="1" fill="#FFFFFF" />
        </g>
      )}

      {/* Tiny delicate whiskers */}
      <g stroke="#5D3A2E" strokeWidth="2" strokeLinecap="round" opacity="0.75">
        <line x1="28" y1="56" x2="20" y2="54" />
        <line x1="28" y1="61" x2="20" y2="63" />
        <line x1="92" y1="56" x2="100" y2="54" />
        <line x1="92" y1="61" x2="100" y2="63" />
      </g>

      {/* Cute strawberry pink button nose */}
      <ellipse
        cx="60"
        cy="56"
        rx="6"
        ry="4.2"
        fill="#FB7185"
        stroke="#5D3A2E"
        strokeWidth="2.3"
      />
      <ellipse cx="58.2" cy="54.7" rx="1.8" ry="1" fill="#FFE4E6" />

      {/* Sweet mouth */}
      {isHappy ? (
        <path
          d="M52 63 Q60 73 68 63 Z"
          fill="#FB7185"
          stroke="#5D3A2E"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
      ) : isOops ? (
        <ellipse
          cx="60"
          cy="65"
          rx="3.8"
          ry="4.2"
          fill="#FDA4AF"
          stroke="#5D3A2E"
          strokeWidth="2.3"
        />
      ) : (
        <path
          d="M53 63 Q56.5 67 60 63.5 Q63.5 67 67 63"
          fill="none"
          stroke="#5D3A2E"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}

      {/* Pastel cocoa earth mound */}
      <path
        d="M12 100 C16 84, 34 80, 60 80 C86 80, 104 84, 108 100 C108 105, 102 109, 94 109 L26 109 C18 109, 12 105, 12 100 Z"
        fill="#D6B29C"
        stroke="#5D3A2E"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />

      {/* Little pastel flower & grass tufts on the mound */}
      <path
        d="M21 90 Q18 81 23 79 Q25 85 27 88"
        fill="#6EE7B7"
        stroke="#0F766E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <g transform="translate(98, 84)">
        <circle cx="0" cy="-4" r="3" fill="#F9A8D4" />
        <circle cx="4" cy="-1" r="3" fill="#F9A8D4" />
        <circle cx="-4" cy="-1" r="3" fill="#F9A8D4" />
        <circle cx="0" cy="2" r="3" fill="#F9A8D4" />
        <circle cx="0" cy="-1" r="2.2" fill="#FDE047" />
      </g>

      {/* Cute little paws gripping the mound */}
      <g>
        <ellipse
          cx="39"
          cy="81"
          rx="8.5"
          ry="5.8"
          fill="#F5E6D8"
          stroke="#5D3A2E"
          strokeWidth="2.8"
        />
        <ellipse
          cx="81"
          cy="81"
          rx="8.5"
          ry="5.8"
          fill="#F5E6D8"
          stroke="#5D3A2E"
          strokeWidth="2.8"
        />
      </g>
    </svg>
  );
}
