import { ImageResponse } from 'next/og';

/** The logo's drop on a dark tile, drawn at any size. */
export function siteIcon(
  size: number,
  { drop, radius }: { drop: number; radius: number },
) {
  const height = size * drop;
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0a0a0a',
        borderRadius: size * radius,
      }}
    >
      <svg viewBox="5 1 22 30" width={(height * 22) / 30} height={height}>
        <path
          fill="#fff"
          d="M16 1S5 12.5 5 20a11 11 0 0 0 22 0C27 12.5 16 1 16 1z"
        />
        <path
          d="M12 14.5l5 4.5-5 4.5"
          fill="none"
          stroke="#0a0a0a"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>,
    { width: size, height: size },
  );
}
