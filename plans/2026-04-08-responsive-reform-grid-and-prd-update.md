# Plan: Responsive Reform Grid & PRD Update

**Created:** 2026-04-08
**Status:** Implemented
**Request:** Make ReformGrid container-aware and responsive, then update the Notion PRD to reflect all session changes

---

## Overview

### What This Plan Accomplishes

Converts the ReformGrid from a fixed-size component (takes explicit `width`/`height` pixel props) into a container-aware component that measures its parent and fills it responsively. Then updates the Notion PRD to reflect the real state of the implementation: Motion library (not Canvas API), directional slide transitions (not opacity fades), custom ControlCard (not Tweeq), preloaded SVG assets with explicit ID arrays, and the new responsive sizing model.

### Why This Matters

Reform needs to drop into a responsive column layout for the full site build. The current prototype requires hardcoded pixel dimensions — that won't work inside a `<div>` that flexes with viewport width. The PRD is also significantly out of date: it still references Canvas API, Base UI animations, Tweeq controls, and a simple hover-swap. Updating it keeps future sessions aligned with reality.

---

## Current State

### Relevant Existing Structure

| File | Current Role |
|------|-------------|
| `prototype/src/components/ReformGrid.jsx` | Grid component — takes `width`, `height` as pixel props, calculates `tileSize` and `rows` from those |
| `prototype/src/App.jsx` | Root — holds `containerWidth`/`containerHeight` state (default 1396×582), passes to ReformGrid |
| `prototype/src/components/ControlCard.jsx` | Dev controls — includes container size NumberInputs that set pixel dimensions |
| Notion PRD (page `33c58e2f-03d4-80c8-9576-dfeb24d315c6`) | References Canvas API, Base UI animations, Tweeq, opacity-fade hover swap |

### Gaps or Problems Being Addressed

1. **ReformGrid can't live in a responsive layout** — it needs explicit pixel dimensions from a parent, can't adapt to its container
2. **No resize observation** — if the viewport or parent changes size, the grid doesn't reflow
3. **PRD is stale** — the tech stack, animation system, interaction model, and controls sections no longer match the implementation
4. **Container size controls in ControlCard** become redundant once the grid self-sizes (but useful as dev overrides)

---

## Proposed Changes

### Summary of Changes

- Add a `useContainerSize` hook using `ResizeObserver` to measure the grid's parent
- ReformGrid switches from `width`/`height` props to self-measuring, with an optional `columns` prop
- App.jsx wraps ReformGrid in a container div styled with CSS (width/height via flex/grid)
- ControlCard gets an override toggle: "Auto size" (container-driven) vs "Manual" (pixel inputs)
- Notion PRD updated across multiple sections to reflect current implementation

### Files to Modify

| File Path | Changes |
|-----------|---------|
| `prototype/src/components/ReformGrid.jsx` | Replace `width`/`height` props with internal `ResizeObserver`. Add `useContainerSize` hook. Grid renders `width: 100%; height: 100%` and reads measured dimensions. Keep `columns` as a prop. |
| `prototype/src/App.jsx` | Remove `containerWidth`/`containerHeight` state. Wrap ReformGrid in a container div with responsive CSS (e.g., `width: 100%; height: 100vh` or flexbox). Add `sizeMode` state (`'auto'` \| `'manual'`). |
| `prototype/src/components/ControlCard.jsx` | Add auto/manual toggle for container size. In auto mode, hide the width/height inputs and show observed dimensions as read-only. In manual mode, show inputs that override the container. |
| `prototype/src/index.css` | Ensure `html, body, #root` are `height: 100%` so the grid's container can fill the viewport |
| Notion PRD page | Update: tech stack, animation system, interaction model, controls, resolved decisions, acceptance criteria, risks |

### Files to Delete

None.

---

## Design Decisions

### Key Decisions Made

1. **ResizeObserver inside ReformGrid, not in the parent**: The grid should be a drop-in component. Wherever you place it, it measures its own container. The parent just needs to give it a sized box (via CSS). This matches the PRD goal: "Reform must be built as a self-contained, reusable component that can be dropped into any container."

2. **Keep `columns` as a prop, derive tile size from container width**: `tileSize = Math.floor(measuredWidth / columns)` and `rows = Math.floor(measuredHeight / tileSize)`. This preserves the current tile-density behavior. The alternative (fixed tile size, derive columns) changes the visual density unpredictably at different widths.

