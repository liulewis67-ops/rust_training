import type { JSX } from 'react'
import { knowledgeRelations } from '../data/knowledgeRelations'
import { lessonTitle } from '../data/courseText'
import { bookSectionLabel } from '../data/bookCatalog'
import { useLanguage } from '../features/preferences'

/** Keep prerequisite reading, optional previews and practice distinct. */
export function KnowledgeRelations({
  moduleId,
  lessonId,
}: {
  moduleId: string
  lessonId: string
}): JSX.Element | null {
  const { language, t } = useLanguage()
  const relations = knowledgeRelations(moduleId, lessonId)
  const groups = [
    {
      title: t('先读', 'Read first'),
      lessons: relations.prerequisites,
    },
    {
      title: t('接着读', 'Read next'),
      lessons: relations.followUps,
    },
    {
      title: t('预览内容的深入阅读', 'Further reading for previews'),
      lessons: relations.laterReading,
    },
    {
      title: t('章末实践', 'Chapter practice'),
      lessons: relations.practiceLessons,
    },
  ].filter((group) => group.lessons.length > 0)

  if (!groups.length) return null

  return (
    <details className="course-reader-support-master">
      <summary>
        <span>
          <strong>{t('相关章节', 'Related sections')}</strong>
          <small>
            {t(
              '可以先读前面的章节，或接着读后面的内容，阅读顺序不被锁住。',
              'You can reread earlier sections or continue to related ones. Reading order is not locked.',
            )}
          </small>
        </span>
      </summary>
      <nav
        className="course-reader-support-groups"
        aria-label={t('知识关联导航', 'Knowledge connections navigation')}
      >
        {groups.map((group) => (
          <div className="course-reader-support-group" key={group.title}>
            <h3>{group.title}</h3>
            <div className="course-reading-toc course-reading-toc-links">
              {group.lessons.map((lesson) => (
                <a
                  key={`${lesson.moduleId}-${lesson.id}`}
                  href={`#/courses/${lesson.moduleId.toLowerCase()}/${lesson.id.toLowerCase()}`}
                >
                  {bookSectionLabel(lesson.moduleId, lesson.id, language) ??
                    `${lesson.moduleId}-${lesson.id}`}{' '}
                  ·{' '}
                  {lessonTitle(
                    lesson.moduleId,
                    lesson.id,
                    language,
                    lesson.title,
                  )}
                </a>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </details>
  )
}
