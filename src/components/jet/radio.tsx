"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play, Radio, SkipForward } from "lucide-react"
import "./radio.css"

const tracks = [
  {
    name: "Tokyo Rush", bpm: 114, swing: 0.1,
    roots: [40, 45, 43, 42], thirds: [3, 4, 4, 3], sevenths: [10, 10, 11, 10],
    kicks: [0, 3, 7, 9, 10], bass: [0, 3, 6, 9, 10, 14], stabs: [2, 5, 11, 14],
  },
  {
    name: "Neon Steps", bpm: 126, swing: 0.04,
    roots: [35, 43, 40, 42], thirds: [3, 4, 3, 3], sevenths: [10, 11, 10, 10],
    kicks: [0, 4, 8, 12], bass: [2, 3, 6, 10, 13, 14], stabs: [0, 6, 10],
  },
  {
    name: "Deep Cut", bpm: 94, swing: 0.19,
    roots: [36, 32, 41, 43], thirds: [3, 4, 3, 3], sevenths: [10, 11, 10, 10],
    kicks: [0, 6, 8, 11], bass: [0, 6, 8, 11, 13, 15], stabs: [3, 8, 13],
  },
]

// Render eight bars once. The browser then loops them sample-accurately, even in a background tab.
function makeLoop(context: AudioContext, song: (typeof tracks)[number]) {
  const rate = 24000
  const step = 15 / song.bpm
  const length = Math.round(128 * step * rate)
  const loop = context.createBuffer(1, length, rate)
  const audio = loop.getChannelData(0)
  const wave = (note: number) => 2 * Math.PI * 440 * 2 ** ((note - 69) / 12)
  let seed = song.bpm
  const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741824) - 1

  function mix(beat: number, duration: number, voice: (seconds: number) => number) {
    const time = (beat + (beat % 2 ? song.swing : 0)) * step
    const start = Math.round(time * rate)
    const count = Math.round(duration * rate)
    for (let i = 0; i < count; i++) {
      // Wrap note tails across the loop boundary and fade the last 5 ms to avoid clicks.
      audio[(start + i) % length] += voice(i / rate) * Math.min(1, (count - i) / 120)
    }
  }

  for (let bar = 0; bar < 8; bar++) {
    const offset = bar * 16
    const chord = bar % 4
    const root = song.roots[chord]
    const tones = [song.thirds[chord], 7, song.sevenths[chord], 14]
    const fill = chord === 3
    for (const hit of song.kicks) {
      mix(offset + hit, 0.36, t =>
        0.56 * Math.exp(-13 * t) * Math.sin(315 * t + 15 * (1 - Math.exp(-57 * t))))
    }
    for (const hit of fill ? [4, 10, 12, 14, 15] : [4, 11, 12]) {
      const power = hit % 4 === 0 ? 1 : fill ? 0.48 : 0.19
      mix(offset + hit, 0.26, t => power * (
        0.23 * Math.sin(1190 * t) * Math.exp(-29 * t) + 0.38 * noise() * Math.exp(-18 * t)))
    }
    for (let hit = 0; hit < 16; hit++) {
      let prev = 0
      const decay = hit === 6 || hit === 14 ? 19 : 64
      const power = hit % 2 ? 0.034 : hit % 4 ? 0.1 : 0.067
      mix(offset + hit, 0.2, t => {
        const n = noise()
        const hat = n - prev
        prev = n
        return hat * power * Math.exp(-t * decay)
      })
    }
    song.bass.forEach((hit, i) => {
      const pitch = wave(root + [0, 12, 7, 0, bar % 2 ? 7 : 12, tones[2]][i])
      mix(offset + hit, step * (i % 3 ? 0.82 : 1.86), t =>
        0.28 * Math.exp(-3.7 * t) * (Math.sin(t * pitch) + 0.35 * Math.sin(2 * t * pitch)))
    })
    for (const hit of song.stabs) {
      for (const tone of tones) {
        const pitch = wave(root + 12 + tone)
        mix(offset + hit, step * (hit % 2 ? 1 : 2), t =>
          0.074 * Math.exp(-8 * t) * Math.sin(t * pitch + Math.exp(-20 * t) * Math.sin(2 * t * pitch)))
      }
    }
    if (bar >= 4) {
      const riff = bar % 2 ? [0, 3, 6, 10] : [2, 5, 7, 11]
      riff.forEach((hit, i) => {
        const note = wave(root + 24 + tones[bar % 2 ? 3 - i : i])
        for (const delay of [0, 3]) {
          mix(offset + hit + delay, step * 2, t =>
            (delay ? 0.034 : 0.11) * Math.sin(note * t + 0.4 * Math.sin(33 * t)) * Math.exp(-8 * t))
        }
      })
    }
  }
  for (let i = 0; i < length; i++) audio[i] = 0.76 * Math.tanh(audio[i])
  return loop
}

