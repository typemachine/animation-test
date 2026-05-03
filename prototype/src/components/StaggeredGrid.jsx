import * as motion from "motion/react-client"
import { useEffect, useRef, useState } from "react"
import "./StaggeredGrid.css"

export default function StaggeredGrid({ baseDelay = 0.0015, noise = 0.1 }) {
  const gridSize = 10
  const totalCells = gridSize * gridSize
  const grid = useRef(null)
  const [originIndex, setOriginIndex] = useState(null)
  const [calculatedDelay, setCalculatedDelay] = useState([])

  useEffect(() => {
    const origin = Math.floor(Math.random() * totalCells)
    const cells = grid.current?.querySelectorAll(".staggered-cell")

    if (!cells) return

    const originCell = cells[origin]
    const originPoint = getCenter(originCell)
    const delays = []

    for (let i = 0; i < totalCells; i++) {
      const cell = cells[i]
      const cellPoint = getCenter(cell)
      const distance = Math.sqrt(
        (cellPoint.x - originPoint.x) ** 2 +
          (cellPoint.y - originPoint.y) ** 2
      )
      const delay = distance * baseDelay + Math.random() * noise
      delays.push(delay)
    }

    setCalculatedDelay(delays)
    setOriginIndex(origin)
  }, [])

  const cells = Array.from({ length: totalCells }, (_, index) => (
    <motion.div
      className={`staggered-cell ${index === originIndex ? "staggered-origin" : ""}`}
      variants={variants}
      transition={{
        type: "spring",
        stiffness: 600,
        damping: 20,
        delay: index === originIndex ? 0 : calculatedDelay[index],
      }}
      key={index}
    />
  ))

  return (
    <div className="staggered-grid-container">
      <motion.div
        ref={grid}
        className="staggered-grid"
        initial="hidden"
        animate={originIndex !== null ? "visible" : "hidden"}
      >
        {cells}
      </motion.div>
    </div>
  )
}

const variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: { opacity: 1, scale: 1 },
}

function getCenter(element) {
  const { x, y, width, height } = element.getBoundingClientRect()
  return { x: x + width / 2, y: y + height / 2 }
}
