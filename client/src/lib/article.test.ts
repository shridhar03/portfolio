import { describe, expect, it } from 'vitest'
import { withArticle } from './article'

describe('withArticle', () => {
  it('uses "an" before a vowel sound', () => {
    expect(withArticle('Assistant Professor')).toBe('an Assistant Professor')
    expect(withArticle('AI/ML Explorer')).toBe('an AI/ML Explorer')
    expect(withArticle('NLP Builder')).toBe('an NLP Builder')
  })
  it('uses "a" otherwise', () => {
    expect(withArticle('Freelancer')).toBe('a Freelancer')
    expect(withArticle('MERN Developer')).toBe('a MERN Developer')
    expect(withArticle('Vibe Coder')).toBe('a Vibe Coder')
  })
})
