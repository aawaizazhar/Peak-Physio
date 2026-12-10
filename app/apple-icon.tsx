import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};

export const contentType = 'image/png';

export default function AppleIcon() {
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
          borderRadius: '36px',
          fontSize: '108px',
          fontWeight: 600,
          fontFamily: 'Georgia, serif',
          letterSpacing: '-0.03em',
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
