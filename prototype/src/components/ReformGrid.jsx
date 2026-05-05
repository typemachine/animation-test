import * as motion from 'motion/react-client'
import { AnimatePresence } from 'motion/react'
import { useRef, useEffect, useCallback, useState, useMemo, memo } from 'react'

const TILE_SETS = {
  Square: {
    prefix: 'square',
    ids: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,32,36,37,38,39,40,41,42,43,44,45,46,47,48,49],
  },
  Round: {
    prefix: 'circle',
    ids: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,27,28,29,30,31,32,33,34,35,36,41,43,44,46,47,48,49],
  },
  Mixed: {
    prefix: 'mixed',
    ids: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,31,32,33,34,35,36,39,40,41,42,43,44,46,47,48,49,50],
  },
}


const DIRECTION_OFFSETS = {
  up:    { x: 0, y: -1 },
  down:  { x: 0, y:  1 },
  left:  { x: -1, y: 0 },
  right: { x:  1, y: 0 },
}

// Resolved against AnimatePresence's `custom` so the *exiting* child uses the
// latest swap direction (not the one captured at its last render).
const slideVariants = {
  enter: (m) => {
    if (!m || !m.dir) return { x: 0, y: 0, opacity: 1 }
    const off = DIRECTION_OFFSETS[m.dir]
    return { x: -off.x * (m.size + m.pad), y: -off.y * (m.size + m.pad), opacity: 1 }
  },
  rest: { x: 0, y: 0, opacity: 1 },
  out: (m) => {
    if (!m || !m.dir) return { opacity: 0, transition: { duration: 0 } }
    const off = DIRECTION_OFFSETS[m.dir]
    return {
      x: off.x * (m.size + m.pad),
      y: off.y * (m.size + m.pad),
      transition: {
        type: 'spring',
        stiffness: m.spring.stiffness,
        damping: m.spring.damping,
        mass: m.spring.mass,
      },
    }
  },
}

// Detect which edge the cursor entered from, return the slide direction
// (opposite of entry edge — shape gets "pushed" in the direction of movement)
function getSlideDirection(e, cellElement) {
  const rect = cellElement.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  const distTop = y
  const distBottom = rect.height - y
  const distLeft = x
  const distRight = rect.width - x

  const min = Math.min(distTop, distBottom, distLeft, distRight)

  if (min === distTop) return 'down'     // entered from top → push down
  if (min === distBottom) return 'up'    // entered from bottom → push up
  if (min === distLeft) return 'right'   // entered from left → push right
  return 'left'                           // entered from right → push left
}

function padNum(n) {
  return String(n).padStart(2, '0')
}

function getTilePath(shapeMode, tileId) {
  const set = TILE_SETS[shapeMode]
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')
  return `${base}/assets/tiles/${shapeMode}/${set.prefix}-${padNum(tileId)}.svg`
}

function randomTileId(shapeMode, exclude) {
  const ids = TILE_SETS[shapeMode].ids
  let id
  do {
    id = ids[Math.floor(Math.random() * ids.length)]
  } while (id === exclude)
  return id
}

function useContainerSize(ref, debounceMs = 150) {
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let timeoutId
    const observer = new ResizeObserver((entries) => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(() => {
        const { width, height } = entries[0].contentRect
        setSize({ width: Math.floor(width), height: Math.floor(height) })
      }, debounceMs)
    })

    observer.observe(el)
    return () => {
      clearTimeout(timeoutId)
      observer.disconnect()
    }
  }, [ref, debounceMs])

  return size
}

function getOriginIndex(originMode, rows, columns) {
  switch (originMode) {
    case 'center': return Math.floor(rows / 2) * columns + Math.floor(columns / 2)
    case 'top-left': return 0
    case 'top-right': return columns - 1
    case 'bottom-left': return (rows - 1) * columns
    case 'bottom-right': return rows * columns - 1
    default: return Math.floor(Math.random() * rows * columns)
  }
}

