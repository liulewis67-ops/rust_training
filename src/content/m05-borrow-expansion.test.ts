import { expect, it } from 'vitest'
import { courseModules, loadCourseLesson } from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'

it('orders reborrowing and disjoint access after NLL', () => {
  const module = courseModules.find((entry) => entry.id === 'M05')!
  expect(module.lessons.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L02',
    'L07',
    'L08',
    'L03',
    'L09',
    'L04',
    'L05',
    'L06',
  ])
  const lab = knowledgeRelations('M05', 'L05')
  expect(lab.prerequisites.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L02',
    'L07',
    'L08',
    'L03',
    'L09',
    'L04',
  ])
  const preview = knowledgeRelations('M03', 'L07')
  expect(
    [...preview.laterReading, ...preview.followUps].some(
      (lesson) => lesson.moduleId === 'M05' && lesson.id === 'L08',
    ),
  ).toBe(true)
})

it('publishes borrowing lessons and bilingual exercises', async () => {
  for (const language of ['zh', 'en'] as const) {
    const nll = await loadCourseLesson('M05', 'L02', language)
    for (const id of ['07', '08']) {
      expect(nll?.content).toContain(`./m05-l${id}.md`)
      const lesson = await loadCourseLesson('M05', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('connects text representation to the API lesson', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M05', 'L03', language)
    expect(original?.content).toContain('./m05-l09.md')
    const lesson = await loadCourseLesson('M05', 'L09', language)
    expect(lesson?.published).toBe(true)
    expect(lesson?.exercises).toHaveLength(1)
    if (language === 'en') expect(lesson?.translationComplete).toBe(true)
  }
})
