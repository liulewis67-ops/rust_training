import {
  courseModules,
  loadAllPublishedCourseLessons,
} from '../../data/courseCatalog'
import {
  bookChapterLabel,
  bookSectionLabel,
  chapterTitle,
} from '../../data/bookCatalog'
import { lessonTitle } from '../../data/courseText'
import type { Language } from '../preferences'

interface SearchDocument {
  id: string
  title: string
  section: string
  href: string
  body: string[]
  aliases: string[]
}

export interface SearchResult {
  id: string
  title: string
  section: string
  href: string
  excerpt: string
}

/** Normalize Unicode width and case so Chinese, Latin terms, and error codes compare consistently. */
function normalizeQuery(value: string): string {
  return value.normalize('NFKC').trim().toLocaleLowerCase('zh-CN')
}

/** Strip markdown markers so search snippets read as book text. */
function plainText(value: string): string {
  return value
    .replace(/```[\s\S]*?(```|$)/g, ' ')
    .replace(/~~~[\s\S]*?(~~~|$)/g, ' ')
    .replace(/[#>*_`~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Build the searchable set from the published book only. */
async function createSearchDocuments(
  language: Language,
): Promise<SearchDocument[]> {
  return (await loadAllPublishedCourseLessons(language)).map((lesson) => {
    const module = courseModules.find((entry) => entry.id === lesson.moduleId)!
    const chapter = bookChapterLabel(module.id, language) ?? module.id
    const section =
      bookSectionLabel(module.id, lesson.id, language) ?? lesson.id
    const title = chapterTitle(module.id, language, module.title)
    return {
      id: `${lesson.moduleId}-${lesson.id}`,
      title: lessonTitle(module.id, lesson.id, language, lesson.title),
      section: `${chapter} · ${section} · ${title}`,
      href: `#/courses/${module.id.toLowerCase()}/${lesson.id.toLowerCase()}`,
      body: [lesson.content, ...lesson.exercises].filter(Boolean),
      aliases: [
        lessonTitle(
          module.id,
          lesson.id,
          language === 'en' ? 'zh' : 'en',
          lesson.title,
        ),
      ],
    }
  })
}

const searchDocumentsPromises = new Map<Language, Promise<SearchDocument[]>>()

/** Find published book sections by title, body, Rust terms, and compiler error codes. */
export async function searchLessons(
  query: string,
  language: Language = 'zh',
): Promise<SearchResult[]> {
  const normalized = normalizeQuery(query)
  if (!normalized) return []

  if (!searchDocumentsPromises.has(language))
    searchDocumentsPromises.set(language, createSearchDocuments(language))
  const searchDocuments = await searchDocumentsPromises.get(language)!

  return searchDocuments
    .map((document) => {
      const titleMatch = normalizeQuery(document.title).includes(normalized)
      const aliasMatch = document.aliases.some((alias) =>
        normalizeQuery(alias).includes(normalized),
      )
      const matchingBody = document.body.find((part) =>
        normalizeQuery(part).includes(normalized),
      )
      if (!titleMatch && !aliasMatch && !matchingBody) return undefined

      const matchOffset = matchingBody
        ? normalizeQuery(matchingBody).indexOf(normalized)
        : -1
      const matchingExcerpt = matchingBody
        ? matchingBody.slice(Math.max(0, matchOffset - 48))
        : document.title
      return {
        result: {
          id: document.id,
          title: document.title,
          section: document.section,
          href: document.href,
          excerpt: plainText(matchingExcerpt).slice(0, 180),
        },
        rank: titleMatch ? 0 : aliasMatch ? 1 : 2,
      }
    })
    .filter((match): match is { result: SearchResult; rank: number } =>
      Boolean(match),
    )
    .sort(
      (left, right) =>
        left.rank - right.rank ||
        left.result.title.localeCompare(right.result.title, 'zh-CN'),
    )
    .map((match) => match.result)
}
