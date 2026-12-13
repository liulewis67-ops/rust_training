import type { JSX } from 'react'
import { ArrowRight } from 'lucide-react'
import type { CourseModule } from '../data/courseCatalog'
import { catalogLessonGroups } from '../data/courseCatalogGroups'
import { lessonTitle } from '../data/courseText'
import type { Route } from '../app/router'
import { useLanguage } from '../features/preferences'

export function CourseModuleLessons({
  module,
  onNavigate,
}: {
  module: CourseModule
  onNavigate: (route: Route) => void
}): JSX.Element {
  const { language, t } = useLanguage()
  const grouped = catalogLessonGroups(module.lessons)
  const groups = [
    { title: t('知识正文', 'Theory'), lessons: grouped.theory },
    { title: t('综合实践', 'Integrated practice'), lessons: grouped.practice },
    {
      title: t('其他已发布课程', 'Other published lessons'),
      lessons: grouped.other,
    },
    { title: t('规划课节', 'Planned lessons'), lessons: grouped.planned },
  ]

  return (
    <>
      {groups
        .filter((group) => group.lessons.length > 0)
        .map((group) => (
          <section className="course-module-lesson-group" key={group.title}>
            <h3>{group.title}</h3>
            <ol className="course-lesson-list">
              {group.lessons.map((lesson) => (
                <li key={lesson.id}>
                  {lesson.published ? (
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          page: 'course-lesson',
                          moduleId: module.id,
                          lessonId: lesson.id,
                        })
                      }
                    >
                      <span>
                        {module.id}-{lesson.id}
                      </span>
                      <strong>
                        {lessonTitle(
                          module.id,
                          lesson.id,
                          language,
                          lesson.title,
                        )}
                      </strong>
                      <ArrowRight size={13} aria-hidden="true" />
                    </button>
                  ) : (
                    <span className="course-lesson-unavailable">
                      <span>
                        {module.id}-{lesson.id}
                      </span>
                      <strong>
                        {lessonTitle(
                          module.id,
                          lesson.id,
                          language,
                          lesson.title,
                        )}
                      </strong>
                      <small>{t('课程准备中', 'In preparation')}</small>
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </section>
        ))}
    </>
  )
}
