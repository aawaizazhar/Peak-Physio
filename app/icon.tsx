import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#1F4A3B',
          color: '#FAF9F6',
          borderRadius: '6px',
          fontSize: '20px',
          fontWeight: 600,
          fontFamily: 'Georgia, serif',
          letterSpacing: '-0.02em',
        }}
      >
        P
      </div>
    ),
    {
      ...size,
    }
  );
}
