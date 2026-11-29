import { describe, expect, it } from 'vitest'
import { pickFrame, walkFrameUrl } from './walk'

describe('pickFrame', () => {
  it('returns -1 when nothing is loaded', () => {
    expect(pickFrame([], 3)).toBe(-1)
    expect(pickFrame([undefined, undefined], 1)).toBe(-1)
  })
  it('uses the wanted frame when it is loaded', () => {
    expect(pickFrame(['a', 'b', 'c'], 1)).toBe(1)
  })
  it('falls back to the closest earlier frame, then a later one', () => {
    const f = ['a', undefined, undefined, 'd', undefined]
    expect(pickFrame(f, 2)).toBe(0)
    expect(pickFrame(f, 4)).toBe(3)
    expect(pickFrame([undefined, undefined, 'c'], 0)).toBe(2)
  })
  it('clamps and rounds the wanted frame', () => {
    const f = ['a', 'b', 'c']
    expect(pickFrame(f, 9)).toBe(2)
    expect(pickFrame(f, -4)).toBe(0)
    expect(pickFrame(f, 1.6)).toBe(2)
  })
})

describe('walkFrameUrl', () => {
  it('pads the frame number', () => {
    expect(walkFrameUrl(7)).toMatch(/\/walk\/w007\.webp$/)
  })
})
