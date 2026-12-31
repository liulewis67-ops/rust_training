import { describe, expect, it } from 'vitest'
import manifest from '../../content/public-course-manifest.json'
import graph from '../../content/curriculum/knowledge-map.json'
import zhOverview from '../../content/releases/m08-l01.md?raw'
import enOverview from '../../content/releases/en/m08-l01.md?raw'
import zhSequence from '../../content/releases/m08-l07.md?raw'
import enSequence from '../../content/releases/en/m08-l07.md?raw'
import zhMap from '../../content/releases/m08-l08.md?raw'
import enMap from '../../content/releases/en/m08-l08.md?raw'

describe('M08 collection knowledge expansion', () => {
  it('orders collection contracts before closures and iteration', () => {
    expect(
      manifest.markdown_lessons.filter((id) => id.startsWith('M08-')),
    ).toEqual([
      'M08-L01',
      'M08-L07',
      'M08-L08',
      'M08-L02',
      'M08-L09',
      'M08-L03',
      'M08-L10',
      'M08-L04',
      'M08-L11',
      'M08-L05',
      'M08-L06',
    ])
    for (const practice of graph.practices.filter((entry) =>
      entry.lessonId.startsWith('M08-'),
    )) {
      expect(practice.prerequisites).toEqual([
        'collections',
        'sequence-collection-contracts',
        'map-set-contracts',
        'closures',
        'closure-capture-representations',
        'iterator-ownership',
        'iterator-state-contracts',
        'iterator-adapters',
        'iterator-fallible-composition',
      ])
    }
  })

  it('keeps both overview links and new lesson identifiers', () => {
    for (const overview of [zhOverview, enOverview]) {
      expect(overview).toContain('./m08-l07.md')
      expect(overview).toContain('./m08-l08.md')
    }
    for (const sequence of [zhSequence, enSequence]) {
      expect(sequence).toMatch(/^# (?!M08-L07)/)
      expect(sequence).toContain('VecDeque')
      expect(sequence).toContain('try_reserve')
    }
    for (const map of [zhMap, enMap]) {
      expect(map).toMatch(/^# (?!M08-L08)/)
      expect(map).toContain('Entry')
      expect(map).toContain('BTreeMap')
    }
  })
})
