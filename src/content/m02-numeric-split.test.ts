import { expect, it } from 'vitest'
import {
  loadCourseLesson,
  resolveCourseLessonLink,
} from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'
import { organizeLessonMarkdown } from '../features/reading/lessonStructure'

it('preserves numeric headings and links to split lessons', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M02', 'L01', language)
    const sections = organizeLessonMarkdown(original!.content)
    const zhHeadings = ['运算符、数值范围与溢出', '不同整数类型不能隐式互换']
    const enHeadings = [
      'Operators, ranges and overflow',
      'Distinct integer types do not implicitly convert',
    ]
    const headings = language === 'zh' ? zhHeadings : enHeadings
    for (const [index, title] of headings.entries()) {
      const section = sections.find((entry) => entry.title === title)
      const id = index === 0 ? '07' : '08'
      expect(section?.id).toBeTruthy()
      expect(section?.markdown).toContain(`./m02-l${id}.md`)
      const route = resolveCourseLessonLink(`./m02-l${id}.md`, language)
      expect(route).toBe(`#/courses/m02/l${id}`)
    }
  }
})

it('publishes bilingual exercises and direct dependencies', async () => {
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
    'L09',
    'L03',
    'L04',
  ])
})

it('preserves function headings and links to L09', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M02', 'L02', language)
    const sections = organizeLessonMarkdown(original!.content)
    const zh = ['函数签名描述输入输出契约', '显式返回与尾表达式']
    const en = [
      'Function signatures express input and output contracts',
      'Explicit returns and tail expressions',
    ]
    for (const title of language === 'zh' ? zh : en) {
      const section = sections.find((entry) => entry.title === title)
      expect(section?.id).toBeTruthy()
      expect(section?.markdown).toContain('./m02-l09.md')
    }
    const route = resolveCourseLessonLink('./m02-l09.md', language)
    expect(route).toBe('#/courses/m02/l09')
    const lesson = await loadCourseLesson('M02', 'L09', language)
    expect(lesson?.published).toBe(true)
    expect(lesson?.exercises).toHaveLength(1)
    if (language === 'en') expect(lesson?.translationComplete).toBe(true)
  }
})
