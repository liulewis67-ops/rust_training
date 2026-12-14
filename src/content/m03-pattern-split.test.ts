import { expect, it } from 'vitest'
import { courseModules, loadCourseLesson } from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'
import { organizeLessonMarkdown } from '../features/reading/lessonStructure'

it('orders pattern syntax and control flow before Option and Result', () => {
  const module = courseModules.find((entry) => entry.id === 'M03')!
  expect(module.lessons.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L02',
    'L07',
    'L08',
    'L03',
    'L04',
    'L05',
    'L06',
  ])
  const relations = knowledgeRelations('M03', 'L03')
  expect(relations.prerequisites.map((lesson) => lesson.id)).toContain('L08')
  const lab = knowledgeRelations('M03', 'L05')
  expect(lab.prerequisites.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L02',
    'L07',
    'L08',
    'L03',
    'L04',
  ])
})

it('preserves the enum heading and publishes both pattern lessons', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M03', 'L02', language)
    const sections = organizeLessonMarkdown(original!.content)
    const heading =
      language === 'zh'
        ? '模式绑定、守卫与简洁匹配'
        : 'Pattern bindings, guards and concise matching'
    const section = sections.find((entry) => entry.title === heading)
    expect(section?.id).toBeTruthy()
    for (const id of ['07', '08']) {
      expect(section?.markdown).toContain(`./m03-l${id}.md`)
      const lesson = await loadCourseLesson('M03', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})
