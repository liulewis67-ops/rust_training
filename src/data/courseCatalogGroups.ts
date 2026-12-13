import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import type { CourseLesson } from './courseCatalog'

const theoryIds = new Set(knowledgeMap.nodes.map((node) => node.lessonId))
const practiceIds = new Set(
  knowledgeMap.practices.map((practice) => practice.lessonId),
)
const auditedModules = new Set(
  [...theoryIds, ...practiceIds].map((id) => id.split('-')[0]),
)

/** Released IDs are authoritative; draft slots are only roadmap placeholders. */
export function catalogLessonIds(
  moduleId: string,
  releasedIds: readonly string[],
  plannedIds: readonly string[],
): string[] {
  const released = releasedIds
    .filter((id) => id.startsWith(`${moduleId}-`))
    .map((id) => id.split('-')[1])
  // The release manifest specifies pedagogical order, not numeric ID order.
  if (auditedModules.has(moduleId)) return [...new Set(released)]
  return [...new Set([...released, ...plannedIds])].sort()
}

export type CatalogLessonGroup = 'theory' | 'practice' | 'other' | 'planned'

/** Classification comes from the knowledge graph, not lesson-number heuristics. */
export function catalogLessonGroups(lessons: readonly CourseLesson[]) {
  const groups: Record<CatalogLessonGroup, CourseLesson[]> = {
    theory: [],
    practice: [],
    other: [],
    planned: [],
  }
  for (const lesson of lessons) {
    const id = `${lesson.moduleId}-${lesson.id}`
    const kind = !lesson.published
      ? 'planned'
      : theoryIds.has(id)
        ? 'theory'
        : practiceIds.has(id)
          ? 'practice'
          : 'other'
    groups[kind].push(lesson)
  }
  return groups
}
