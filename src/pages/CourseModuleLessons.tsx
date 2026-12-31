import type { JSX } from 'react'
import { ArrowRight } from 'lucide-react'
import type { CourseModule } from '../data/courseCatalog'
import { catalogLessonGroups } from '../data/courseCatalogGroups'
import { lessonTitle } from '../data/courseText'
import { bookSectionLabel, isPublishedBookModule } from '../data/bookCatalog'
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
  const publishedBook = isPublishedBookModule(module.id)
  const groups = [
    { title: t('正文', 'Text'), lessons: grouped.theory },
    { title: t('章末实践', 'Chapter practice'), lessons: grouped.practice },
    {
      title: t('其他已出版内容', 'Other published pages'),
      lessons: grouped.other,
    },
    { title: t('尚未出版', 'Unpublished'), lessons: grouped.planned },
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
                        {publishedBook
                          ? (bookSectionLabel(module.id, lesson.id, language) ??
                            '')
                          : t('规划', 'Planned')}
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
                        {publishedBook
                          ? (bookSectionLabel(module.id, lesson.id, language) ??
                            '')
                          : t('规划', 'Planned')}
                      </span>
                      <strong>
                        {lessonTitle(
                          module.id,
                          lesson.id,
                          language,
                          lesson.title,
                        )}
                      </strong>
                      <small>{t('尚未出版', 'Unpublished')}</small>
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
