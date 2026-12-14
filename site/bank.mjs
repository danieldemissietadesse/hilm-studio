import {people} from './room.mjs'

export const budget = 10
export const levels = ['letter','word','phrase','idea']

// A token's key combines its level and normalized text. Reusing a phrase
// in another room therefore never creates a second balance for that phrase.
export function tokenize(text) {
  const normalized = text.normalize('NFC').toLowerCase().replaceAll('’', "'").trim().replace(/\s+/gu,' ')
  const words = run => run.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:['-][\p{L}\p{N}][\p{L}\p{M}\p{N}]*)*/gu) ?? []
  const runs = normalized.split(/[.!?;:,。！？…]+/u).map(words)
  return {
    letter: normalized.match(/\p{L}\p{M}*/gu) ?? [],
    word: runs.flat(),
    phrase: runs.flatMap(run => run.slice(1).map((next,i)=>run[i]+' '+next)),
    idea: normalized ? [normalized] : []
  }
}

export function buildBank(items) {
  const tokens = new Map(), ideas = new Map()
  for (const item of items) {
    const parts = tokenize(item.text)
    const groups = {}
    for (const level of levels) {
      const keys = new Set()
      for (const text of parts[level]) {
        const key = level + ':' + text
        if (!tokens.has(key)) tokens.set(key, {key, level, text, uses: new Map()})
        const token = tokens.get(key)
        token.uses.set(item.id, (token.uses.get(item.id) ?? 0) + 1)
        keys.add(key)
      }
      groups[level] = [...keys]
    }
    ideas.set(item.id, groups)
  }
  return {tokens, ideas}
}

export function available(book, person) {
  if (!people.includes(person)) throw Error('Choose a participant.')
  return budget - [...book.values()].reduce((n, row) => n + (row[person] ?? 0), 0)
}

export function value(book, key) {
  return Object.values(book.get(key) ?? {}).reduce((a,b) => a+b,0)
}

export function allocate(bank, book, person, key, delta) {
  if (!bank.tokens.has(key)) throw Error('Select a token in the bank.')
  if (delta !== 1 && delta !== -1) throw Error('Move one credit at a time.')
  const left = available(book, person)
  const row = {...book.get(key)}
  const amount = (row[person] ?? 0) + delta
  if (delta > left) throw Error('Take back a credit before assigning another.')
  if (amount < 0) throw Error('You can only take back your own credits.')
  if (amount === 0) delete row[person]
  else row[person] = amount
  const next = new Map(book)
  if (Object.keys(row).length) next.set(key, row)
  else next.delete(key)
  return next
}

export function sampleAllocations(bank) {
  let book = new Map()
  for (const [person,key,n] of [
    ['Owen','phrase:public libraries',2],
    ['Lee','phrase:public libraries',1],
    ['Lee','word:tools',2],
    ['Owen','letter:l',1],
    ['Lee',bank.ideas.get(0).idea[0],1],
    ['Owen','word:community',1]
  ]) {
    for (let i=0;i<n;i++) book = allocate(bank,book,person,key,1)
  }
  return book
}

export function rankedTokens(bank, book) {
  return [...book.keys()].map(key => ({
    ...bank.tokens.get(key), credits:value(book,key)
  })).sort((a,b) => b.credits-a.credits || a.text.localeCompare(b.text))
}
