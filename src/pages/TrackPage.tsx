import type { JSX } from 'react'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { courseModules } from '../data/courseCatalog'
import { getPublicCourse, listPublicCourseLessons } from '../data/publicCourse'
import type { Route } from '../app/router'
import { moduleText } from '../data/courseText'
import { catalogLessonGroups } from '../data/courseCatalogGroups'
import {
  bookParts,
  bookTitle,
  chapterTitle,
  isPublishedBookModule,
  publishedBookStats,
} from '../data/bookCatalog'
import { CourseModuleLessons } from './CourseModuleLessons'
import { useLanguage } from '../features/preferences'

/** Browse the published book and the unpublished later volumes. */
export function TrackPage({
  onNavigate,
}: {
  onNavigate: (route: Route) => void
}): JSX.Element {
  const { language, t } = useLanguage()
  const publishedCourse = getPublicCourse(language)
  const publishedLessons = listPublicCourseLessons(language)
  const groups = catalogLessonGroups(
    courseModules.flatMap((module) => module.lessons),
  )
  const stats = publishedBookStats()
  const laterModules = courseModules.filter(
    (module) => !isPublishedBookModule(module.id),
  )

  /** Return to the platform home page. */
  function goHome(): void {
    onNavigate({ page: 'home' })
  }

  return (
    <article className="track-page course-catalog-page">
      <button className="text-button track-back" onClick={goHome}>
        <ArrowLeft size={13} /> {t('首页', 'Home')}
      </button>
      <header className="track-heading">
        <p className="home-eyebrow">CONTENTS · RUST LANGUAGE FUNDAMENTALS</p>
        <h1>{t(bookTitle.zh, bookTitle.en)}</h1>
        <p>
          {t(
            '按篇、章、节阅读已出版正文。尚未写成的后续卷只作为规划展示。',
            'Read the published book by part, chapter, and section. Later volumes appear only as plans.',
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
      </header>

      <section
        className="published-course-section"
        aria-labelledby="published-course-title"
      >
        <div>
          <p className="home-eyebrow">SUPPLEMENT</p>
          <h2 id="published-course-title">
            {t('附录练习', 'Supplementary exercises')}
          </h2>
          <p>
            {t(
              '只有明确列入公开清单的专题会出现在这里。',
              'Only pieces explicitly listed in the public manifest appear here.',
            )}
          </p>
        </div>
        {publishedLessons.length > 0 ? (
          <ol>
            {publishedLessons.map((lesson) => (
              <li key={lesson.id}>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      page: 'public-course-lesson',
                      lessonId: lesson.id,
                    })
                  }
                >
                  <span>{publishedCourse.title}</span>
                  <strong>{lesson.title}</strong>
                  <ArrowRight size={13} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        ) : (
          <p>
            {t(
              '附录练习仍在准备中。',
              'Supplementary exercises are still in preparation.',
            )}
          </p>
        )}
      </section>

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

      <section
        className="published-course-section"
        aria-labelledby="later-volumes-title"
      >
        <div>
          <p className="home-eyebrow">LATER VOLUMES</p>
          <h2 id="later-volumes-title">{t('后续卷规划', 'Later volumes')}</h2>
          <p>
            {t(
              '这些主题尚未写成可阅读正文，不能当作已经出版的章节。',
              'These topics are not yet written as readable chapters.',
            )}
          </p>
        </div>
        <div className="course-module-list">
          {laterModules.map((module) => (
            <details className="course-module" key={module.id}>
              <summary>
                <span className="course-module-id">{module.id}</span>
                <span className="course-module-title">
                  <strong>
                    {moduleText(module.id, language, 'title', module.title)}
                  </strong>
                  <small>
                    {moduleText(module.id, language, 'outcome', module.outcome)}
                  </small>
                </span>
                <span className="course-module-count">
                  {t('尚未出版', 'Unpublished')}
                </span>
              </summary>
              <CourseModuleLessons module={module} onNavigate={onNavigate} />
            </details>
          ))}
        </div>
      </section>
    </article>
  )
}
