import { useEffect, useRef, useState } from 'react'
import type { Map as MapLibreMap, Marker } from 'maplibre-gl'
import { asset } from '../../config/catalog'
import { DemoFrame } from './DemoChrome'
import { useInView, usePrefersReducedMotion } from './useInView'

const LINKS = [
  'zillow.com/... 915 Carrollton Rd, Annapolis',
  'zillow.com/... 1847 Round Bay Rd, Severna Park',
  'zillow.com/... 3308 Bay Ridge Ave, Annapolis',
  'zillow.com/... 2416 Joyce Ln, Arnold',
]

const STOPS = [
  { lng: -76.543902, lat: 39.063541, text: '1 · 12:45 PM' },
  { lng: -76.514553, lat: 39.031291, text: '2 · 1:30 PM' },
  { lng: -76.491968, lat: 38.957078, text: '3 · 2:30 PM' },
  { lng: -76.474863, lat: 38.953062, text: '4 · 3:15 PM' },
]

const ITINERARY = `Hi, here is the showing schedule for Saturday, Jan 2:

1. 12:45 PM  1847 Round Bay Road, Severna Park, MD 21146
2. 1:30 PM  2416 Joyce Lane, Arnold, MD 21012
3. 2:30 PM  3308 Bay Ridge Avenue, Annapolis, MD 21403
4. 3:15 PM  915 Carrollton Road, Annapolis, MD 21403

We'll wrap up around 3:45 PM.

Meet me at the first house. See you then!`

type Coord = [number, number]

type MapHandle = {
  setCompare: (id: string | null) => void
  drawTo: (progress: number) => void
  revealStops: (count: number) => void
  flyOverview: () => Promise<void>
  flyStop: (index: number) => Promise<void>
  destroy: () => void
}

function easeInOut(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2
}

function dist(a: Coord, b: Coord) {
  return Math.hypot(a[0] - b[0], a[1] - b[1])
}

function measure(coords: Coord[]) {
  const lengths = [0]
  for (let i = 1; i < coords.length; i += 1) {
    lengths.push(lengths[i - 1] + dist(coords[i - 1], coords[i]))
  }
  return lengths
}

function pointAlong(coords: Coord[], lengths: number[], progress: number): Coord {
  if (coords.length === 0) return [0, 0]
  if (coords.length === 1) return coords[0]
  const target = lengths[lengths.length - 1] * Math.min(1, Math.max(0, progress))
  for (let i = 1; i < coords.length; i += 1) {
    if (lengths[i] < target) continue
    const span = lengths[i] - lengths[i - 1] || 1
    const t = (target - lengths[i - 1]) / span
    return [
      coords[i - 1][0] + (coords[i][0] - coords[i - 1][0]) * t,
      coords[i - 1][1] + (coords[i][1] - coords[i - 1][1]) * t,
    ]
  }
  return coords[coords.length - 1]
}

function sliceLine(coords: Coord[], lengths: number[], progress: number): Coord[] {
  if (coords.length === 0) return []
  if (progress <= 0) return [coords[0], coords[0]]
  if (progress >= 1) return coords
  const tip = pointAlong(coords, lengths, progress)
  const target = lengths[lengths.length - 1] * progress
  const sliced: Coord[] = [coords[0]]
  for (let i = 1; i < coords.length; i += 1) {
    if (lengths[i] < target) sliced.push(coords[i])
    else {
      sliced.push(tip)
      break
    }
  }
  if (sliced.length < 2) sliced.push(tip)
  return sliced
}

