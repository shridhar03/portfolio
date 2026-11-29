import { asset } from '@/lib/base'

/** Frames in public/walk (every second frame of the 8 s, 24 fps clip). */
export const WALK_FRAMES = 96

export const walkFrameUrl = (i: number) => asset(`/walk/w${String(i).padStart(3, '0')}.webp`)

/**
 * Which loaded frame to draw for the wanted one: the closest frame at or before it, else the first
 * loaded one after it (while the start is still loading). -1 when nothing has loaded yet.
 */
export function pickFrame(frames: ArrayLike<unknown>, want: number): number {
  const n = frames.length
  if (!n) return -1
  const w = Math.min(Math.max(Math.round(want), 0), n - 1)
  for (let i = w; i >= 0; i--) if (frames[i]) return i
  for (let i = w + 1; i < n; i++) if (frames[i]) return i
  return -1
}
