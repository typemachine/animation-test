import { useRef, useState, useCallback, useEffect } from 'react'

const SHAPE_OPTIONS = ['Square', 'Round', 'Mixed']
const ORIGIN_OPTIONS = ['random', 'center', 'top-left', 'top-right', 'bottom-left', 'bottom-right']

const SIZE_MODES = ['auto', 'manual']

export default function ControlCard({
  sizeMode, onSizeModeChange,
  manualWidth, manualHeight,
  onManualWidthChange, onManualHeightChange,
  columns, onColumnsChange,
  shapeMode, onShapeModeChange,
  fillColor, onFillColorChange,
  entrance, onEntranceApply,
  slide, onSlideApply,
}) {
  const cardRef = useRef(null)
  const [pos, setPos] = useState({ x: 20, y: 20 })
  const [minimized, setMinimized] = useState(false)
  const dragging = useRef(false)
  const dragOffset = useRef({ x: 0, y: 0 })

  const [draftEntrance, setDraftEntrance] = useState(entrance)
  const [draftSlide, setDraftSlide] = useState(slide)

  useEffect(() => { setDraftEntrance(entrance) }, [entrance])
  useEffect(() => { setDraftSlide(slide) }, [slide])

  const entranceDirty = JSON.stringify(draftEntrance) !== JSON.stringify(entrance)
  const slideDirty = JSON.stringify(draftSlide) !== JSON.stringify(slide)

  const onMouseDown = useCallback((e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON') return
    dragging.current = true
    dragOffset.current = {
      x: e.clientX - pos.x,
      y: e.clientY - pos.y,
    }
    e.preventDefault()
  }, [pos])

  useEffect(() => {
    const onMouseMove = (e) => {
      if (!dragging.current) return
      const card = cardRef.current
      const maxX = window.innerWidth - (card?.offsetWidth || 300)
      const maxY = window.innerHeight - (card?.offsetHeight || 400)
      setPos({
        x: Math.max(0, Math.min(maxX, e.clientX - dragOffset.current.x)),
        y: Math.max(0, Math.min(maxY, e.clientY - dragOffset.current.y)),
      })
    }
    const onMouseUp = () => { dragging.current = false }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      onMouseDown={onMouseDown}
      style={{
        position: 'fixed',
        left: pos.x,
        top: pos.y,
        zIndex: 1000,
        background: '#fff',
        borderRadius: 12,
        boxShadow: '0 8px 32px rgba(0,0,0,0.12), 0 2px 8px rgba(0,0,0,0.08)',
        padding: '20px',
        width: 280,
        cursor: 'grab',
        userSelect: 'none',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 13,
        color: '#333',
      }}
    >
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: minimized ? 0 : 16,
      }}>
        <div style={{ fontWeight: 600, fontSize: 14, letterSpacing: '-0.01em' }}>
          Reform Controls
        </div>
        <button
          onClick={() => setMinimized(m => !m)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: 18,
            lineHeight: 1,
            color: '#999',
            padding: '0 2px',
          }}
          title={minimized ? 'Expand' : 'Minimize'}
        >
          {minimized ? '+' : '\u2013'}
        </button>
      </div>

      {!minimized && <>
        {/* Container Size */}
        <ControlGroup label="Container sizing mode">
          <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
            {SIZE_MODES.map(mode => (
              <button
                key={mode}
                onClick={() => onSizeModeChange(mode)}
                style={{
                  flex: 1,
                  padding: '6px 0',
                  border: '1px solid',
                  borderColor: sizeMode === mode ? '#2a2a2a' : '#ddd',
                  borderRadius: 6,
                  background: sizeMode === mode ? '#2a2a2a' : '#fff',
                  color: sizeMode === mode ? '#fff' : '#666',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: sizeMode === mode ? 600 : 400,
                  transition: 'all 0.15s ease',
                  textTransform: 'capitalize',
                }}
              >
                {mode}
              </button>
            ))}
          </div>
          {sizeMode === 'auto' ? (
            <div style={{ fontSize: 11, color: '#999' }}>
              Container fills parent (100% width, 100vh height)
            </div>
          ) : (
            <div style={{ display: 'flex', gap: 8 }}>
              <NumberInput
                value={manualWidth}
                onChange={onManualWidthChange}
                min={200}
                max={2400}
                suffix="w"
              />
              <span style={{ alignSelf: 'center', color: '#999' }}>×</span>
              <NumberInput
                value={manualHeight}
                onChange={onManualHeightChange}
                min={100}
                max={1200}
                suffix="h"
              />
            </div>
          )}
        </ControlGroup>

        {/* Tile Density */}
        <ControlGroup label="Adjust column count to control tile density">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <input
              type="range"
              min={3}
              max={20}
              value={columns}
              onChange={(e) => onColumnsChange(Number(e.target.value))}
              style={{ flex: 1, cursor: 'pointer' }}
            />
            <span style={{
              fontVariantNumeric: 'tabular-nums',
              minWidth: 24,
              textAlign: 'right',
              fontWeight: 500,
            }}>
              {columns}
            </span>
          </div>
        </ControlGroup>

        {/* Shape Mode */}
        <ControlGroup label="Select which shape set to display">
          <div style={{ display: 'flex', gap: 4 }}>
            {SHAPE_OPTIONS.map(opt => (
              <button
                key={opt}
                onClick={() => onShapeModeChange(opt)}
                style={{
                  flex: 1,
                  padding: '6px 0',
                  border: '1px solid',
                  borderColor: shapeMode === opt ? '#2a2a2a' : '#ddd',
                  borderRadius: 6,
                  background: shapeMode === opt ? '#2a2a2a' : '#fff',
                  color: shapeMode === opt ? '#fff' : '#666',
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: shapeMode === opt ? 600 : 400,
                  transition: 'all 0.15s ease',
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </ControlGroup>

        {/* Fill Color */}
        <ControlGroup label="Set the fill color applied to all tile SVGs">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <input
              type="color"
              value={fillColor}
              onChange={(e) => onFillColorChange(e.target.value)}
              style={{
                width: 36,
                height: 36,
                border: '2px solid #eee',
                borderRadius: 8,
                cursor: 'pointer',
                padding: 0,
              }}
            />
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#666' }}>
              {fillColor}
            </span>
          </div>
        </ControlGroup>

        <Divider label="Entrance Animation" />

        {/* Entrance Origin */}
        <ControlGroup label="Stagger origin point">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {ORIGIN_OPTIONS.map(opt => (
              <button
                key={opt}
                onClick={() => setDraftEntrance({ ...draftEntrance, originMode: opt })}
                style={{
                  padding: '4px 8px',
                  border: '1px solid',
                  borderColor: draftEntrance.originMode === opt ? '#2a2a2a' : '#ddd',
                  borderRadius: 6,
                  background: draftEntrance.originMode === opt ? '#2a2a2a' : '#fff',
                  color: draftEntrance.originMode === opt ? '#fff' : '#666',
                  cursor: 'pointer',
                  fontSize: 11,
                  fontWeight: draftEntrance.originMode === opt ? 600 : 400,
                  transition: 'all 0.15s ease',
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </ControlGroup>

        {/* Entrance Spring */}
        <ControlGroup label="Spring stiffness / damping">
          <SliderRow
            label="Stiffness"
            value={draftEntrance.stiffness}
            min={50}
            max={1500}
            step={10}
            onChange={(v) => setDraftEntrance({ ...draftEntrance, stiffness: v })}
          />
          <SliderRow
            label="Damping"
            value={draftEntrance.damping}
            min={5}
            max={100}
            step={1}
            onChange={(v) => setDraftEntrance({ ...draftEntrance, damping: v })}
          />
        </ControlGroup>

        {/* Entrance Stagger */}
        <ControlGroup label="Stagger timing">
          <SliderRow
            label="Speed"
            value={draftEntrance.staggerCoeff}
            min={0.0005}
            max={0.005}
            step={0.0001}
            onChange={(v) => setDraftEntrance({ ...draftEntrance, staggerCoeff: v })}
          />
          <SliderRow
            label="Noise"
            value={draftEntrance.staggerNoise}
            min={0}
            max={0.5}
            step={0.01}
            onChange={(v) => setDraftEntrance({ ...draftEntrance, staggerNoise: v })}
          />
        </ControlGroup>

        <ApplyButton
          dirty={entranceDirty}
          onClick={() => onEntranceApply(draftEntrance)}
          label="Apply & Replay"
        />

        <Divider label="Slide Transition" />

        {/* Slide Spring */}
        <ControlGroup label="Spring stiffness / damping / mass">
          <SliderRow
            label="Stiffness"
            value={draftSlide.stiffness}
            min={20}
            max={500}
            step={5}
            onChange={(v) => setDraftSlide({ ...draftSlide, stiffness: v })}
          />
          <SliderRow
            label="Damping"
            value={draftSlide.damping}
            min={5}
            max={80}
            step={1}
            onChange={(v) => setDraftSlide({ ...draftSlide, damping: v })}
          />
          <SliderRow
            label="Mass"
            value={draftSlide.mass}
            min={0.1}
            max={5}
            step={0.1}
            onChange={(v) => setDraftSlide({ ...draftSlide, mass: v })}
          />
        </ControlGroup>

        <ApplyButton
          dirty={slideDirty}
          onClick={() => onSlideApply(draftSlide)}
          label="Apply"
        />
      </>}
    </div>
  )
}

function ControlGroup({ label, children, last }) {
  return (
    <div style={{ marginBottom: last ? 0 : 16 }}>
      <div style={{
        fontSize: 11,
        color: '#999',
        marginBottom: 6,
        lineHeight: 1.3,
      }}>
        {label}
      </div>
      {children}
    </div>
  )
}

function ApplyButton({ dirty, onClick, label }) {
  return (
    <button
      onClick={onClick}
      disabled={!dirty}
      style={{
        width: '100%',
        padding: '8px 0',
        border: 'none',
        borderRadius: 6,
        background: dirty ? '#2a2a2a' : '#e5e5e5',
        color: dirty ? '#fff' : '#aaa',
        cursor: dirty ? 'pointer' : 'default',
        fontSize: 12,
        fontWeight: 600,
        transition: 'all 0.15s ease',
        marginTop: 4,
        marginBottom: 4,
      }}
    >
      {label}
    </button>
  )
}

function Divider({ label }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      margin: '16px 0 12px',
    }}>
      <div style={{ flex: 1, height: 1, background: '#e5e5e5' }} />
      <span style={{ fontSize: 10, fontWeight: 600, color: '#aaa', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
        {label}
      </span>
      <div style={{ flex: 1, height: 1, background: '#e5e5e5' }} />
    </div>
  )
}

function SliderRow({ label, value, min, max, step, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
      <span style={{ fontSize: 11, color: '#888', minWidth: 52 }}>{label}</span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ flex: 1, cursor: 'pointer' }}
      />
      <span style={{
        fontFamily: 'monospace',
        fontSize: 11,
        color: '#666',
        minWidth: 40,
        textAlign: 'right',
      }}>
        {Number.isInteger(step) || step >= 1 ? value : value.toFixed(step < 0.01 ? 4 : 2)}
      </span>
    </div>
  )
}

function NumberInput({ value, onChange, min, max, suffix }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, flex: 1 }}>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          const v = Number(e.target.value)
          if (v >= min && v <= max) onChange(v)
        }}
        min={min}
        max={max}
        style={{
          width: '100%',
          padding: '6px 8px',
          border: '1px solid #ddd',
          borderRadius: 6,
          fontSize: 13,
          fontVariantNumeric: 'tabular-nums',
          outline: 'none',
          cursor: 'text',
        }}
      />
      {suffix && (
        <span style={{ fontSize: 11, color: '#bbb', fontWeight: 500 }}>{suffix}</span>
      )}
    </div>
  )
}