function createRadio(index: number, volume: number, bass: boolean) {
  const context = new AudioContext()
  const gain = context.createGain()
  const shelf = context.createBiquadFilter()
  shelf.type = "lowshelf"
  shelf.frequency.value = 180
  shelf.gain.value = bass ? 0 : -14
  gain.gain.value = volume / 100
  const meter = context.createAnalyser()
  meter.fftSize = 512
  meter.maxDecibels = -12
  meter.minDecibels = -72
  meter.smoothingTimeConstant = 0.48
  shelf.connect(gain).connect(meter).connect(context.destination)
  const loops: AudioBuffer[] = []
  let source: AudioBufferSourceNode | undefined

  function tune(next: number) {
    const buffer = loops[next] ??= makeLoop(context, tracks[next])
    source?.stop()
    source?.disconnect()
    source = context.createBufferSource()
    source.buffer = buffer
    source.loop = true
    source.connect(shelf)
    source.start()
  }
  tune(index)
  return { context, tune, meter, gain, shelf }
}

const bands = [1, 2, 4, 7, 12, 18, 30, 48, 80]

export function RadioPlayer({ volume = 75, bass = true }: { volume?: number; bass?: boolean }) {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [error, setError] = useState(false)
  const engine = useRef<ReturnType<typeof createRadio> | null>(null)
  const bars = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const radio = engine.current
    if (!radio) return
    const now = radio.context.currentTime
    radio.gain.gain.setTargetAtTime(volume / 100, now, .01)
    radio.shelf.gain.setTargetAtTime(bass ? 0 : -14, now, .01)
  }, [volume, bass])

  useEffect(() => () => {
    const radio = engine.current
    if (radio) {
      radio.context.onstatechange = null
      void radio.context.close()
      engine.current = null
    }
  }, [])

  useEffect(() => {
    const meter = engine.current?.meter
    const lights = bars.current?.children
    if (!playing || !meter || !lights || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const levels = new Uint8Array(meter.frequencyBinCount)
    const timer = window.setInterval(() => {
      meter.getByteFrequencyData(levels)
      bands.forEach((bin, i) => {
        const light = lights[i] as HTMLElement
        light.style.transform = `scaleY(${Math.max(0.1, levels[bin] / 255)})`
      })
    }, 52)
    return () => {
      window.clearInterval(timer)
      for (const light of Array.from(lights)) light.removeAttribute("style")
    }
  }, [playing])

  async function toggle() {
    try {
      setError(false)
      const radio = engine.current ??= createRadio(index, volume, bass)
      const { context } = radio
      context.onstatechange = () => setPlaying(context.state === "running")
      if (playing) await context.suspend()
      else await context.resume()
      if (engine.current === radio) setPlaying(context.state === "running")
    } catch {
      setError(true)
    }
  }

  function next() {
    const nextIndex = (index + 1) % tracks.length
    engine.current?.tune(nextIndex)
    setIndex(nextIndex)
  }

  const title = tracks[index].name
  return (
    <div className="jet-radio" role="group" aria-label="Jet Set Radio" data-playing={playing}>
      <button type="button" className="jet-radio-play" aria-label={playing ? "Mettre en pause" : `Écouter ${title}`} onClick={toggle}>
        {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
      </button>
      <span className="jet-radio-info">
        <span className="jet-radio-station"><Radio size={13} strokeWidth={2.5} />Jet Set Radio</span>
        <span className="jet-radio-track" aria-live="polite">{error ? "Indisponible" : title}</span>
      </span>
      <span className="jet-radio-eq" ref={bars} aria-hidden="true">
        {bands.map(bin => <i key={bin} />)}
      </span>
      <button type="button" className="jet-radio-next" aria-label="Piste suivante" onClick={next}>
        <SkipForward size={18} strokeWidth={2.6} fill="currentColor" />
      </button>
    </div>
  )
}