export function RouteMapDemo({ compact = false }: { compact?: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.2)
  const reduced = usePrefersReducedMotion()
  const mapNode = useRef<HTMLDivElement | null>(null)
  const mapApi = useRef<MapHandle | null>(null)
  const resizeApi = useRef<ResizeObserver | null>(null)
  const [run, setRun] = useState(0)
  const [phase, setPhase] = useState(reduced ? 'done' : 'idle')
  const [links, setLinks] = useState(0)
  const [resolved, setResolved] = useState(0)
  const [label, setLabel] = useState('')
  const [showTable, setShowTable] = useState(reduced)
  const [showText, setShowText] = useState(reduced)
  const [fallback, setFallback] = useState(false)
  const [mapReady, setMapReady] = useState(false)

  useEffect(() => {
    if (!inView || !mapNode.current) return
    let cancelled = false
    let handle: MapHandle | null = null

    async function boot() {
      try {
        const maplibregl = await import('maplibre-gl')
        await import('maplibre-gl/dist/maplibre-gl.css')
        maplibregl.setWorkerUrl(asset('maplibre/maplibre-gl-worker.mjs'))
        if (cancelled || !mapNode.current) return

        const overviewBounds: [[number, number], [number, number]] = [
          [-76.547, 38.946],
          [-76.471, 39.077],
        ]
        const paddingFor = () => {
          const width = mapNode.current?.clientWidth ?? 480
          const height = mapNode.current?.clientHeight ?? 360
          // Narrow job-stage maps need room for the route, not huge chip gutters.
          if (width < 340) return { top: 46, right: 84, bottom: 82, left: 76 }
          if (width < 460) return { top: 44, right: 108, bottom: 88, left: 92 }
          if (height < 380) return { top: 48, right: 132, bottom: 84, left: 146 }
          return { top: 44, right: 128, bottom: 80, left: 108 }
        }
        const overviewPadding = paddingFor()

        const map = new maplibregl.Map({
          container: mapNode.current,
          style: 'https://tiles.openfreemap.org/styles/positron',
          bounds: overviewBounds,
          fitBoundsOptions: { padding: overviewPadding },
          attributionControl: { compact: true },
          fadeDuration: 0,
        })

        const failTimer = window.setTimeout(() => {
          if (!map.loaded()) setFallback(true)
        }, 7000)

        map.on('error', (event) => {
          const message = String(event.error?.message ?? '')
          if (message.toLowerCase().includes('worker') || message.toLowerCase().includes('style')) {
            setFallback(true)
          }
        })

        map.on('load', async () => {
          if (cancelled) {
            map.remove()
            return
          }
          window.clearTimeout(failTimer)
          restyle(map)
          const [best, alts, stops] = await Promise.all([
            fetch(asset('routes/route-best.geojson')).then((res) => res.json()),
            fetch(asset('routes/route-alternatives.geojson')).then((res) => res.json()),
            fetch(asset('routes/stops.geojson')).then((res) => res.json()),
          ])
          if (cancelled) return

          const bestLine = best.features.find(
            (feature: { properties?: { kind?: string } }) => feature.properties?.kind === 'best',
          )
          const bestCoords: Coord[] = bestLine?.geometry?.coordinates ?? []
          const lengths = measure(bestCoords)

          map.addSource('alts', { type: 'geojson', data: alts })
          map.addSource('best', { type: 'geojson', data: best })
          map.addSource('draw', {
            type: 'geojson',
            lineMetrics: true,
            data: {
              type: 'Feature',
              properties: {},
              geometry: { type: 'LineString', coordinates: bestCoords },
            },
          })
          map.addSource('stops', { type: 'geojson', data: stops })
          map.addLayer({
            id: 'alt-line',
            type: 'line',
            source: 'alts',
            filter: ['==', ['get', 'id'], ''],
            paint: { 'line-color': '#9AA3AD', 'line-width': 4, 'line-opacity': 0.85 },
          })
          map.addLayer({
            id: 'route-casing',
            type: 'line',
            source: 'draw',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': '#ffffff',
              'line-width': 18,
              'line-opacity': 0,
            },
          })
          map.addLayer({
            id: 'best-line',
            type: 'line',
            source: 'best',
            filter: ['==', ['get', 'kind'], 'segment'],
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': ['get', 'color'],
              'line-width': 12,
              'line-opacity': 0,
            },
          })
          map.addLayer({
            id: 'draw-line',
            type: 'line',
            source: 'draw',
            layout: { 'line-cap': 'round', 'line-join': 'round' },
            paint: {
              'line-color': '#1d4ed8',
              'line-width': 12,
              'line-opacity': 0,
            },
          })
          map.addLayer({
            id: 'stop-dots',
            type: 'circle',
            source: 'stops',
            filter: ['==', ['get', 'stop_number'], -1],
            paint: {
              'circle-radius': 7,
              'circle-color': '#1C1C1E',
              'circle-stroke-width': 2,
              'circle-stroke-color': '#ffffff',
            },
          })

          const chips: HTMLElement[] = STOPS.map((stop, index) => {
            const root = document.createElement('div')
            root.className = 'map-pin'
            const chip = document.createElement('div')
            chip.className = `map-chip is-waiting chip-${index}`
            chip.textContent = stop.text
            root.appendChild(chip)
            new maplibregl.Marker({
              element: root,
              anchor: index === 3 ? 'left' : 'right',
            })
              .setLngLat([stop.lng, stop.lat])
              .addTo(map)
            return chip
          })

          const markers: Marker[] = []

          const cameraTo = (center: Coord, zoom: number, duration: number) =>
            new Promise<void>((resolve) => {
              if (duration <= 0) {
                map.jumpTo({ center, zoom })
                resolve()
                return
              }
              const start = map.getCenter()
              const startZoom = map.getZoom()
              const started = performance.now()
              const tick = (now: number) => {
                if (cancelled) {
                  resolve()
                  return
                }
                const t = easeInOut(Math.min(1, (now - started) / duration))
                map.jumpTo({
                  center: [start.lng + (center[0] - start.lng) * t, start.lat + (center[1] - start.lat) * t],
                  zoom: startZoom + (zoom - startZoom) * t,
                })
                if (t < 1) requestAnimationFrame(tick)
                else resolve()
              }
              requestAnimationFrame(tick)
            })

          const overviewCamera = () => {
            const camera = map.cameraForBounds(overviewBounds, { padding: paddingFor() })
            const center = camera?.center
            const lng = center && 'lng' in center ? center.lng : Array.isArray(center) ? center[0] : -76.509
            const lat = center && 'lat' in center ? center.lat : Array.isArray(center) ? center[1] : 39.01
            return {
              center: [lng, lat] as Coord,
              zoom: camera?.zoom ?? map.getZoom(),
            }
          }

          let followZoom = map.getZoom() + 0.55

          handle = {
            setCompare(id) {
              map.setFilter('alt-line', id ? ['==', ['get', 'id'], id] : ['==', ['get', 'id'], ''])
              if (!id) return
              map.setPaintProperty('best-line', 'line-opacity', 0)
              map.setPaintProperty('draw-line', 'line-opacity', 0)
              map.setPaintProperty('route-casing', 'line-opacity', 0)
            },
            drawTo(progress) {
              map.setFilter('alt-line', ['==', ['get', 'id'], ''])
              const drawing = progress > 0 && progress < 1
              const drawn = progress > 0
              const drawSource = map.getSource('draw') as { setData: (data: unknown) => void } | undefined
              drawSource?.setData({
                type: 'Feature',
                properties: {},
                geometry: { type: 'LineString', coordinates: sliceLine(bestCoords, lengths, progress) },
              })
              map.setPaintProperty('route-casing', 'line-opacity', drawn ? 0.96 : 0)
              map.setPaintProperty('draw-line', 'line-opacity', drawn ? 1 : 0)
              map.setPaintProperty('best-line', 'line-opacity', 0)
              map.setFilter('stop-dots', [
                'all',
                ['>=', ['to-number', ['get', 'stop_number']], 1],
                ['<=', ['to-number', ['get', 'stop_number']], 4],
              ])
              chips.forEach((chip) => {
                chip.classList.toggle('is-waiting', false)
                chip.classList.add('is-in')
              })
              if (drawing) {
                map.triggerRepaint()
              }
            },
            revealStops(count) {
              map.setFilter('stop-dots', [
                'all',
                ['>=', ['to-number', ['get', 'stop_number']], 1],
                ['<=', ['to-number', ['get', 'stop_number']], count],
              ])
              chips.forEach((chip, index) => {
                const on = index < count
                chip.classList.toggle('is-waiting', !on)
                chip.classList.toggle('is-in', on)
              })
            },
            async flyOverview() {
              const overview = overviewCamera()
              followZoom = overview.zoom + 0.55
              await cameraTo(overview.center, overview.zoom, 1100)
            },
            async flyStop(index) {
              const stop = STOPS[index] ?? STOPS[0]
              const overview = overviewCamera()
              followZoom = overview.zoom + 0.7
              await cameraTo([stop.lng, stop.lat], followZoom, 900)
            },
            destroy() {
              markers.forEach((marker) => marker.remove())
              map.remove()
            },
          }

          let lastW = 0
          let lastH = 0
          const fitOverview = () => {
            const width = mapNode.current?.clientWidth ?? 0
            const height = mapNode.current?.clientHeight ?? 0
            map.resize()
            if (width === lastW && height === lastH && lastW > 0) return
            lastW = width
            lastH = height
            map.fitBounds(overviewBounds, { padding: paddingFor(), duration: 0 })
          }
          fitOverview()
          requestAnimationFrame(() => {
            if (!cancelled) fitOverview()
          })
          resizeApi.current?.disconnect()
          resizeApi.current = new ResizeObserver(() => {
            fitOverview()
          })
          if (mapNode.current) resizeApi.current.observe(mapNode.current)
          mapApi.current = handle
          setMapReady(true)
          setFallback(false)
          handle.revealStops(4)
          handle.drawTo(1)
        })
      } catch {
        if (!cancelled) setFallback(true)
      }
    }

    void boot()
    return () => {
      cancelled = true
      resizeApi.current?.disconnect()
      resizeApi.current = null
      handle?.destroy()
      mapApi.current = null
    }
  }, [inView, reduced])

  useEffect(() => {
    if (reduced) {
      setPhase('done')
      setLinks(4)
      setResolved(4)
      setShowTable(true)
      setShowText(true)
      return
    }
    if (!inView || !mapReady) return

    let cancelled = false
    let frame = 0
    const timers: number[] = []
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms))
      })

    const drawRoute = () =>
      new Promise<void>((resolve) => {
        const started = performance.now()
        const duration = 3800
        const tick = (now: number) => {
          if (cancelled) {
            resolve()
            return
          }
          const t = Math.min(1, (now - started) / duration)
          mapApi.current?.drawTo(easeInOut(t))
          if (t < 1) frame = requestAnimationFrame(tick)
          else resolve()
        }
        frame = requestAnimationFrame(tick)
      })

    async function play() {
      setPhase('problem')
      setLinks(0)
      setResolved(0)
      setLabel('')
      setShowTable(false)
      setShowText(false)
      mapApi.current?.setCompare(null)
      mapApi.current?.drawTo(1)
      mapApi.current?.revealStops(4)
      await mapApi.current?.flyOverview()
      await wait(120)
      for (let i = 1; i <= 4; i += 1) {
        if (cancelled) return
        setLinks(i)
        await wait(110)
      }
      await wait(160)
      setPhase('read')
      for (let i = 1; i <= 4; i += 1) {
        if (cancelled) return
        setResolved(i)
        await wait(90)
      }
      await wait(120)
      setPhase('compare')
      const options = [
        ['pasted', 'As you sent them: 1 hr 51 min driving'],
        ['option2', 'Option 2: 55 min driving'],
        ['best', 'Best order: 45 min driving'],
      ] as const
      for (const [id, text] of options) {
        if (cancelled) return
        mapApi.current?.setCompare(id)
        setLabel(text)
        await wait(320)
      }
      mapApi.current?.setCompare(null)
      mapApi.current?.drawTo(0)
      setPhase('draw')
      setLabel('Drawing the route')
      if (cancelled) return
      await drawRoute()
      if (cancelled) return
      mapApi.current?.drawTo(1)
      setLabel('Best order: 45 min driving')
      if (cancelled) return
      setShowTable(true)
      setPhase('table')
      await wait(1600)
      setShowText(true)
      setPhase('done')
      await wait(6400)
      if (!cancelled) setRun((value) => value + 1)
    }

    void play()
    return () => {
      cancelled = true
      cancelAnimationFrame(frame)
      timers.forEach((id) => window.clearTimeout(id))
    }
  }, [inView, reduced, run, mapReady])

  return (
    <div ref={ref}>
      <DemoFrame onReplay={() => setRun((value) => value + 1)}>
        <div className={`demo-split route-demo ${compact ? 'compact' : ''}`}>
          <div className="demo-chat">
            <div className="chat-head">
              <strong>Buyer Coordinator</strong>
            </div>
            <p className="bubble me">Showing these 4 Saturday, leaving the office at 12:30</p>
            <div className="link-stack">
              {LINKS.slice(0, links).map((link) => (
                <span className="z-chip" key={link}>
                  <b>Z</b>
                  {link}
                </span>
              ))}
            </div>
            {phase === 'problem' || phase === 'idle' ? (
              <p className="demo-caption">Four links, four towns, and a buyer waiting on the plan.</p>
            ) : null}
            {resolved > 0 ? (
              <p className="bubble bot">Got all 4. Pulling the addresses and checking drive times.</p>
            ) : null}
            {showText ? (
              <>
                <pre className="itinerary">{ITINERARY}</pre>
                <p className="bubble bot">Ready for you to send. Want these on your calendar?</p>
                <p className="demo-caption">You check it, copy it, and send it to your buyer.</p>
              </>
            ) : null}
          </div>
          <div className="map-col">
            <div className="map-stage">
              <div className="map-canvas" ref={mapNode} />
              {fallback ? (
                <div className="map-fallback">
                  <p>Map tiles did not load. The planned route is still here.</p>
                  <ol>
                    <li>12:45 PM, 1847 Round Bay Road, Severna Park</li>
                    <li>1:30 PM, 2416 Joyce Lane, Arnold</li>
                    <li>2:30 PM, 3308 Bay Ridge Avenue, Annapolis</li>
                    <li>3:15 PM, 915 Carrollton Road, Annapolis</li>
                  </ol>
                </div>
              ) : null}
              {label ? <div className="map-label">{label}</div> : null}
              <div className="map-legend">Clear · slower · slow</div>
            </div>
            {showTable ? (
              <div className="route-table">
                <div>
                  <b>1</b> 1847 Round Bay Rd <span>12:45 PM</span> <em>6 min</em>
                </div>
                <div>
                  <b>2</b> 2416 Joyce Ln <span>1:30 PM</span> <em>14 min</em>
                </div>
                <div>
                  <b>3</b> 3308 Bay Ridge Ave <span>2:30 PM</span> <em>18 min</em>
                </div>
                <div>
                  <b>4</b> 915 Carrollton Rd <span>3:15 PM</span> <em>7 min</em>
                </div>
                <p>Reordered from how you sent them. Saves about 1 hr 5 min of driving.</p>
              </div>
            ) : null}
          </div>
        </div>
      </DemoFrame>
    </div>
  )
}

