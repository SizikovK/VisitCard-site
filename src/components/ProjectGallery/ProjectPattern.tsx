type PatternKind = 'memory' | 'code' | 'rag' | 'data' | 'chat'

// A shared pixel grid keeps the textures related; each project has its own geometry.
function intensity(kind: PatternKind, x: number, y: number) {
  switch (kind) {
    case 'memory':
      return Math.sin(Math.hypot(x - 32, y - 20) * .8) > .25 ? .8 : .12
    case 'code':
      return (Math.floor(x / 3) + Math.floor(y / 3)) % 4 === 0 ? .95 : .1
    case 'rag':
      return x % 9 < 5 && y % 9 < 5 ? .75 : .08
    case 'data':
      return y > 9 + Math.sin(Math.floor(x / 4) * 1.6) * 7 && x % 4 < 2 ? .9 : .08
    case 'chat':
      return Math.abs((Math.abs(x - 28) + Math.abs(y - 17)) % 10 - 5) < 1.5 ? .85 : .1
  }
}

export function ProjectPattern({ kind }: { kind: PatternKind }) {
  return <svg className="project-card-pattern" viewBox="0 0 400 280" preserveAspectRatio="xMaxYMax slice" aria-hidden="true" focusable="false">
    {Array.from({ length: 40 * 28 }, (_, index) => {
      const x = index % 40
      const y = Math.floor(index / 40)
      return <rect key={index} x={x * 10} y={y * 10} width="1.7" height="1.7" opacity={intensity(kind, x, y)} />
    })}
  </svg>
}
