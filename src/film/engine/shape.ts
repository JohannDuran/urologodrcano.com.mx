/** Forma de frijol del riñón a partir de un punto de la esfera unitaria (hendidura del hilio hacia +x). */
export function bean(sx: number, sy: number, sz: number): [number, number, number] {
  let x = sx * 0.62 + 0.2 * sy * sy
  const dent = Math.exp(-(sy * sy) / 0.11 - (sz * sz) / 0.3) * Math.max(sx, 0)
  x -= dent * 0.58
  return [x, sy, sz * 0.5]
}