function restyle(map: MapLibreMap) {
  const layers = map.getStyle().layers ?? []
  for (const layer of layers) {
    const id = layer.id.toLowerCase()
    try {
      if (layer.type === 'background') {
        map.setPaintProperty(layer.id, 'background-color', '#DDEBC9')
      }
      if (layer.type === 'fill' && id.includes('water')) {
        map.setPaintProperty(layer.id, 'fill-color', '#A9D3F2')
      }
      if (layer.type === 'fill' && (id.includes('park') || id.includes('wood') || id.includes('landcover') || id.includes('grass'))) {
        map.setPaintProperty(layer.id, 'fill-color', '#C9DDB0')
      }
      if (layer.type === 'line' && id.includes('road') && !id.includes('label')) {
        if (id.includes('casing')) map.setPaintProperty(layer.id, 'line-color', '#E4E4DC')
        else map.setPaintProperty(layer.id, 'line-color', '#FAFAF0')
      }
      if (layer.type === 'symbol' && (id.includes('poi') || id.includes('transit') || id.includes('airport'))) {
        map.setLayoutProperty(layer.id, 'visibility', 'none')
      }
      if (layer.type === 'symbol' && (id.includes('place') || id.includes('city') || id.includes('town'))) {
        map.setPaintProperty(layer.id, 'text-color', '#3A3A3C')
        map.setPaintProperty(layer.id, 'text-halo-color', '#ffffff')
      }
    } catch {
      // Some positron layers do not expose every paint property.
    }
  }
}