3. **Debounce resize observations**: Grid rebuild (new tiles, new entrance) should not fire on every pixel of a resize drag. A 150ms debounce on the ResizeObserver callback prevents thrashing while keeping the grid responsive.

4. **Auto/manual toggle in ControlCard**: For production, auto-size is the only mode. For dev/prototyping, manual override is useful. The toggle keeps both workflows available without removing functionality.

5. **Grid container uses `width: 100%; height: 100%`**: The grid fills whatever box it's given. The parent controls sizing — whether that's `100vh`, a fixed height, `aspect-ratio`, or flex-grow. This is the most composable approach for a column layout.

### Alternatives Considered

- **Container queries for column count**: Would auto-adjust columns at breakpoints. Rejected for now — adds complexity, and columns as a prop gives Tim direct control during prototyping. Can be added later as a responsive columns map.
- **Target tile size instead of column count**: Derive columns from `Math.floor(width / targetTileSize)`. More "responsive" but changes tile count unpredictably. Rejected because column count is the more intuitive creative control.
- **Remove container size controls entirely**: Rejected — manual override is valuable during prototyping.

### Open Questions

1. **Default container height for the prototype**: Currently 582px. In auto mode, what should the prototype container's height be? Options: `100vh` (full viewport), `50vh` (half), fixed `600px`, or aspect-ratio-based. **Recommendation: `100vh` for the prototype, since it's a standalone demo. The real site will set its own height.**

2. **Should columns be responsive?**: e.g., 11 on desktop, 6 on tablet, 4 on mobile. Not implementing now but should we add the prop interface for it? **Recommendation: Keep as a single number prop for now. A future enhancement can accept a breakpoint map.**

---

## Step-by-Step Tasks

### Step 1: Add `useContainerSize` hook to ReformGrid

Create a custom hook that attaches a `ResizeObserver` to a ref and returns `{ width, height }`. Debounce at 150ms to avoid thrashing during resize drags.

**Actions:**

