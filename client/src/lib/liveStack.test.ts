import { describe, expect, it } from 'vitest'
import { liveStack } from './liveStack'

const p = (stack: string[], live?: string, status = 'shipped') => ({
  status,
  stack,
  links: { live },
})

describe('liveStack', () => {
  it('counts each technology once per live project, most used first', () => {
    const out = liveStack([
      p(['React', 'three.js'], 'https://a.dev'),
      p(['three.js', 'GSAP', 'GSAP'], 'https://b.dev'),
      p(['PHP'], 'TODO'),
      p(['Java']),
      p(['NLP'], 'https://c.dev', 'coming-soon'),
    ])
    expect(out).toEqual([
      { name: 'three.js', count: 2 },
      { name: 'React', count: 1 },
      { name: 'GSAP', count: 1 },
    ])
  })
  it('is empty with nothing live', () => {
    expect(liveStack([p(['X'])])).toEqual([])
  })
})
