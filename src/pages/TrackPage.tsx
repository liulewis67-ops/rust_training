import type { JSX } from 'react'
import { ArrowLeft, ArrowRight, BookOpen } from 'lucide-react'
import { courseModules, coursePhases } from '../data/courseCatalog'
import { learningTrack } from '../data/learningTrack'
import { getPublicCourse, listPublicCourseLessons } from '../data/publicCourse'
import type { Route } from '../app/router'
import { moduleText, phaseText } from '../data/courseText'
import { catalogLessonGroups } from '../data/courseCatalogGroups'
import { CourseModuleLessons } from './CourseModuleLessons'
import { useLanguage } from '../features/preferences'

/** Browse every phase, module, and lesson in the authored Rust learning track. */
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
        <p className="home-eyebrow">COURSE CATALOG · RUST BACKEND</p>
        <h1>{t(learningTrack.title, 'Rust Backend Engineer Path')}</h1>
        <p>
          {t(
            '按知识领域浏览已发布理论与综合实践；尚未发布的进阶课节只作为路线规划展示。',
            'Browse published theory and integrated practice by knowledge area. Unpublished advanced lessons are shown only as roadmap plans.',
          )}
        </p>
        <div className="track-meta">
          <span>
            <BookOpen size={14} /> {t('8 个学习阶段', '8 learning phases')}
          </span>
          <span>{t('24 个模块', '24 modules')}</span>
          <span>
            {t(
              `${groups.theory.length} 节理论`,
              `${groups.theory.length} theory lessons`,
            )}
          </span>
          <span>
            {t(
              `${groups.practice.length} 节实践`,
              `${groups.practice.length} practice lessons`,
            )}
          </span>
        </div>
      </header>

      <section
        className="published-course-section"
        aria-labelledby="published-course-title"
      >
        <div>
          <p className="home-eyebrow">PUBLISHED COURSE</p>
          <h2 id="published-course-title">
            {t('已发布课件', 'Published course pack')}
          </h2>
          <p>
            {t(
              '只有明确列入公开清单的课节会出现在这里。',
              'Only lessons explicitly listed in the public manifest appear here.',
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
              '首批 Markdown 课程仍在准备中。',
              'The first Markdown lessons are still in preparation.',
            )}
          </p>
        )}
      </section>

      <ol className="track-phase-list course-phase-list">
        {coursePhases.map((phase, index) => {
          const modules = courseModules.filter(
            (module) => module.phaseId === phase.id,
          )
          return (
            <li className="track-phase course-phase" key={phase.id}>
              <div className="phase-marker" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </div>
              <section className="phase-content">
                <div className="phase-title-row">
                  <div>
                    <span className="phase-code">
                      {phase.id} · {phase.moduleRange}
                    </span>
                    <h2>
                      {phaseText(phase.id, language, 'title', phase.title)}
                    </h2>
                  </div>
                  <span className="phase-duration">
                    {t(`约 ${phase.hours} 小时`, `About ${phase.hours} hours`)}
                  </span>
                </div>
                <p>{phaseText(phase.id, language, 'outcome', phase.outcome)}</p>
                <div className="course-module-list">
                  {modules.map((module) => (
                    <details className="course-module" key={module.id}>
                      <summary>
                        <span className="course-module-id">{module.id}</span>
                        <span className="course-module-title">
                          <strong>
                            {moduleText(
                              module.id,
                              language,
                              'title',
                              module.title,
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
                            `${module.lessons.length} lessons`,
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
