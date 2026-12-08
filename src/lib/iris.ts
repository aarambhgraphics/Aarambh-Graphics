/** Muted CMYK used by the printing animations (kept soft to sit inside the beige palette). */
export const CMYK = ['#4f8a99', '#a3506d', '#c9a646', '#342b24'] as const

/**
 * Camera aperture blades as SVG paths, centred on (0,0).
 * The opening is a regular polygon with circumradius `r` (0 = closed). Each blade is a strip
 * beyond one polygon side, starting at a vertex — together they cover everything outside the
 * opening, and their edges meeting at the vertices give the pinwheel look. Clip to the lens circle.
 */
export function irisPaths(r: number, rotation = 0, blades = 7, big = 1000): string[] {
  const step = (2 * Math.PI) / blades
  const v = (k: number) => [r * Math.cos(rotation + k * step), r * Math.sin(rotation + k * step)]
  const f = (n: number) => n.toFixed(2)
  return Array.from({ length: blades }, (_, k) => {
    const [ax, ay] = v(k)
    const [bx, by] = v(k + 1)
    // side direction (fallback to the tangent when the opening is closed and both vertices coincide)
    let dx = bx - ax
    let dy = by - ay
    const len = Math.hypot(dx, dy)
    const mid = rotation + (k + 0.5) * step
    if (len < 1e-6) {
      dx = -Math.sin(mid)
      dy = Math.cos(mid)
    } else {
      dx /= len
      dy /= len
    }
    const nx = Math.cos(mid) // outward normal of the side
    const ny = Math.sin(mid)
    const ex = ax + dx * big
    const ey = ay + dy * big
    return `M${f(ax)} ${f(ay)}L${f(ex)} ${f(ey)}L${f(ex + nx * big)} ${f(ey + ny * big)}L${f(ax + nx * big)} ${f(ay + ny * big)}Z`
  })
}
