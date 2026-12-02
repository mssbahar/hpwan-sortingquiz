const FLAMES = [
  { left: '8%', delay: '0s', duration: '3.4s', scale: 0.8 },
  { left: '18%', delay: '0.6s', duration: '4.1s', scale: 1 },
  { left: '72%', delay: '0.2s', duration: '3.8s', scale: 0.9 },
  { left: '84%', delay: '1s', duration: '4.4s', scale: 1.05 },
  { left: '46%', delay: '0.4s', duration: '3.6s', scale: 0.7 },
]

export function Candles() {
  return (
    <div className="candles" aria-hidden="true">
      {FLAMES.map((flame) => (
        <span
          key={flame.left}
          className="candle"
          style={{
            left: flame.left,
            animationDelay: flame.delay,
            animationDuration: flame.duration,
            transform: `scale(${flame.scale})`,
          }}
        />
      ))}
    </div>
  )
}

export function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: 16 }, (_, index) => (
        <span
          key={index}
          className="particle"
          style={{
            left: `${(index * 17) % 100}%`,
            animationDelay: `${(index % 8) * 0.7}s`,
            animationDuration: `${9 + (index % 5)}s`,
          }}
        />
      ))}
    </div>
  )
}
