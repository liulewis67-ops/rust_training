import { describe, expect, it } from 'vitest'
import publicManifest from '../../content/public-course-manifest.json'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import { organizeLessonMarkdown } from '../features/reading/lessonStructure'
import { loadAllPublishedCourseLessons } from '../data/courseCatalog'

const chinese = import.meta.glob<string>('../../content/releases/m0?-l??.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const english = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const englishExercises = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??-exercises.md',
  { query: '?raw', import: 'default', eager: true },
)

function codeBlocks(markdown: string): string[] {
  const lines = markdown.split(/\r?\n/)
  const blocks: string[] = []
  let opened: { marker: string; length: number; lines: string[] } | null = null

  for (const line of lines) {
    const fence = /^\s*(`{3,}|~{3,})(?:\w+)?\s*$/.exec(line)
    if (!opened) {
      if (fence) {
        opened = { marker: fence[1][0], length: fence[1].length, lines: [line] }
      }
      continue
    }
    opened.lines.push(line)
    if (
      fence &&
      fence[1][0] === opened.marker &&
      fence[1].length >= opened.length
    ) {
      blocks.push(opened.lines.join('\n'))
      opened = null
    }
  }
  expect(opened, 'Unclosed fenced code block').toBeNull()
  return blocks
}

const ids = publicManifest.markdown_lessons
  .filter((id) => /^M0[1-8]-/.test(id))
  .map((id) => id.toLowerCase())
const theoryIds = new Set(knowledgeMap.nodes.map((node) => node.lessonId))

describe('M01–M09 bilingual published course parity', () => {
  it('covers released English lessons and practice sheets', () => {
    expect(Object.keys(english)).toHaveLength(
      publicManifest.markdown_lessons.length,
    )
    expect(Object.keys(englishExercises)).toHaveLength(theoryIds.size)
  })

  it.each(ids)(
    '%s has English practice, original Rust snippets and source links',
    (id) => {
      const source = chinese[`../../content/releases/${id}.md`]
      const translated = english[`../../content/releases/en/${id}.md`]
      expect(source, `missing Chinese source ${id}`).toBeDefined()
      expect(translated, `missing English lesson ${id}`).toBeDefined()
      expect(translated).toMatch(new RegExp(`^# ${id.toUpperCase()}:`))
      expect(translated).toContain('## Learning objectives')
      expect(translated).toContain('## Java / Go comparison')
      expect(translated).toContain('## Sources')
      if (id === 'm01-l01') {
        expect(translated).not.toMatch(/^## Practice transfer:/m)
      } else {
        expect(translated).toMatch(/^## Practice transfer: .+$/m)
        const required = [
          '**Predict:**',
          '**Implement:**',
          '**Counterexample and boundaries:**',
          '**Acceptance evidence:**',
        ]
        for (const marker of required) expect(translated).toContain(marker)
      }

      // Existing Chinese examples must remain byte-for-byte unchanged in the English lesson.
      expect(codeBlocks(translated)).toEqual(codeBlocks(source))

      const sourceAssets = [...source.matchAll(/\]\(\.\/([^)]*\.zip)\)/g)]
      for (const asset of sourceAssets) {
        expect(translated).toContain(asset[1])
      }

      const body = translated.replace(/^# [^\n]+\n/, '')
      const transfer = organizeLessonMarkdown(body).filter((s) =>
        s.title?.startsWith('Practice transfer:'),
      )
      expect(transfer).toHaveLength(id === 'm01-l01' ? 0 : 1)
      if (id !== 'm01-l01') {
        expect(transfer[0].kind).toBe('apply')
        expect(transfer[0].step).toBeNull()
      }

      if (theoryIds.has(id.toUpperCase()) && id !== 'm01-l01') {
        const exercise =
          englishExercises[`../../content/releases/en/${id}-exercises.md`]
        const heading = new RegExp(`^# ${id.toUpperCase()} Exercises:`)
        expect(exercise).toMatch(heading)
        expect(exercise).toContain('## Exercise 1: Predict')
        expect(exercise).toContain('## Exercise 2:')
        expect(exercise).toContain('## Exercise 3:')
        expect(exercise).toContain('## Reference answers')
      }
    },
  )

  it('loads all released M01–M09 courses in English', async () => {
    const lessons = await loadAllPublishedCourseLessons('en')
    expect(
      lessons.filter(
        (l) => /^M0[1-8]$/.test(l.moduleId) && l.translationComplete,
      ),
    ).toHaveLength(ids.length)
    const m09 = lessons.filter(
      (lesson) => lesson.moduleId === 'M09' && lesson.translationComplete,
    )
    const expected = publicManifest.markdown_lessons.length - ids.length
    expect(m09).toHaveLength(expected)
  })
})
