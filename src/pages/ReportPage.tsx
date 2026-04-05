import { useParams } from 'react-router-dom'
import { getDream } from '../lib/storage'
import { useMouse } from '../hooks/useMouse'
import ScrollFrames from '../components/ScrollFrames'
import PretextCanvas from '../components/PretextCanvas'
import EyeCursor from '../components/EyeCursor'

function FrameI({ text }: { text: string }) {
  const { x, y } = useMouse()
  return (
    <div style={{ position: 'relative', height: '100%', background: '#09080a' }}>
      <PretextCanvas text={text} mouseX={x} mouseY={y} />
      <EyeCursor />
    </div>
  )
}

export default function ReportPage() {
  const { id } = useParams<{ id: string }>()
  const dream = id ? getDream(id) : null

  if (!dream) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
      }}>
        <div className="label" style={{ letterSpacing: '0.25em' }}>MindEcho</div>
        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic', fontSize: 15 }}>
          这段梦境生活在另一台设备里。
        </p>
      </div>
    )
  }

  return (
    <ScrollFrames>
      {/* Frame I — 续写梦境 */}
      <FrameI text={dream.continuation} />

      {/* Frame II placeholder — replaced in Task 14 */}
      <div style={{ background: '#0a0806', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Frame II — 梦的解析 (coming)</p>
      </div>

      {/* Frame III placeholder — replaced in Task 15 */}
      <div style={{ background: '#080806', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>Frame III — 梦的视频 (coming)</p>
      </div>
    </ScrollFrames>
  )
}
