import { ImageResponse } from 'next/og'

export const alt = 'Nguyễn Thành Phát — Applied AI Engineer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: 'stretch',
          background: '#f5ede0',
          color: '#7a4a1e',
          display: 'flex',
          flexDirection: 'column',
          fontFamily: 'monospace',
          height: '100%',
          justifyContent: 'space-between',
          padding: '58px 66px',
          width: '100%',
        }}
      >
        <div
          style={{
            alignItems: 'center',
            borderBottom: '3px solid #b8895a',
            display: 'flex',
            fontSize: 24,
            justifyContent: 'space-between',
            letterSpacing: 3,
            paddingBottom: 22,
            textTransform: 'uppercase',
          }}
        >
          <span>Phat Nguyen / Portfolio</span>
          <span style={{ color: '#c47a1a' }}>Vietnam</span>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            maxWidth: 1030,
          }}
        >
          <div
            style={{
              color: '#4a2800',
              display: 'flex',
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            PHAT NGUYEN
          </div>
          <div
            style={{
              color: '#c47a1a',
              display: 'flex',
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            Applied AI Engineer
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 27,
              lineHeight: 1.45,
            }}
          >
            Computer Vision · OCR · LLM Automation · MLOps · Full-stack AI Products
          </div>
        </div>

        <div
          style={{
            border: '2px solid #b8895a',
            display: 'flex',
            fontSize: 21,
            justifyContent: 'space-between',
            letterSpacing: 1,
            padding: '15px 18px',
          }}
        >
          <span>I turn AI models and workflows into practical products.</span>
          <span style={{ color: '#c47a1a' }}>github.com/PhatNT2k5</span>
        </div>
      </div>
    ),
    size,
  )
}
