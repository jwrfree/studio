
import { ImageResponse } from 'next/og'
import { Wallet } from 'lucide-react';

export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: 'hsl(278 100% 25%)', // primary color
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '8px',
        }}
      >
        <Wallet size={20} strokeWidth={2.5} />
      </div>
    ),
    {
      ...size,
    }
  )
}
