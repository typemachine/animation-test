import { useState } from 'react'
import ReformGrid from './components/ReformGrid'
import ControlCard from './components/ControlCard'
import usePersistedState from './hooks/usePersistedState'

const DEFAULT_ENTRANCE = {
  originMode: 'random',
  stiffness: 600,
  damping: 20,
  staggerCoeff: 0.0015,
  staggerNoise: 0.1,
}

const DEFAULT_SLIDE = {
  stiffness: 80,
  damping: 18,
  mass: 1.2,
}

export default function App() {
  const [sizeMode, setSizeMode] = usePersistedState('sizeMode', 'auto')
  const [manualWidth, setManualWidth] = usePersistedState('manualWidth', 1396)
  const [manualHeight, setManualHeight] = usePersistedState('manualHeight', 582)
  const [columns, setColumns] = usePersistedState('columns', 11)
  const [shapeMode, setShapeMode] = usePersistedState('shapeMode', 'Mixed')
  const [fillColor, setFillColor] = usePersistedState('fillColor', '#2a2a2a')
  const [entrance, setEntrance] = usePersistedState('entrance', DEFAULT_ENTRANCE)
  const [slide, setSlide] = usePersistedState('slide', DEFAULT_SLIDE)
  const [entranceKey, setEntranceKey] = useState(0)

  const handleEntranceApply = (next) => {
    setEntrance(next)
    setEntranceKey(k => k + 1)
  }

  const containerStyle = sizeMode === 'auto'
    ? { width: '100%', height: '100vh' }
    : { width: manualWidth, height: manualHeight }

  return (
    <>
      <div style={containerStyle}>
        <ReformGrid
          columns={columns}
          shapeMode={shapeMode}
          fillColor={fillColor}
          entrance={entrance}
          slide={slide}
          entranceKey={entranceKey}
        />
      </div>
      <ControlCard
        sizeMode={sizeMode}
        onSizeModeChange={setSizeMode}
        manualWidth={manualWidth}
        manualHeight={manualHeight}
        onManualWidthChange={setManualWidth}
        onManualHeightChange={setManualHeight}
        columns={columns}
        onColumnsChange={setColumns}
        shapeMode={shapeMode}
        onShapeModeChange={setShapeMode}
        fillColor={fillColor}
        onFillColorChange={setFillColor}
        entrance={entrance}
        onEntranceApply={handleEntranceApply}
        slide={slide}
        onSlideApply={setSlide}
      />
    </>
  )
}
