import type { JSX } from 'react'
import { ArrowRight, BookOpen } from 'lucide-react'
import { courseModules } from '../data/courseCatalog'
import type { Route } from '../app/router'
import { moduleText } from '../data/courseText'
import { catalogLessonGroups } from '../data/courseCatalogGroups'
import {
  bookParts,
  bookTitle,
  chapterTitle,
  publishedBookStats,
} from '../data/bookCatalog'
import type { Progress } from '../features/learning'
import { CourseModuleLessons } from './CourseModuleLessons'
import { useLanguage } from '../features/preferences'

/** Open the published book as the site itself: title, contents, and reading order. */
export function TrackPage({
  onNavigate,
  progress,
}: {
  onNavigate: (route: Route) => void
  progress: Progress
}): JSX.Element {
  const { language, t } = useLanguage()
  const publishedLessons = courseModules.flatMap((module) =>
    module.lessons
      .filter((lesson) => lesson.published)
      .map((lesson) => ({ ...lesson })),
  )
  const groups = catalogLessonGroups(publishedLessons)
  const stats = publishedBookStats()
  const nextLesson =
    publishedLessons.find(
      (lesson) =>
        !progress.completed.includes(`${lesson.moduleId}-${lesson.id}`),
    ) ?? publishedLessons[0]
  const hasStarted = publishedLessons.some((lesson) =>
    progress.completed.includes(`${lesson.moduleId}-${lesson.id}`),
  )

  /** Open the next unread section, or the first section when the book is new. */
  function openNextLesson(): void {
    if (!nextLesson) return
    onNavigate({
      page: 'course-lesson',
      moduleId: nextLesson.moduleId,
      lessonId: nextLesson.id,
    })
  }

  return (
    <article className="track-page course-catalog-page">
      <header className="track-heading">
        <p className="home-eyebrow">CONTENTS · RUST LANGUAGE FUNDAMENTALS</p>
        <h1>{t(bookTitle.zh, bookTitle.en)}</h1>
        <p>
          {t(
            '按篇、章、节阅读。练习和章末实践在各节末尾，代码在本地完成。',
            'Read by part, chapter, and section. Exercises and chapter practice sit at the end of each section; code runs locally.',
          )}
        </p>
        <div className="track-meta">
          <span>
            <BookOpen size={14} />{' '}
            {t(`${stats.parts} 篇`, `${stats.parts} parts`)}
          </span>
          <span>{t(`${stats.chapters} 章`, `${stats.chapters} chapters`)}</span>
          <span>
            {t(
              `${groups.theory.length} 节正文`,
              `${groups.theory.length} sections`,
            )}
          </span>
          <span>
            {t(
              `${groups.practice.length} 节章末实践`,
              `${groups.practice.length} chapter practices`,
            )}
          </span>
        </div>
        {nextLesson && (
          <button className="primary-button home-cta" onClick={openNextLesson}>
            {hasStarted
              ? t('继续阅读', 'Continue reading')
              : t('开始阅读', 'Start reading')}{' '}
            <ArrowRight size={15} />
          </button>
        )}
      </header>

      <ol className="track-phase-list course-phase-list">
        {bookParts.map((part) => {
          const modules = courseModules.filter((module) =>
            (part.chapters as readonly string[]).includes(module.id),
          )
          return (
            <li className="track-phase course-phase" key={part.id}>
              <div className="phase-marker" aria-hidden="true">
                {String(part.number).padStart(2, '0')}
              </div>
              <section className="phase-content">
                <div className="phase-title-row">
                  <div>
                    <span className="phase-code">
                      {t(`第 ${part.number} 篇`, `Part ${part.number}`)}
                    </span>
                    <h2>{part.title[language]}</h2>
                  </div>
                </div>
                <div className="course-module-list">
                  {modules.map((module) => (
                    <details className="course-module" key={module.id} open>
                      <summary>
                        <span className="course-module-id">
                          {t(
                            `第 ${Number(module.id.slice(1))} 章`,
                            `Ch. ${Number(module.id.slice(1))}`,
                          )}
                        </span>
                        <span className="course-module-title">
                          <strong>
                            {chapterTitle(
                              module.id,
                              language,
                              moduleText(
                                module.id,
                                language,
                                'title',
                                module.title,
                              ),
                            )}
                          </strong>
                          <small>
                            {moduleText(
                              module.id,
                              language,
                              'outcome',
                              module.outcome,
                            )}
                          </small>
                        </span>
                        <span className="course-module-count">
                          {t(
                            `${module.lessons.length} 节`,
                            `${module.lessons.length} sections`,
                          )}
                        </span>
                      </summary>
                      <CourseModuleLessons
                        module={module}
                        onNavigate={onNavigate}
                      />
                    </details>
                  ))}
                </div>
              </section>
            </li>
          )
        })}
      </ol>
    </article>
  )
}
