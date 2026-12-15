import { expect, it } from 'vitest'
import { knowledgeRelations } from './knowledgeRelations'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'

function ids(lessons: { moduleId: string; id: string }[]) {
  return lessons.map((lesson) => `${lesson.moduleId}-${lesson.id}`)
}

it('links typed failure foundations before conversion and propagation', () => {
  const relations = knowledgeRelations('M07', 'L04')
  expect(ids(relations.prerequisites)).toContain('M03-L03')
  expect(ids(relations.followUps)).toContain('M09-L01')
  expect(ids(relations.practiceLessons)).toEqual(['M07-L05', 'M07-L06'])
})

it('links optional advanced dispatch reading without making it prerequisite', () => {
  const relations = knowledgeRelations('m07', 'l03')
  expect(ids(relations.laterReading)).toContain('M08-L04')
  expect(ids(relations.prerequisites)).not.toContain('M08-L04')
  expect(ids(relations.laterReading)).not.toContain('M11-L01')
})

it('connects labs to theory and only returns published non-self links', () => {
  expect(ids(knowledgeRelations('M08', 'L05').prerequisites)).toEqual([
    'M08-L01',
    'M08-L07',
    'M08-L08',
    'M08-L02',
    'M08-L09',
    'M08-L03',
    'M08-L10',
    'M08-L04',
    'M08-L11',
  ])
  const entries = [...knowledgeMap.nodes, ...knowledgeMap.practices]
  for (const entry of entries) {
    const [module, lesson] = entry.lessonId.split('-')
    const relations = knowledgeRelations(module, lesson)
    const linked = Object.values(relations).flat()
    expect(linked.every((target) => target.published)).toBe(true)
    expect(ids(linked)).not.toContain(entry.lessonId)
    expect(new Set(ids(linked)).size).toBe(linked.length)
  }
})
