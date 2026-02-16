/**
 * Normalizes a score from any scale to a percentage (0-100).
 * Handles different provider scales: 1-5, 1-7, 1-10, 1-100, etc.
 */
export function normalizeToPercent(score: number, scaleMin: number, scaleMax: number): number {
  if (scaleMax === scaleMin) return 0
  return Math.round(((score - scaleMin) / (scaleMax - scaleMin)) * 100)
}

/**
 * Converts a percentage back to a specific scale.
 */
export function percentToScale(percent: number, scaleMin: number, scaleMax: number): number {
  return Math.round(scaleMin + (percent / 100) * (scaleMax - scaleMin))
}
