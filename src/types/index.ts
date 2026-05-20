export interface Collocation {
  phrase: string
  chinese: string
}

export interface PrepositionalPhrase {
  phrase: string
  chinese: string
}

export interface Example {
  english: string
  chinese: string
  source?: string
}

export interface Word {
  id: string
  word: string
  phonetic: string
  partOfSpeech: 'verb' | 'noun'
  firstLetter: string
  etymology: string
  chineseMeaning: string
  collocations: Collocation[]
  prepositionalPhrases: PrepositionalPhrase[]
  examples: Example[]
}
