import { describe, expect, it } from 'vitest'
import publicManifest from '../../content/public-course-manifest.json'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'

const chinese = import.meta.glob<string>('../../content/releases/m0?-l??.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const english = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const theoryIds = new Set(knowledgeMap.nodes.map((node) => node.lessonId))

function withoutFences(markdown: string): string {
  return markdown
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
    .replace(/`[^`]*`/g, '')
    .replace(/https?:\/\/\S+/g, '')
}

describe('Published pages read as a technical book', () => {
  it.each(publicManifest.markdown_lessons)(
    '%s uses a book heading and keeps sources, fences and continuity',
    (lessonId) => {
      const id = lessonId.toLowerCase()
      const zh = chinese[`../../content/releases/${id}.md`]
      const en = english[`../../content/releases/en/${id}.md`]
      const title =
        publicManifest.markdown_lesson_titles[
          lessonId as keyof typeof publicManifest.markdown_lesson_titles
        ]
      expect(zh.startsWith(`# ${title}\n`)).toBe(true)
      expect(en).toMatch(/^# (?!M\d{2}-L\d{2})/)
      expect(zh).not.toMatch(/^# M\d{2}-L\d{2}/m)
      expect(zh).toMatch(/^## 来源$/m)
      expect(en).toMatch(/^## Sources$/m)
      expect(zh).not.toMatch(/^## (学习目标|本节小结|实践迁移：|工程推进：)/m)
      expect(en).not.toMatch(
        /^## (Learning objectives|Summary|Practice transfer:|Engineering thread:)/m,
      )
      expect((zh.match(/^(```|~~~)/gm) ?? []).length % 2).toBe(0)
      expect((en.match(/^(```|~~~)/gm) ?? []).length % 2).toBe(0)
      expect(withoutFences(zh)).not.toMatch(/\bM0[1-9]\b/)
      expect(withoutFences(en)).not.toMatch(/\bM0[1-9]\b/)
      expect(withoutFences(zh)).not.toMatch(
        /(^|[^A-Za-z0-9_])L\d{2}([^A-Za-z0-9_]|$)/,
      )
      expect(withoutFences(en)).not.toMatch(
        /(^|[^A-Za-z0-9_])L\d{2}([^A-Za-z0-9_]|$)/,
      )
      expect(withoutFences(zh)).not.toMatch(
        /学生|教师|前一课|下一模块|学习目标|本节小结/,
      )
      expect(withoutFences(en)).not.toMatch(
        /\b(student|classmate|teacher|instructor|lessons?)\b/i,
      )
      if (lessonId !== 'M01-L01') {
        expect(zh).toMatch(/上一节讨论了|前面各节已经分别讲过/)
        expect(en).toMatch(
          /The previous section discussed|The earlier sections of this chapter/,
        )
      }
      if (lessonId !== publicManifest.markdown_lessons.at(-1)) {
        expect(zh).toContain('下一节将讨论')
        expect(en).toContain('The next section turns to')
      }
      if (theoryIds.has(lessonId) && lessonId !== 'M01-L01') {
        expect(zh).toMatch(/^## 动手：/m)
        expect(en).toMatch(/^## Practice: /m)
      }
    },
  )
})
