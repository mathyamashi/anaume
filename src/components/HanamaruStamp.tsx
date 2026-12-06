interface HanamaruStampProps {
  scorePercent: number;
  size?: 'sm' | 'md';
}

export function HanamaruStamp({ scorePercent, size = 'md' }: HanamaruStampProps) {
  const isPerfect = scorePercent === 100;
  const isGreat = scorePercent >= 80;

  return (
    <div className="flex flex-col items-center justify-center select-none shrink-0">
      <svg
        viewBox="0 0 140 140"
        className={size === 'sm' ? 'w-20 h-20 sm:w-24 sm:h-24' : 'w-24 h-24 sm:w-28 sm:h-28'}
        role="img"
        aria-label={isGreat ? 'はなまる' : 'よくできました'}
      >
        {isGreat ? (
          <path
            d="M70 12
               C78 12, 85 19, 88 26
               C96 22, 106 25, 110 33
               C118 35, 123 44, 120 53
               C128 59, 129 70, 123 78
               C127 86, 123 96, 114 100
               C114 109, 106 117, 97 116
               C91 124, 80 127, 71 122
               C64 128, 53 127, 47 120
               C38 122, 29 116, 28 107
               C19 104, 15 94, 19 85
               C12 79, 12 67, 19 60
               C16 51, 21 41, 30 39
               C32 30, 41 24, 50 27
               C55 17, 62 12, 70 12 Z"
            fill="#FCE7F3"
            stroke="#DB2777"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <circle
            cx="70"
            cy="70"
            r="52"
            fill="#FAF5FF"
            stroke="#9333EA"
            strokeWidth="4"
            strokeDasharray="7 5"
          />
        )}

        <circle
          cx="70"
          cy="70"
          r="38"
          fill="none"
          stroke={isGreat ? '#DB2777' : '#9333EA'}
          strokeWidth="3"
        />
        {isPerfect && (
          <circle
            cx="70"
            cy="70"
            r="31"
            fill="none"
            stroke="#DB2777"
            strokeWidth="2"
          />
        )}

        <text
          x="70"
          y="67"
          textAnchor="middle"
          fill={isGreat ? '#BE185D' : '#7E22CE'}
          fontSize={isPerfect ? '16' : '15'}
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          {isPerfect ? 'まんてん' : isGreat ? 'はなまる' : 'よく'}
        </text>
        <text
          x="70"
          y="86"
          textAnchor="middle"
          fill={isGreat ? '#BE185D' : '#7E22CE'}
          fontSize="12"
          fontWeight="800"
          fontFamily="var(--font-sans)"
        >
          {isPerfect ? '100てん!' : isGreat ? 'よくできた' : 'がんばった'}
        </text>
      </svg>
    </div>
  );
}
