import publicManifest from '../../content/public-course-manifest.json'
import type { Language } from '../lib/language'

export const bookTitle = {
  zh: 'Rust 语言基础',
  en: 'Rust Language Fundamentals',
} as const

export const bookParts = [
  {
    id: 'P1',
    number: 1,
    title: { zh: '语言基础', en: 'Language fundamentals' },
    chapters: ['M01', 'M02', 'M03'],
  },
  {
    id: 'P2',
    number: 2,
    title: { zh: '所有权与内存', en: 'Ownership and memory' },
    chapters: ['M04', 'M05', 'M06'],
  },
  {
    id: 'P3',
    number: 3,
    title: { zh: '类型、标准库与错误', en: 'Types, the standard library, and errors' },
    chapters: ['M07', 'M08', 'M09'],
  },
] as const

const chapterTitles: Record<string, { zh: string; en: string }> = {
  M01: { zh: '起步与开发循环', en: 'Getting started and the development loop' },
  M02: { zh: '值、函数与控制流', en: 'Values, functions, and control flow' },
  M03: { zh: '数据、模式与模块', en: 'Data, patterns, and modules' },
  M04: { zh: '所有权', en: 'Ownership' },
  M05: { zh: '借用与文本', en: 'Borrowing and text' },
  M06: { zh: '生命周期', en: 'Lifetimes' },
  M07: { zh: 'Trait 与泛型', en: 'Traits and generics' },
  M08: { zh: '集合、闭包与迭代', en: 'Collections, closures, and iteration' },
  M09: { zh: '错误', en: 'Errors' },
}

const publishedIds = publicManifest.markdown_lessons

/** Published M01–M09 form the current book; later modules stay unpublished. */
export function isPublishedBookModule(moduleId: string): boolean {
  return /^M0[1-9]$/.test(moduleId)
}

export function chapterNumber(moduleId: string): number | undefined {
  const number = Number(moduleId.slice(1))
  return number >= 1 && number <= 9 ? number : undefined
}

export function partForModule(moduleId: string) {
  return bookParts.find((part) =>
    (part.chapters as readonly string[]).includes(moduleId),
  )
}

export function chapterTitle(
  moduleId: string,
  language: Language,
  fallback: string,
): string {
  return chapterTitles[moduleId]?.[language] ?? fallback
}

/** Section numbers follow the published reading order, not stable lesson IDs. */
export function sectionNumber(
  moduleId: string,
  lessonId: string,
): string | undefined {
  const chapter = chapterNumber(moduleId)
  if (!chapter) return undefined
  const ids = publishedIds.filter((id) => id.startsWith(`${moduleId}-`))
  const index = ids.indexOf(`${moduleId}-${lessonId}`)
  if (index < 0) return undefined
  return `${chapter}.${index + 1}`
}

export function bookSectionLabel(
  moduleId: string,
  lessonId: string,
  language: Language,
): string | undefined {
  const section = sectionNumber(moduleId, lessonId)
  if (!section) return undefined
  return language === 'zh' ? `第 ${section} 节` : `Section ${section}`
}

export function bookChapterLabel(
  moduleId: string,
  language: Language,
): string | undefined {
  const chapter = chapterNumber(moduleId)
  if (!chapter) return undefined
  return language === 'zh' ? `第 ${chapter} 章` : `Chapter ${chapter}`
}

export function publishedBookStats() {
  return {
    parts: bookParts.length,
    chapters: bookParts.reduce((total, part) => total + part.chapters.length, 0),
    sections: publishedIds.length,
  }
}
