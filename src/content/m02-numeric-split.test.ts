import { expect, it } from 'vitest'
import { loadCourseLesson, resolveCourseLessonLink } from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'
import { organizeLessonMarkdown } from '../features/reading/lessonStructure'

it('preserves the original numeric heading anchors with new lesson links', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M02', 'L01', language)
    const sections = organizeLessonMarkdown(original!.content)
    const headings =
      language === 'zh'
        ? ['运算符、数值范围与溢出', '不同整数类型不能隐式互换']
        : [
            'Operators, ranges and overflow',
            'Distinct integer types do not implicitly convert',
          ]
    for (const [index, title] of headings.entries()) {
      const section = sections.find((entry) => entry.title === title)
      const id = index === 0 ? '07' : '08'
      expect(section?.id).toBeTruthy()
      expect(section?.markdown).toContain(`./m02-l${id}.md`)
      expect(resolveCourseLessonLink(`./m02-l${id}.md`, language)).toBe(
        `#/courses/m02/l${id}`,
      )
    }
  }
})

it('publishes the split lessons with bilingual exercises and direct dependencies', async () => {
  for (const id of ['L07', 'L08']) {
    const zh = await loadCourseLesson('M02', id, 'zh')
    const en = await loadCourseLesson('M02', id, 'en')
    expect(zh?.published).toBe(true)
    expect(en?.translationComplete).toBe(true)
    expect(zh?.exercises).toHaveLength(1)
    expect(en?.exercises).toHaveLength(1)
  }
  const prerequisites = knowledgeRelations('M02', 'L05').prerequisites
  expect(prerequisites.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L07',
    'L08',
    'L02',
    'L03',
    'L04',
  ])
})
