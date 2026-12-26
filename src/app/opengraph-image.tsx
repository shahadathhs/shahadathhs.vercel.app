import { ImageResponse } from 'next/og';
import { SITE_HOST, SITE_NAME } from '@/constant/site';

export const alt = `${SITE_NAME}, full stack engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Four stacked bars, the flat version of the home page's 3D stack. */
const layers = ['Product', 'API', 'Data', 'Server'];

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 72,
        background: '#0b0f0e',
        color: '#eef2ef',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%',
          width: 660,
        }}
      >
        <div style={{ fontSize: 30 }}>{SITE_NAME}</div>
        <div style={{ fontSize: 62, lineHeight: 1.1, letterSpacing: -2 }}>
          I build the product, the backend behind it, and the servers it runs
          on.
        </div>
        <div style={{ fontSize: 26, color: '#a3afa9' }}>{SITE_HOST}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {layers.map((label) => (
          <div
            key={label}
            style={{
              display: 'flex',
              alignItems: 'center',
              width: 320,
              height: 92,
              paddingLeft: 28,
              fontSize: 28,
              borderRadius: 14,
              background: '#1a2220',
              borderBottom: '4px solid #58c896',
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>,
    size,
  );
}
