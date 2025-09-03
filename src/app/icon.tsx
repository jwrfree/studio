
import { ImageResponse } from 'next/og'
import { TrendingUp } from 'lucide-react';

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
          background: 'hsl(217, 91%, 60%)', // primary color
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '8px',
        }}
      >
        <TrendingUp size={20} strokeWidth={2.5} />
      </div>
    ),
    {
      ...size,
    }
  )
}
