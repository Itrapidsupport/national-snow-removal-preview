import { useEffect, useRef, useState } from 'react'
import { Map as GLMap, Marker, LngLatBounds, type StyleSpecification, type MapMouseEvent } from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { LOCATIONS, nextDay, deg, cm, stamp, type Area, type Wx } from '../lib/weather'
import { loadCoverage, type Coverage, type Coords, type Match } from '../lib/coverage'
import { prefersReduced } from '../motion/env'
import dots from '../data/dots.json'

export type Layer = 'Coverage' | '24 h snow' | 'Live radar'
export type View = { area?: Area; match?: Match }
type Props = {
  view: View
  mini?: Area
  layer: Layer
  wx: Wx | null | undefined
  pick: (name: Area) => void
  fallback: () => void
  hover: (name: string) => void
  hot: string
}
const style: StyleSpecification = {
  version: 8,
  glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
  sources: { streets: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
  layers: [
    { id: 'base', type: 'background', paint: { 'background-color': '#eef3f6' } },
    { id: 'green', source: 'streets', 'source-layer': 'landcover', type: 'fill', paint: { 'fill-color': '#e5edf1' } },
    { id: 'water', source: 'streets', 'source-layer': 'water', type: 'fill', paint: { 'fill-color': '#c4dcea' } },
    {
      id: 'roads',
      source: 'streets',
      'source-layer': 'transportation',
      type: 'line',
      filter: ['!=', 'class', 'rail'],
      paint: {
        'line-color': [
          'match',
          ['get', 'class'],
          ['motorway', 'trunk'],
          '#a9bcc8',
          ['primary', 'secondary'],
          '#c3d1da',
          '#d8e2e8',
        ],
        'line-width': ['interpolate', ['linear'], ['zoom'], 7, 0.55, 10, 1.15, 14, 2.5],
      },
    },
    {
      id: 'names',
      source: 'streets',
      'source-layer': 'transportation_name',
      type: 'symbol',
      minzoom: 11,
      layout: {
        'text-field': ['get', 'name'],
        'text-font': ['Noto Sans Regular'],
        'symbol-placement': 'line',
        'text-size': 12,
      },
      paint: { 'text-color': '#2b4658', 'text-halo-width': 1.5, 'text-halo-color': '#ffffff' },
    },
  ],
}
const region = (name?: string) => (name === 'Woodbridge' ? 'Vaughan' : name)
const centre = (name: Area): Coords => {
  const c = LOCATIONS.find((x) => x.name === name)!
  return [c.lng, c.lat]
}
function frame(map: GLMap, data: Coverage, view: View, first = false) {
  const duration = first || prefersReduced() ? 0 : 850
  if (view.match) {
    map.flyTo({ center: view.match.point, zoom: 12, duration })
    return
  }
  const box = new LngLatBounds()
  for (const { properties: p, geometry: g } of data.features) {
    if (g.type !== 'Polygon' || p.region || (view.area && p.name !== region(view.area))) continue
    for (const v of g.coordinates[0]) box.extend(v as Coords)
  }
  const pad = map.getContainer().clientWidth < 500 ? 20 : 42
  map.fitBounds(box, { padding: pad, duration, linear: first, maxZoom: 12 })
}
const colours = ['#395164', '#398dbc', '#7cc4ea', '#ffc45f', '#ff8248']
export default function Atlas({ view, mini, layer, wx, pick, hover, hot, fallback }: Props) {
  const el = useRef<HTMLDivElement>(null)
  const [live, setLive] = useState<{ map: GLMap; data: Coverage } | null>(null)
  const [radar, setRadar] = useState('')
  const [pulse, setPulse] = useState('')
  const latest = useRef({ view, pick, hover, fallback })
  latest.current = { view, pick, hover, fallback }
  useEffect(() => {
    const node = el.current!
    let map: GLMap | undefined,
      dead = false
    let lastWidth = node.clientWidth
    const observer = new ResizeObserver(() => {
      if (!map) return
      map.resize()
      if (node.clientWidth === lastWidth) return
      lastWidth = node.clientWidth
      void loadCoverage().then((data) => {
        if (!dead && map) frame(map, data, latest.current.view, true)
      })
    })
    loadCoverage()
      .then((data) => {
        if (dead) return
        const m = (map = new GLMap({
          container: node,
          style,
          locale: { 'Map.Title': 'Service areas in the Greater Toronto Area' },
          center: [-79.63, 43.74],
          zoom: 9,
          minZoom: 4,
          maxZoom: 15,
          attributionControl: { compact: true },
          cooperativeGestures: true,
          dragRotate: false,
          touchPitch: false,
          pitchWithRotate: false,
          renderWorldCopies: false,
          fadeDuration: 0,
        }))
        m.touchZoomRotate.disableRotation()
        m.scrollZoom.disable()
        m.on('error', (e: { sourceId?: string }) => {
          if (e.sourceId !== 'radar') node.dataset.tileIssue = 'true'
        })
        frame(m, data, latest.current.view, true)
        observer.observe(node)
        // Credits stay behind the compact (i) button; MapLibre auto-expands it on wide screens, so fold it back.
        const fold = () => node.querySelectorAll('.maplibregl-ctrl-attrib.maplibregl-compact-show').forEach((el) => el.classList.remove('maplibregl-compact-show'))
        fold()
        m.once('load', fold)
        m.once('idle', fold)
        m.on('load', () => {
          if (dead) return
          const areas = data.features.filter(
            (f) => f.geometry.type === 'Polygon' && (!mini || f.properties.name === mini),
          )
          m.addSource('areas', { type: 'geojson', data: { type: 'FeatureCollection', features: areas }, tolerance: 0 })
          m.addLayer(
            {
              id: 'zones',
              type: 'fill',
              source: 'areas',
              paint: {
                'fill-color': ['case', ['get', 'home'], '#1c74a4', '#6f9bb5'],
                'fill-opacity': [
                  'case',
                  ['boolean', ['feature-state', 'hot'], false],
                  0.78,
                  ['boolean', ['feature-state', 'selected'], false],
                  0.58,
                  ['get', 'region'],
                  0.08,
                  ['get', 'home'],
                  0.43,
                  0.24,
                ],
                'fill-opacity-transition': { duration: 120 },
              },
            },
            'names',
          )
          m.addLayer({
            id: 'edges',
            type: 'line',
            source: 'areas',
            paint: {
              'line-color': [
                'case',
                ['boolean', ['feature-state', 'hot'], false],
                '#0f4c6e',
                ['boolean', ['feature-state', 'selected'], false],
                '#125579',
                ['get', 'home'],
                '#1c74a4',
                '#6f9bb5',
              ],
              'line-opacity': ['case', ['get', 'region'], 0.3, 1],
              'line-width': [
                'case',
                ['boolean', ['feature-state', 'hot'], false],
                3,
                ['boolean', ['feature-state', 'selected'], false],
                2.5,
                ['get', 'home'],
                1.7,
                1,
              ],
            },
          })
          const hit = (e: MapMouseEvent) => {
            const features = m.queryRenderedFeatures(e.point, { layers: ['zones'] }).filter((f) => !f.properties.region)
            return features.sort((a, b) => Number(b.id) - Number(a.id))[0]?.properties.name as Area | undefined
          }
          if (!mini) {
            m.on('mousemove', (e) => {
              const name = hit(e)
              m.getCanvas().style.cursor = name ? 'pointer' : ''
              latest.current.hover(name || '')
            })
            m.on('mouseout', () => latest.current.hover(''))
            m.on('click', (e) => {
              const name = hit(e)
              if (name) latest.current.pick(name)
            })
          }
          const pts = mini ? (dots as Record<string, number[][]>)[mini] : undefined
          if (pts?.length) {
            m.addSource('dots', { type: 'geojson', data: { type: 'FeatureCollection', features: pts.map((c) => ({ type: 'Feature', geometry: { type: 'Point', coordinates: c }, properties: {} })) } })
            m.addLayer({ id: 'dots', type: 'circle', source: 'dots', paint: { 'circle-radius': ['interpolate', ['linear'], ['zoom'], 8, 2.4, 11, 4, 14, 6], 'circle-color': '#1c74a4', 'circle-opacity': 0.82, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1 } })
          }
          setLive({ map: m, data })
          m.once('idle', () => {
            node.dataset.loaded = 'true'
          })
        })
      })
      .catch(() => {
        if (!dead) latest.current.fallback()
      })
    return () => {
      dead = true
      observer.disconnect()
      map?.remove()
    }
  }, [mini])
  useEffect(() => {
    if (!live || mini || prefersReduced()) return
    const timers: number[] = []
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        LOCATIONS.forEach((c, i) => timers.push(window.setTimeout(() => setPulse(c.name), i * 310)))
        timers.push(window.setTimeout(() => setPulse(''), LOCATIONS.length * 310))
      },
      { threshold: 0.32 },
    )
    io.observe(el.current!)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
    }
  }, [live, mini])
  useEffect(() => {
    if (!live) return
    const { map, data } = live
    frame(map, data, view, !view.area && !view.match && !el.current?.dataset.loaded)
    const pin = view.match && new Marker({ color: '#f0a020' }).setLngLat(view.match.point).addTo(map)
    return () => {
      pin?.remove()
    }
  }, [live, view])
  const highlight = hot || (!view.area && !view.match ? pulse : '')
  useEffect(() => {
    if (!live) return
    const { map, data } = live
    data.features.forEach((f) => {
      const name = f.properties.name
      const c = wx?.mapCities.find((x) => x.name === name)
      map.setFeatureState(
        { source: 'areas', id: f.id! },
        { hot: region(highlight) === name, selected: region(view.area) === name, snow: c ? nextDay(c) : -1 },
      )
    })
  }, [live, highlight, view.area, wx])
  useEffect(() => {
    if (!live) return
    const { map } = live
    const heat = layer === '24 h snow'
    map.setPaintProperty(
      'zones',
      'fill-color',
      heat
        ? [
            'step',
            ['number', ['feature-state', 'snow'], -1],
            '#cdd8de',
            0,
            colours[0],
            0.001,
            colours[1],
            1,
            colours[2],
            5,
            colours[3],
            10,
            colours[4],
          ]
        : ['case', ['get', 'home'], '#1c74a4', '#6f9bb5'],
    )
    map.setPaintProperty('zones', 'fill-opacity', [
      'case',
      ['get', 'region'],
      heat ? 0 : 0.08,
      ['boolean', ['feature-state', 'hot'], false],
      0.88,
      heat
        ? 0.72
        : layer === 'Live radar'
          ? 0.14
          : ['case', ['boolean', ['feature-state', 'selected'], false], mini ? 0.16 : 0.5, ['get', 'home'], 0.34, 0.22],
    ])
  }, [live, layer, mini])
  useEffect(() => {
    if (!live || layer !== 'Live radar') return
    const { map } = live
    let dead = false
    const clear = () => {
      if (map.getLayer('radar')) map.removeLayer('radar')
      if (map.getSource('radar')) map.removeSource('radar')
    }
    async function refresh() {
      try {
        const r = await fetch('https://api.rainviewer.com/public/weather-maps.json', {
          signal: AbortSignal.timeout(8000),
        })
        const { host, radar } = await r.json(),
          frame = radar.past.at(-1)
        if (dead) return
        if (
          !/^https:\/\/[a-z0-9.-]+\.rainviewer\.com$/.test(host) ||
          !/^\/v2\/radar\/[a-z0-9]+$/i.test(frame.path) ||
          Math.abs(Date.now() - frame.time * 1000) > 3600000
        )
          throw Error()
        clear()
        map.addSource('radar', {
          type: 'raster',
          tiles: [`${host}${frame.path}/256/{z}/{x}/{y}/2/1_1.png`],
          tileSize: 256,
          maxzoom: 7,
          attribution: 'RainViewer',
        })
        map.addLayer({ id: 'radar', type: 'raster', source: 'radar', paint: { 'raster-opacity': 0.82 } }, 'edges')
        setRadar(stamp(frame.time * 1000))
      } catch {
        if (!dead) {
          clear()
          setRadar('Unavailable')
        }
      }
    }
    const error = (e: { sourceId?: string }) => {
      if (e.sourceId === 'radar') setRadar('Unavailable')
    }
    map.on('error', error)
    setRadar('Loading…')
    void refresh()
    const id = window.setInterval(() => {
      if (!document.hidden) void refresh()
    }, 300000)
    return () => {
      dead = true
      map.off('error', error)
      clearInterval(id)
      if (el.current) clear()
    }
  }, [live, layer])
  useEffect(() => {
    if (!live) return
    const { map } = live
    const pins = LOCATIONS.filter((c) => !mini || c.name === mini).map((c) => {
      const el = document.createElement('button')
      el.className = 'place'
      el.type = 'button'
      el.textContent = c.name
      el.dataset.name = c.name
      el.tabIndex = 0
      el.setAttribute('aria-label', `Show ${c.name}`)
      el.onmouseenter = () => latest.current.hover(c.name)
      el.onmouseleave = () => latest.current.hover('')
      el.onfocus = () => latest.current.hover(c.name)
      el.onblur = () => latest.current.hover('')
      el.onclick = (e) => {
        e.stopPropagation()
        if (!mini) latest.current.pick(c.name)
      }
      if (mini) el.disabled = true
      const marker = new Marker({ element: el, anchor: 'center' }).setLngLat(centre(c.name)).addTo(map)
      return { marker, el, c }
    })
    const update = () => {
      const narrow = map.getContainer().clientWidth < 550
      for (const { el, c } of pins) {
        const name = latest.current.view.area
        const compact = map.getZoom() < 8.55 || (narrow && map.getZoom() < 9.6)
        const hidden = !!latest.current.view.match || (map.getZoom() > 10.4 && name !== c.name && !!name)
        const position = map.project(centre(c.name))
        const width = map.getContainer().clientWidth,
          height = map.getContainer().clientHeight
        const out = position.x < 8 || position.y < 8 || position.x > width - 8 || position.y > height - 8
        const dense = map.getZoom() < 7.5 && !mini
        el.hidden = hidden || out
        el.tabIndex = out || dense || mini ? -1 : 0
        el.classList.toggle('dot-only', dense)
        el.classList.toggle('compact', compact)
        el.classList.toggle('active', name === c.name)
      }
    }
    update()
    map.on('move', update)
    map.on('resize', update)
    return () => {
      map.off('move', update)
      map.off('resize', update)
      pins.forEach((p) => p.marker.remove())
    }
  }, [live, mini])
  const over = wx?.mapCities.find((c) => c.name === highlight)
  return (
    <>
      <div className="atlas-canvas" ref={el} data-ready={!!live} />
      <div className="atlas-zoom">
        <button
          type="button"
          aria-label="Zoom in"
          onClick={() => live?.map.zoomIn({ duration: prefersReduced() ? 0 : 250 })}
        >
          +
        </button>
        <button
          type="button"
          aria-label="Zoom out"
          onClick={() => live?.map.zoomOut({ duration: prefersReduced() ? 0 : 250 })}
        >
          −
        </button>
      </div>
      {highlight && !mini ? (
        <span className="map-tip">
          {highlight}
          {over && ` · ${layer === '24 h snow' ? cm(nextDay(over)) : deg(over.temp)}`}
        </span>
      ) : null}
      {layer === 'Live radar' ? (
        <span className="radar-stamp" role="status">
          Live radar · {radar}
        </span>
      ) : null}
    </>
  )
}