export default function ReformGrid({ columns, shapeMode, fillColor, entrance, slide, entranceKey }) {
  const containerRef = useRef(null)
  const measured = useContainerSize(containerRef)
  const gridRef = useRef([])
  const svgCacheRef = useRef({})
  const animatingRef = useRef(new Set())
  const queueRef = useRef(new Map())
  const [tiles, setTiles] = useState([])
  const [entranceComplete, setEntranceComplete] = useState(false)
  const [entranceReady, setEntranceReady] = useState(false)
  const [preloaded, setPreloaded] = useState(false)

  const tileSize = measured.width > 0 ? Math.floor(measured.width / columns) : 0
  const rows = tileSize > 0 ? Math.floor(measured.height / tileSize) : 0
  const actualWidth = columns * tileSize
  const actualHeight = rows * tileSize

  // Preload all SVGs for the current shape mode.
  // Force the root <svg>'s width/height to 100% so it scales with the tile.
  useEffect(() => {
    let cancelled = false
    setPreloaded(false)

    const set = TILE_SETS[shapeMode]
    const fetches = []
    for (const i of set.ids) {
      const cacheKey = `${shapeMode}-${i}`
      if (svgCacheRef.current[cacheKey]) continue
      const path = getTilePath(shapeMode, i)
      fetches.push(
        fetch(path).then(r => r.text()).then(text => {
          if (cancelled) return
          const normalized = text
            .replace(/(<svg\b[^>]*?)\s+width="[^"]*"/i, '$1 width="100%"')
            .replace(/(<svg\b[^>]*?)\s+height="[^"]*"/i, '$1 height="100%"')
          svgCacheRef.current[cacheKey] = normalized
        }).catch(() => {})
      )
    }

    Promise.all(fetches).then(() => {
      if (!cancelled) setPreloaded(true)
    })

    return () => { cancelled = true }
  }, [shapeMode])

  const entranceDelays = useMemo(() => {
    const total = rows * columns
    if (total === 0) return { delays: [], originIndex: -1 }

    const originIndex = getOriginIndex(entrance.originMode, rows, columns)
    const originRow = Math.floor(originIndex / columns)
    const originCol = originIndex % columns

    const delays = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        const dx = (c - originCol) * tileSize
        const dy = (r - originRow) * tileSize
        const distance = Math.sqrt(dx * dx + dy * dy)
        delays.push(distance * entrance.staggerCoeff + Math.random() * entrance.staggerNoise)
      }
    }

    return { delays, originIndex }
  }, [rows, columns, tileSize, entrance.originMode, entrance.staggerCoeff, entrance.staggerNoise, entranceKey])

  useEffect(() => {
    if (!preloaded) return

    const newTiles = []
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < columns; c++) {
        newTiles.push({
          key: `${r}-${c}`,
          row: r,
          col: c,
          tileId: randomTileId(shapeMode, -1),
          generation: 0,
          slideDirection: null,
        })
      }
    }
    gridRef.current = newTiles
    setTiles([...newTiles])
    setEntranceComplete(false)
    setEntranceReady(true)
    animatingRef.current.clear()
    queueRef.current.clear()

    const maxDelay = Math.max(...entranceDelays.delays, 0)
    const timer = setTimeout(() => setEntranceComplete(true), (maxDelay + 0.8) * 1000)
    return () => clearTimeout(timer)
  }, [rows, columns, shapeMode, entranceDelays, preloaded])

  // Returns colored SVG markup (string) for inline rendering — no image decode step.
  const colorSvg = useCallback((shapeMode, tileId, color) => {
    const cacheKey = `${shapeMode}-${tileId}`
    if (!svgCacheRef.current[cacheKey]) return null
    let svg = svgCacheRef.current[cacheKey]
    svg = svg.replace(/fill="#[0-9a-fA-F]{6}"/g, `fill="${color}"`)
    svg = svg.replace(/fill="white"/gi, `fill="${color}"`)
    svg = svg.replace(/fill="#ffffff"/gi, `fill="${color}"`)
    return svg
  }, [])

  const executeTileSwap = useCallback((index, direction) => {
    const tile = gridRef.current[index]
    tile.tileId = randomTileId(shapeMode, tile.tileId)
    tile.generation += 1
    tile.slideDirection = direction
    animatingRef.current.add(tile.key)
    setTiles([...gridRef.current])
  }, [shapeMode])

  const handleTileEnter = useCallback((index, direction) => {
    if (!entranceComplete) return
    const key = gridRef.current[index]?.key
    if (!key) return

    if (animatingRef.current.has(key)) {
      // Overwrite any existing queued swap with the latest direction
      queueRef.current.set(key, { index, direction })
      return
    }

    executeTileSwap(index, direction)
  }, [entranceComplete, executeTileSwap])

  const handleSlideComplete = useCallback((tileKey) => {
    animatingRef.current.delete(tileKey)

    if (queueRef.current.has(tileKey)) {
      const { index, direction } = queueRef.current.get(tileKey)
      queueRef.current.delete(tileKey)
      executeTileSwap(index, direction)
    }
  }, [executeTileSwap])

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {tileSize > 0 && rows > 0 && (
        <motion.div
          initial="hidden"
          animate={entranceReady ? "visible" : "hidden"}
          style={{
            width: actualWidth,
            height: actualHeight,
            display: 'grid',
            gridTemplateColumns: `repeat(${columns}, ${tileSize}px)`,
            gridTemplateRows: `repeat(${rows}, ${tileSize}px)`,
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          {tiles.map((tile, i) => (
            <TileCell
              key={tile.key}
              shapeMode={shapeMode}
              tileId={tile.tileId}
              size={tileSize}
              fillColor={fillColor}
              entranceDelay={entranceDelays.delays[i] ?? 0}
              isOrigin={i === entranceDelays.originIndex}
              colorSvg={colorSvg}
              generation={tile.generation}
              slideDirection={tile.slideDirection}
              tileKey={tile.key}
              index={i}
              onEnter={handleTileEnter}
              onSlideComplete={handleSlideComplete}
              entranceComplete={entranceComplete}
              entrance={entrance}
              slide={slide}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

const TileCell = memo(function TileCell({ shapeMode, tileId, size, fillColor, entranceDelay, isOrigin, colorSvg, generation, slideDirection, tileKey, index, onEnter, onSlideComplete, entranceComplete, entrance, slide }) {
  const cellRef = useRef(null)
  const hasEnteredRef = useRef(false)

  const handleMouseEnter = useCallback((e) => {
    if (!cellRef.current) return
    const direction = getSlideDirection(e, cellRef.current)
    onEnter(index, direction)
  }, [onEnter, index])

  // Entrance animation is one-shot — after it plays, lock to final state
  useEffect(() => {
    if (entranceComplete) hasEnteredRef.current = true
  }, [entranceComplete])

  const swapMeta = useMemo(() => ({
    dir: slideDirection,
    size,
    pad: 2,
    spring: slide,
  }), [slideDirection, size, slide])

  return (
    <motion.div
      ref={cellRef}
      initial={hasEnteredRef.current ? false : { opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={hasEnteredRef.current ? { duration: 0 } : {
        type: 'spring',
        stiffness: entrance.stiffness,
        damping: entrance.damping,
        delay: isOrigin ? 0 : entranceDelay,
      }}
      onMouseEnter={entranceComplete ? handleMouseEnter : undefined}
      style={{
        width: size,
        height: size,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <AnimatePresence initial={false} custom={swapMeta}>
        <TileContent
          key={generation}
          shapeMode={shapeMode}
          tileId={tileId}
          size={size}
          fillColor={fillColor}
          colorSvg={colorSvg}
          meta={swapMeta}
          onEnterComplete={() => onSlideComplete(tileKey)}
        />
      </AnimatePresence>
    </motion.div>
  )
})

const TileContent = memo(function TileContent({ shapeMode, tileId, size, fillColor, colorSvg, meta, onEnterComplete }) {
  const markup = useMemo(() => colorSvg(shapeMode, tileId, fillColor), [shapeMode, tileId, fillColor, colorSvg])

  const handleAnimationComplete = useCallback((definition) => {
    if (definition === 'rest') onEnterComplete?.()
  }, [onEnterComplete])

  const transition = meta?.dir
    ? { type: 'spring', stiffness: meta.spring.stiffness, damping: meta.spring.damping, mass: meta.spring.mass }
    : { duration: 0 }

  return (
    <motion.div
      variants={slideVariants}
      custom={meta}
      initial="enter"
      animate="rest"
      exit="out"
      transition={transition}
      onAnimationComplete={handleAnimationComplete}
      style={{
        width: size,
        height: size,
        position: 'absolute',
        top: 0,
        left: 0,
        willChange: 'transform',
        backfaceVisibility: 'hidden',
      }}
    >
      {markup && (
        <div
          aria-hidden="true"
          style={{
            width: size,
            height: size,
            display: 'block',
            // SVG fills the wrapper since width/height attrs are stripped at preload
            lineHeight: 0,
          }}
          dangerouslySetInnerHTML={{ __html: markup }}
        />
      )}
    </motion.div>
  )
})
