import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import { findCourseLesson, type CourseLesson } from './courseCatalog'

/** Relations are semantic, not completion requirements or route ordering. */
export function knowledgeRelations(moduleId: string, lessonId: string) {
  const id = `${moduleId}-${lessonId}`.toUpperCase()
  const node = knowledgeMap.nodes.find((entry) => entry.lessonId === id)
  const practice = knowledgeMap.practices.find((entry) => entry.lessonId === id)
  const preview = knowledgeMap.knownGaps.find((entry) => entry.lessonId === id)

  function published(ids: string[]): CourseLesson[] {
    return [...new Set(ids)]
      .filter((target) => target !== id)
      .flatMap((target) => {
        const [module, lesson] = target.split('-')
        const entry = findCourseLesson(module, lesson)
        return entry?.published ? [entry] : []
      })
  }

  function fromNodes(ids: string[]): string[] {
    return knowledgeMap.nodes
      .filter((entry) => ids.includes(entry.id))
      .map((entry) => entry.lessonId)
  }

  const prerequisites = published(
    fromNodes(node?.prerequisites ?? practice?.prerequisites ?? []),
  )
  const followUps = published(
    node
      ? knowledgeMap.nodes
          .filter((entry) => entry.prerequisites.includes(node.id))
          .map((entry) => entry.lessonId)
      : [],
  )
  const practiceLessons = published(
    node
      ? knowledgeMap.practices
          .filter((entry) => entry.prerequisites.includes(node.id))
          .map((entry) => entry.lessonId)
      : [],
  )
  const followUpIds = new Set(
    followUps.map((entry) => `${entry.moduleId}-${entry.id}`),
  )
  const laterReading = published(fromNodes(preview?.reviewAfter ?? [])).filter(
    (entry) => !followUpIds.has(`${entry.moduleId}-${entry.id}`),
  )

  return { prerequisites, followUps, laterReading, practiceLessons }
}
