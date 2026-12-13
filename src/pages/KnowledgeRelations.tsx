import type { JSX } from 'react'
import { knowledgeRelations } from '../data/knowledgeRelations'
import { lessonTitle } from '../data/courseText'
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
      title: t('先修知识', 'Prerequisite knowledge'),
      lessons: relations.prerequisites,
    },
    {
      title: t('后续知识', 'Dependent knowledge'),
      lessons: relations.followUps,
    },
    {
      title: t('预览内容的深入阅读', 'Further reading for previews'),
      lessons: relations.laterReading,
    },
    {
      title: t('综合实践', 'Integrated practice'),
      lessons: relations.practiceLessons,
    },
  ].filter((group) => group.lessons.length > 0)

  if (!groups.length) return null

  return (
    <details className="course-reader-support-master">
      <summary>
        <span>
          <strong>{t('知识关联', 'Knowledge connections')}</strong>
          <small>
            {t(
              '按需复习先修知识，或继续阅读关联章节，不限制学习顺序。',
              'Review prerequisites or explore related lessons without locking your learning order.',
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
                  {lesson.moduleId}-{lesson.id} ·{' '}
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
