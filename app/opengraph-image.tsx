import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const alt = 'Andy Deng | Software Engineer portfolio website';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const assets = path.join(process.cwd(), 'assets');

// Hex equivalents of the light theme tokens (see styles/themes/light.css).
const colors = {
  background: '#f0f2f5',
  card: '#ffffff',
  border: '#e0e2e6',
  foreground: '#17191c',
  muted: '#6b7076',
  accent: '#912a3d'
} as const;

export default async function Image(): Promise<ImageResponse> {
  const [serif, groteskRegular, groteskBold, photo] = await Promise.all([
    readFile(path.join(assets, 'fonts/SourceSerif4-Bold.ttf')),
    readFile(path.join(assets, 'fonts/SpaceGrotesk-Regular.ttf')),
    readFile(path.join(assets, 'fonts/SpaceGrotesk-Bold.ttf')),
    readFile(path.join(assets, 'pfp-og.jpg'))
  ]);
  const photoSrc = `data:image/jpeg;base64,${photo.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: colors.background,
          fontFamily: 'Space Grotesk'
        }}
      >
        <div
          style={{
            width: 1080,
            height: 470,
            display: 'flex',
            alignItems: 'center',
            padding: '0 64px',
            background: colors.card,
            border: `2px solid ${colors.border}`,
            borderRadius: 16
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt=""
            width={300}
            height={300}
            style={{ borderRadius: 150, objectFit: 'cover' }}
          />
          <div style={{ display: 'flex', flexDirection: 'column', marginLeft: 64 }}>
            <div
              style={{
                fontFamily: 'Source Serif 4',
                fontWeight: 700,
                fontSize: 108,
                lineHeight: 1,
                letterSpacing: -2,
                color: colors.foreground
              }}
            >
              Andy Deng
            </div>
            <div
              style={{
                marginTop: 24,
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 4,
                color: colors.muted
              }}
            >
              FULL-STACK SOFTWARE ENGINEER
            </div>
            <div style={{ marginTop: 40, width: 72, height: 4, background: colors.accent }} />
            <div style={{ marginTop: 32, fontSize: 30, color: colors.foreground }}>
              Software Engineer at CLEAR
            </div>
            <div style={{ marginTop: 8, fontSize: 30, color: colors.muted }}>Based in New York</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Source Serif 4', data: serif, weight: 700, style: 'normal' },
        { name: 'Space Grotesk', data: groteskRegular, weight: 400, style: 'normal' },
        { name: 'Space Grotesk', data: groteskBold, weight: 700, style: 'normal' }
      ]
    }
  );
}
