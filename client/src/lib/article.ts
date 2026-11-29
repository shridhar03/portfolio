/** Letters whose spoken name starts with a vowel sound when an acronym is spelled out (NLP, ML…). */
const SPELLED_VOWEL = /^[AEFHILMNORSX]/
/** Acronyms said as a word, not letter by letter. */
const SAID_AS_WORD = new Set(['MERN', 'MEAN', 'NASA'])

/** "a" or "an" for a role: withArticle('Assistant Professor') → 'an Assistant Professor'. */
export function withArticle(role: string) {
  const first = role.split(/[\s/]/)[0] ?? ''
  const acronym = first.length > 1 && first === first.toUpperCase() && /[A-Z]/.test(first)
  const vowel =
    acronym && !SAID_AS_WORD.has(first) ? SPELLED_VOWEL.test(first) : /^[aeiou]/i.test(role)
  return `${vowel ? 'an' : 'a'} ${role}`
}
