import { expect, it } from 'vitest'
import { courseModules, loadCourseLesson } from '../data/courseCatalog'
import { knowledgeRelations } from '../data/knowledgeRelations'

it('orders generic parameters and associated items before dispatch', () => {
  const module = courseModules.find((entry) => entry.id === 'M07')!
  expect(module.lessons.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L07',
    'L02',
    'L08',
    'L09',
    'L10',
    'L03',
    'L11',
    'L12',
    'L04',
    'L13',
    'L14',
    'L15',
    'L16',
    'L17',
    'L05',
    'L06',
  ])
  const lab = knowledgeRelations('M07', 'L05')
  expect(lab.prerequisites.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L07',
    'L02',
    'L08',
    'L09',
    'L10',
    'L03',
    'L11',
    'L12',
    'L04',
    'L13',
    'L14',
    'L15',
    'L16',
    'L17',
  ])
})

it('publishes the generic and associated-item lessons in both languages', async () => {
  for (const language of ['zh', 'en'] as const) {
    for (const [from, to] of [
      ['01', '07'],
      ['02', '08'],
    ]) {
      const original = await loadCourseLesson('M07', `L${from}`, language)
      expect(original?.content).toContain(`./m07-l${to}.md`)
      const lesson = await loadCourseLesson('M07', `L${to}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('loads coherence and the first double-digit lesson in both languages', async () => {
  for (const language of ['zh', 'en'] as const) {
    for (const [from, to] of [
      ['02', '09'],
      ['03', '10'],
    ]) {
      const original = await loadCourseLesson('M07', `L${from}`, language)
      expect(original?.content).toContain(`./m07-l${to}.md`)
      const lesson = await loadCourseLesson('M07', `L${to}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('publishes advanced object and lifetime lessons in both languages', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M07', 'L03', language)
    for (const id of ['11', '12']) {
      expect(original?.content).toContain(`./m07-l${id}.md`)
      const lesson = await loadCourseLesson('M07', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('publishes borrowed conversions and dereference rules in both languages', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M07', 'L04', language)
    for (const id of ['13', '14']) {
      expect(original?.content).toContain(`./m07-l${id}.md`)
      const lesson = await loadCourseLesson('M07', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('publishes comparison laws and owned conversions in both languages', async () => {
  for (const language of ['zh', 'en'] as const) {
    const original = await loadCourseLesson('M07', 'L13', language)
    for (const id of ['15', '16']) {
      expect(original?.content).toContain(`./m07-l${id}.md`)
      const lesson = await loadCourseLesson('M07', `L${id}`, language)
      expect(lesson?.published).toBe(true)
      expect(lesson?.exercises).toHaveLength(1)
      if (language === 'en') expect(lesson?.translationComplete).toBe(true)
    }
  }
})

it('publishes the common formatting and default contracts', async () => {
  for (const language of ['zh', 'en'] as const) {
    const conversion = await loadCourseLesson('M07', 'L04', language)
    expect(conversion?.content).toContain('./m07-l17.md')
    expect(conversion?.content).toContain('Infallible')
    expect(conversion?.content).toContain('m07_conflicting_conversion.rs')
    const lesson = await loadCourseLesson('M07', 'L17', language)
    expect(lesson?.published).toBe(true)
    expect(lesson?.exercises).toHaveLength(1)
    if (language === 'en') expect(lesson?.translationComplete).toBe(true)
  }
})
