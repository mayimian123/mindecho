import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { analyzeDream, generateVideo } from '../api/dreamApi'
import { saveDream } from '../lib/storage'
import InputTabs from '../components/InputTabs'

const PLACEHOLDERS = [
  '描述你的梦境……每一个细节都值得记录',
  '粘贴 Apple Watch 睡眠数据（CSV 格式）……',
  '这个梦让你想到了什么……',
]

function generateId(): string {
  return crypto.randomUUID()
}

export default function InputPage() {
  const navigate = useNavigate()
  const [values, setValues] = useState(['', '', ''])
  const [activeTab, setActiveTab] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(val: string) {
    setValues(prev => {
      const next = [...prev]
      next[activeTab] = val
      return next
    })
  }

  async function handleSubmit() {
    if (!values[0].trim()) {
      setError('请先描述你的梦境')
      return
    }
    setError('')
    setLoading(true)

    try {
      const id = generateId()
      const [analysis, video] = await Promise.all([
        analyzeDream({ dream: values[0], watchData: values[1], thoughts: values[2] }),
        generateVideo({ prompt: values[0].slice(0, 120) }),
      ])

      saveDream({
        id,
        createdAt: new Date().toISOString(),
        dreamText: values[0],
        watchData: values[1],
        thoughts: values[2],
        continuation: analysis.continuation,
        analysis: analysis.analysis,
        shareText: analysis.shareText,
        videoUrl: video.videoUrl,
        primaryEmotion: analysis.primaryEmotion,
      })

      navigate(`/report/${id}`)
    } catch {
      setError('生成失败，请重试')
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '40px 24px',
      background: 'radial-gradient(ellipse at 50% 0%, rgba(160,100,20,0.12) 0%, transparent 55%)',
      position: 'relative',
    }}>
      {/* Archive link */}
      <Link
        to="/archive"
        className="label"
        style={{ position: 'absolute', top: 28, right: 28, textDecoration: 'none', letterSpacing: '0.18em' }}
      >
        Archive
      </Link>

      {/* Logo */}
      <div className="label" style={{ marginBottom: 28, letterSpacing: '0.32em' }}>
        MindEcho
      </div>

      {/* Prompt */}
      <h1 style={{
        fontSize: 32,
        fontWeight: 200,
        fontStyle: 'italic',
        color: 'rgba(240,215,165,0.85)',
        textShadow: '0 2px 30px rgba(180,120,30,0.25)',
        marginBottom: 8,
        textAlign: 'center',
      }}>
        Tell me your dream
      </h1>

      {/* Timestamp */}
      <div style={{ fontSize: 11, color: 'var(--text-dim)', marginBottom: 32, letterSpacing: '0.1em' }}>
        {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
        {' · '}
        {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
      </div>

      {/* Textarea */}
      <div style={{ width: '100%', maxWidth: 640 }}>
        <textarea
          value={values[activeTab]}
          onChange={e => handleChange(e.target.value)}
          placeholder={PLACEHOLDERS[activeTab]}
          disabled={loading}
          style={{
            width: '100%',
            minHeight: 180,
            padding: '18px 20px',
            background: 'rgba(200,150,50,0.03)',
            border: '1px solid rgba(200,150,50,0.15)',
            borderRadius: 12,
            color: 'rgba(240,215,165,0.85)',
            fontFamily: 'inherit',
            fontSize: 15,
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 1.7,
            resize: 'vertical',
            outline: 'none',
            transition: 'border-color 0.2s',
            opacity: loading ? 0.5 : 1,
          }}
          onFocus={e => (e.target.style.borderColor = 'rgba(200,150,50,0.35)')}
          onBlur={e => (e.target.style.borderColor = 'rgba(200,150,50,0.15)')}
        />

        {/* Error */}
        {error && (
          <div style={{ fontSize: 12, color: 'rgba(200,100,80,0.7)', marginTop: 8, paddingLeft: 4 }}>
            {error}
          </div>
        )}

        {/* Bottom row: tabs + submit */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 16 }}>
          <InputTabs active={activeTab} onChange={setActiveTab} />

          <button
            className="pill-btn"
            onClick={handleSubmit}
            disabled={loading}
            style={{ opacity: loading ? 0.6 : 1 }}
          >
            {loading ? (
              <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: 'rgba(200,150,50,0.7)', animation: 'pulse 1s ease-in-out infinite' }} />
            ) : (
              'Echo →'
            )}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(0.9); }
          50% { opacity: 1; transform: scale(1.1); }
        }
      `}</style>
    </div>
  )
}
