import { writeFileSync } from 'node:fs'

const sampleRate = 44100
const seconds = 18
const samples = sampleRate * seconds
const mix = new Float64Array(samples)

const N = {
  G4: 392,
  A4: 440,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880,
  C4: 261.63,
  E4: 329.63,
  G3: 196,
}

function addBell(start, freq, gain, decay = 2.4) {
  const from = Math.floor(start * sampleRate)
  const length = Math.floor(decay * sampleRate)
  for (let i = 0; i < length && from + i < samples; i += 1) {
    const t = i / sampleRate
    const env = Math.exp(-t * (3.1 / decay))
    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.72 +
      Math.sin(2 * Math.PI * freq * 2.003 * t) * 0.22 +
      Math.sin(2 * Math.PI * freq * 2.997 * t) * 0.08
    mix[from + i] += tone * env * gain
  }
}

const melody = [
  [0.15, N.E5],
  [0.7, N.G5],
  [1.25, N.A5],
  [1.85, N.G5],
  [2.45, N.E5],
  [3.15, N.D5],
  [3.7, N.F5],
  [4.35, N.E5],
  [5.05, N.C5],
  [5.9, N.D5],
  [6.45, N.E5],
  [7.05, N.G5],
  [7.7, N.A5],
  [8.45, N.G5],
  [9.15, N.E5],
  [9.9, N.D5],
  [10.6, N.C5],
  [11.45, N.B4],
  [12.15, N.C5],
  [12.9, N.E5],
  [13.7, N.D5],
  [14.5, N.C5],
  [15.5, N.E5, 0.16],
]

for (const [time, freq, gain = 0.22] of melody) addBell(time, freq, gain, 2.8)

const harp = [N.C4, N.E4, N.G4, N.C5, N.E5, N.C5, N.G4, N.E4]
for (let bar = 0; bar < 4; bar += 1) {
  harp.forEach((freq, index) => {
    addBell(0.3 + bar * 4.2 + index * 0.22, freq, 0.045, 1.3)
  })
}

for (let i = 0; i < samples; i += 1) {
  const t = i / sampleRate
  const fade = Math.min(1, t / 0.4, (seconds - t) / 0.8)
  const strings =
    Math.sin(2 * Math.PI * 329.63 * t) * 0.035 +
    Math.sin(2 * Math.PI * 392 * t) * 0.028 +
    Math.sin(2 * Math.PI * 493.88 * t) * 0.02
  const breath = 0.85 + 0.15 * Math.sin(2 * Math.PI * 0.08 * t)
  mix[i] = (mix[i] + strings * breath) * fade
}

let peak = 0
for (const sample of mix) peak = Math.max(peak, Math.abs(sample))
const pcm = Buffer.alloc(samples * 2)
const scale = peak > 0 ? 0.86 / peak : 1
for (let i = 0; i < samples; i += 1) {
  const value = Math.max(-1, Math.min(1, mix[i] * scale))
  pcm.writeInt16LE(Math.round(value * 32767), i * 2)
}

const header = Buffer.alloc(44)
header.write('RIFF', 0)
header.writeUInt32LE(36 + pcm.length, 4)
header.write('WAVE', 8)
header.write('fmt ', 12)
header.writeUInt32LE(16, 16)
header.writeUInt16LE(1, 20)
header.writeUInt16LE(1, 22)
header.writeUInt32LE(sampleRate, 24)
header.writeUInt32LE(sampleRate * 2, 28)
header.writeUInt16LE(2, 32)
header.writeUInt16LE(16, 34)
header.write('data', 36)
header.writeUInt32LE(pcm.length, 40)
writeFileSync(new URL('../public/audio/ambience.wav', import.meta.url), Buffer.concat([header, pcm]))
