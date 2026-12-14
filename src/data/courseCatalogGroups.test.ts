import { expect, it } from 'vitest'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import { courseModules } from './courseCatalog'
import { catalogLessonGroups, catalogLessonIds } from './courseCatalogGroups'

it('separates released theory and practice from roadmap slots', () => {
  const lessons = courseModules.flatMap((module) => module.lessons)
  const groups = catalogLessonGroups(lessons)
  expect(groups.theory).toHaveLength(knowledgeMap.nodes.length)
  expect(groups.practice).toHaveLength(knowledgeMap.practices.length)
  expect(groups.other).toHaveLength(0)
  expect(groups.planned.every((lesson) => !lesson.published)).toBe(true)
  expect(Object.values(groups).flat()).toHaveLength(lessons.length)
})

it('allows published modules to grow beyond six lessons without new slots', () => {
  expect(
    catalogLessonIds(
      'M01',
      ['M01-L01', 'M01-L07', 'M01-L12', 'M02-L01'],
      ['L01', 'L02', 'L03', 'L04', 'L05', 'L06'],
    ),
  ).toEqual(['L01', 'L07', 'L12'])
  expect(catalogLessonIds('M10', ['M10-L07'], ['L01'])).toEqual([
    'L01',
    'L07',
  ])
})

it('honors manifest order when stable IDs differ from teaching order', () => {
  const module = courseModules.find((entry) => entry.id === 'M02')!
  expect(module.lessons.map((lesson) => lesson.id)).toEqual([
    'L01',
    'L07',
    'L08',
    'L02',
    'L09',
    'L03',
    'L04',
    'L05',
    'L06',
  ])
})
