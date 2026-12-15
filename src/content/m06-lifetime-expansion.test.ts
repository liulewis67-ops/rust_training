import { expect, it } from 'vitest'
import { courseModules, loadCourseLesson } from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'

it('orders lifetime bounds and variance after elision', () => {
  const module = courseModules.find((entry) => entry.id === 'M06')!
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
  const lab = knowledgeRelations('M06', 'L05')
  expect(lab.prerequisites.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L02',
    'L07',
    'L08',
    'L03',
    'L04',
  ])
})

it('publishes lifetime lessons and bilingual exercises', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M06', 'L02', language)
    for (const id of ['07', '08']) {
      expect(original?.content).toContain(`./m06-l${id}.md`)
      const lesson = await loadCourseLesson('M06', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})
