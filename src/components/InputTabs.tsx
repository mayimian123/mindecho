const LABELS = ['Dream', 'Watch Data', 'Thoughts'] as const

interface Props {
  active: number
  onChange: (index: number) => void
}

export default function InputTabs({ active, onChange }: Props) {
  return (
    <div style={{ display: 'flex', gap: 10, alignItems: 'center', justifyContent: 'center' }}>
      {LABELS.map((label, i) => (
        <button
          key={label}
          aria-label={label}
          aria-pressed={active === i}
          onClick={() => onChange(i)}
          style={{
            padding: 0,
            border: 'none',
            cursor: 'pointer',
            width: active === i ? 24 : 8,
            height: 8,
            borderRadius: 4,
            background: active === i
              ? 'rgba(200,150,50,0.65)'
              : 'rgba(200,150,50,0.20)',
            transition: 'width 0.25s ease, background 0.25s ease',
          }}
        />
      ))}
    </div>
  )
}