- Add `useContainerSize` function inside `ReformGrid.jsx` (not a separate file — it's only used here)
- Hook takes a ref, returns `{ width: number, height: number }` (initially `{ width: 0, height: 0 }`)
- Uses `ResizeObserver` on the ref's element
- Debounces updates with a 150ms timeout
- Cleans up observer on unmount

**Implementation:**

```jsx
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
```

**Files affected:**

- `prototype/src/components/ReformGrid.jsx`

---

### Step 2: Refactor ReformGrid to self-size

Replace `width`/`height` props with the container measurement. The component renders a full-size wrapper that the ResizeObserver measures, then calculates tile layout from the observed dimensions.

**Actions:**

- Change the component signature: remove `width` and `height` props
- Add a wrapper ref for the outer container (reuse existing `containerRef`)
- Call `useContainerSize(containerRef)` to get measured dimensions
- Use measured `width`/`height` for `tileSize`, `rows`, `actualWidth`, `actualHeight` calculations (same math as today)
- Don't render tiles until measured dimensions are > 0
- The outer `motion.div` changes to `width: '100%', height: '100%'` instead of `actualWidth`/`actualHeight`
- The inner grid (CSS grid) still uses pixel-based `gridTemplateColumns`/`gridTemplateRows` for precise tile placement, but is centered within the full-size container

**Key change to the render:**

```jsx
// Outer wrapper — fills parent, observed by ResizeObserver
<div ref={containerRef} style={{ width: '100%', height: '100%', overflow: 'hidden' }}>
  {measured.width > 0 && measured.height > 0 && (
    // Inner motion.div — exact pixel grid, centered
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
        margin: '0 auto',
      }}
    >
      {/* tiles */}
    </motion.div>
  )}
</div>
```

**Files affected:**

- `prototype/src/components/ReformGrid.jsx`

---

### Step 3: Update App.jsx — responsive container

Replace the fixed pixel state with a sized container div. Add `sizeMode` state for the auto/manual toggle.

**Actions:**

- Remove `containerWidth`/`containerHeight` state
- Add `sizeMode` state: `'auto'` (default) or `'manual'`
- Add `manualWidth`/`manualHeight` state (only used in manual mode, default 1396/582)
- Wrap ReformGrid in a container div:
  - Auto mode: `style={{ width: '100%', height: '100vh' }}`
  - Manual mode: `style={{ width: manualWidth, height: manualHeight }}`
- Pass `sizeMode`, `manualWidth`, `manualHeight` and setters to ControlCard

**Files affected:**

- `prototype/src/App.jsx`

---

### Step 4: Update ControlCard — auto/manual toggle

Replace the static container size inputs with a mode toggle.

**Actions:**

- Add auto/manual toggle buttons at the top of the container size section
- In auto mode: show "Container is self-sizing" label with observed dimensions as read-only text
- In manual mode: show the existing NumberInput fields for width/height
- Wire up `sizeMode` / `onSizeModeChange` props

**Files affected:**

- `prototype/src/components/ControlCard.jsx`

---

### Step 5: Update index.css for full-height layout

Ensure the DOM chain from html to the grid container is full-height.

**Actions:**

- Add `html, body, #root { height: 100%; margin: 0; }` if not already present
- Verify `#root` or App container doesn't constrain height

**Files affected:**

- `prototype/src/index.css`

---

### Step 6: Test responsive behavior

Validate the grid works at different container sizes.

**Actions:**

- Verify grid fills a full-viewport container
- Resize the browser window — grid should reflow after 150ms debounce (new row/column count, re-entrance)
- Switch to manual mode in ControlCard — grid should use explicit pixel dimensions
- Switch back to auto — grid returns to container-filling behavior
- Test at narrow widths (320px–480px) — verify tiles still render at sensible sizes
- Verify entrance animation replays on resize (since row/column count changes)

**Files affected:**

- None (testing only)

---

### Step 7: Update Notion PRD

Update the Reform PRD page to reflect the actual implementation state after this session.

**Actions:**

Update these sections of the Notion PRD (page `33c58e2f-03d4-80c8-9576-dfeb24d315c6`):

**Technical Stack (in Non-Functional → Technical):**
- ~~Canvas API~~ → SVG tiles rendered as data URI images in a CSS grid
- ~~Base UI animation library~~ → Motion library (`motion/react-client` + `AnimatePresence` from `motion/react`)
- ~~Tweeq~~ → Custom draggable ControlCard component
- Add: React + Vite dev environment (`prototype/` directory)
- Add: SVG preloading — all tiles for active shape set fetched before grid renders
- Add: Synchronous SVG coloring via `useMemo` (no async during transitions)

**Interaction Model (section 3 under Original System Reference):**
- ~~"Hover over tile → tile swaps out with animation"~~ →
  - Desktop: `mouseenter` triggers directional slide. Entry edge is detected; old shape slides out in the direction of mouse movement (like dragging through sand), new shape slides in from the opposite side simultaneously via `AnimatePresence`.
  - Continuous wake effect — sweeping across tiles triggers each one in sequence
  - Queue: max 1 pending swap per tile, overwrites with latest direction
- Entrance animation: distance-based stagger from configurable origin point (random, center, corners), spring physics
- ~~"Cooldown/debounce prevents rapid-fire swapping"~~ → Animation state gates new triggers (current animation + 1 queued). No time-based cooldown.

**Animation Details (new subsection or update existing):**
- Slide transition: physics-based spring (stiffness: 80, damping: 18, mass: 1.2 — "smooth & weighted")
- Entrance: physics-based spring (stiffness: 600, damping: 20) with distance-based stagger
- Both configurable via ControlCard with draft-state + Apply pattern
- Entrance replays on Apply
- Performance: `React.memo` on TileCell/TileContent, `will-change: transform`, one-shot entrance (locks after first play)

**Controls (Tweeq Prototype Controls section):**
- Replace Tweeq references with "Custom ControlCard component"
- Update table to include new controls:
  - Container size (auto/manual toggle)
  - Columns slider
  - Shape mode buttons
  - Fill color picker
  - Entrance animation: origin, stiffness, damping, stagger speed, stagger noise + "Apply & Replay"
  - Slide transition: stiffness, damping, mass + "Apply"

**Grid System (Runtime Grid Rules):**
- Add: Grid is container-aware via ResizeObserver — fills parent div, no explicit pixel dimensions required
- Add: Tiles per row derived from container width ÷ columns; rows derived from container height ÷ tile size
- Add: Debounced resize (150ms) — grid rebuilds on container size change

**Asset Inventory:**
- Update counts: Square (44 tiles), Round (42 tiles), Mixed (46 tiles) — some shapes curated/removed
- Note: TILE_SETS uses explicit ID arrays due to gaps in sequential numbering

**Resolved Decisions:**
- [x] ~~Canvas API~~ → SVG data URIs in CSS Grid
- [x] ~~Base UI animations~~ → Motion library (physics-based springs)
- [x] ~~Tweeq~~ → Custom ControlCard
- [x] Entrance animation style: distance-based stagger with configurable origin, spring physics
- [x] Hover interaction: directional slide on mouseenter, continuous wake effect
- [x] Responsive sizing: ResizeObserver, container-aware

**Risks table:**
- Update "934 tile images" → "~132 SVG tiles preloaded per shape set — payload is manageable"
- Update "Canvas accessibility" → "SVG-based rendering, no Canvas — standard DOM accessibility applies"

**FR-5 Responsive Behavior acceptance criteria:**
- Update to reflect ResizeObserver approach, debounced resize, container-filling behavior

**Files affected:**

- Notion PRD page (remote, via MCP)

---

## Connections & Dependencies

### Files That Reference This Area

| File | Dependency |
|------|-----------|
| `prototype/src/App.jsx` | Creates and sizes the ReformGrid container |
| `prototype/src/components/ControlCard.jsx` | Container size controls feed into grid sizing |
| `context/strategy.md` | References Reform as a strategic priority |
| Memory: `project_personal_site.md` | Documents current Reform architecture |

### Updates Needed for Consistency

- Memory file `project_personal_site.md` — update after implementation to reflect responsive sizing
- `CLAUDE.md` — no changes needed (doesn't reference grid internals)

### Impact on Existing Workflows

- The prototype still works as a standalone Vite app — no workflow changes
- The grid becomes more portable: can now be dropped into any sized container for the real site build
- ControlCard gains a toggle but retains all existing functionality

---

## Validation Checklist

- [ ] ReformGrid renders correctly with no `width`/`height` props passed
- [ ] Grid fills its parent container completely (width and height)
- [ ] Browser resize triggers grid reflow after debounce
- [ ] Auto/manual toggle in ControlCard works — auto reads container, manual overrides
- [ ] Entrance animation replays on resize
- [ ] Slide transitions still work correctly after resize
- [ ] Grid works at 320px width (narrow mobile)
- [ ] Grid works at 2560px width (ultrawide)
- [ ] `html, body, #root` height chain is unbroken
- [ ] Notion PRD reflects actual tech stack, animation system, and controls
- [ ] Notion PRD resolved decisions are updated
- [ ] Notion PRD risks are updated
- [ ] Build passes (`npx vite build`)

---

## Success Criteria

The implementation is complete when:

1. ReformGrid can be placed inside any sized container div and fills it automatically — no pixel props required
2. The grid reflows cleanly on container/viewport resize with no layout shift or tearing
3. The Notion PRD accurately describes the current implementation (Motion, directional slides, custom controls, responsive sizing)
4. All existing functionality (entrance animation, slide transitions, control panel, shape modes) continues to work

---

## Notes

- **Future: responsive columns map** — A natural next step is accepting `columns` as `{ sm: 4, md: 8, lg: 11 }` and deriving the active count from container width breakpoints. Not in scope here but the ResizeObserver hook makes this trivial to add later.
- **Future: aspect ratio mode** — Some layouts may want a fixed aspect ratio grid (e.g., 16:9) rather than filling height. Could add an `aspectRatio` prop that derives height from measured width.
- **Mobile ambient animation** — The PRD mentions auto-animation on mobile. Not implemented yet. The responsive grid work here is a prerequisite for that.

---

## Implementation Notes

**Implemented:** 2026-04-08

### Summary

- Added `useContainerSize` hook with debounced ResizeObserver inside ReformGrid
- Refactored ReformGrid to self-size from its parent container (removed `width`/`height` props)
- Updated App.jsx with auto/manual size mode and responsive container div
- Updated ControlCard with auto/manual toggle replacing static pixel inputs
- Updated index.css to remove padding/centering that constrained the container
- Updated Notion PRD with 15 content updates covering tech stack, animations, controls, assets, risks, and resolved decisions

### Deviations from Plan

- index.css: Plan said "add `html, body, #root { height: 100% }`" — this already existed. Instead removed `padding: 40px`, `display: flex`, `align-items: center`, `justify-content: center` from `#root` which was constraining the responsive container.

### Issues Encountered

None.
