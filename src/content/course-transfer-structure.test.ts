import { describe, expect, it } from 'vitest'
import publicManifest from '../../content/public-course-manifest.json'
import { organizeLessonMarkdown } from '../features/reading/lessonStructure'

const published = import.meta.glob<string>(
  '../../content/releases/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const checkedLessons = Object.entries(published).filter(([path]) =>
  /\/m0[1-8]-l\d{2}\.md$/.test(path),
)

describe('M01–M08 published curriculum transfer contract', () => {
  it('has every released M01–M08 lesson, not exercise sheets or draft content', () => {
    const expected = publicManifest.markdown_lessons
      .filter((id) => /^M0[1-8]-/.test(id))
      .map((id) => `${id.toLowerCase()}.md`)
      .sort()
    const ids = checkedLessons.map(([path]) => path.split('/').pop())
    expect([...new Set(ids)].sort()).toEqual(expected)
  })

  it.each(checkedLessons)(
    '%s preserves its scenario-specific practice and readable structure',
    (path, markdown) => {
      const id = /\/(m0[1-8]-l\d{2})\.md$/.exec(path)?.[1].toUpperCase()
      expect(id).toBeDefined()
      expect(markdown).toMatch(/^# (?!M0[1-8]-L)/)
      expect(markdown).toMatch(/^## 来源$/m)

      if (id === 'M01-L01') {
        expect(markdown).not.toMatch(/^## 动手：/m)
        expect(markdown).toContain('verified-lesson-drills/src/m01_decision.rs')
        expect((markdown.match(/^(?:```+|~~~+)/gm) ?? []).length % 2).toBe(0)
        return
      }

      const headings = markdown.match(/^## 动手：.+$/gm) ?? []
      expect(
        headings,
        `${path}: expected one real practice section`,
      ).toHaveLength(1)
      const body = markdown.replace(/^# [^\n]+\n/, '')
      const sections = organizeLessonMarkdown(body)
      const practice = sections.filter((section) =>
        section.title?.startsWith('动手：'),
      )
      expect(practice).toHaveLength(1)
      expect(practice[0].kind).toBe('apply')
      expect(practice[0].step).toBeNull()

      const fences = markdown.match(/^(?:```+|~~~+)/gm) ?? []
      expect(fences.length % 2, `${path}: unbalanced code fences`).toBe(0)
    },
  )
})
