import { expect, it } from 'vitest'
import { searchLessons } from './searchIndex'

// The public index should find Chinese text, Rust error codes, and published book sections.
it('finds published book sections for Chinese, E0382, and ownership queries', async () => {
  expect(
    (await searchLessons('借用')).some((result) =>
      result.href.startsWith('#/courses/'),
    ),
  ).toBe(true)
  expect(
    (await searchLessons('E0382')).some((result) =>
      result.id.startsWith('M04-'),
    ),
  ).toBe(true)
  expect(
    (await searchLessons('所有权')).some((result) =>
      result.href.startsWith('#/courses/m04/'),
    ),
  ).toBe(true)
})

// No-result queries return an empty collection that the page can pair with recovery links.
it('returns an empty list when no public section matches', async () => {
  expect(await searchLessons('no-such-rust-topic')).toEqual([])
})

it('indexes newly released M03 lesson text after lazy loading', async () => {
  const result = (await searchLessons('AlertStatus')).find(
    (lesson) => lesson.id === 'M03-L06',
  )

  expect(result?.href).toBe('#/courses/m03/l06')
})

it('indexes newly released M04 ownership lessons after lazy loading', async () => {
  const result = (await searchLessons('ResourceLease')).find(
    (lesson) => lesson.id === 'M04-L01',
  )

  expect(result?.href).toBe('#/courses/m04/l01')
  expect(result?.section).toMatch(/第 4 章/)
  expect(result?.section).not.toMatch(/M04/)
})

it('indexes newly released M05 borrowing lessons after lazy loading', async () => {
  const result = (await searchLessons('split_whitespace')).find(
    (lesson) => lesson.id === 'M05-L03',
  )

  expect(result?.href).toBe('#/courses/m05/l03')
})

it('indexes newly released M06 lifetime lessons after lazy loading', async () => {
  const result = (await searchLessons('Cow::Borrowed')).find(
    (lesson) => lesson.id === 'M06-L06',
  )

  expect(result?.href).toBe('#/courses/m06/l06')
})

it('indexes newly released M07 trait lessons after lazy loading', async () => {
  const result = (await searchLessons('EntryParser')).find(
    (lesson) => lesson.id === 'M07-L05',
  )

  expect(result?.href).toBe('#/courses/m07/l05')
})

it('indexes M08–M09 practice while hiding later modules', async () => {
  const results = await searchLessons('iter_mut')
  expect(results.some((result) => result.id === 'M08-L03')).toBe(true)
  expect(
    (await searchLessons('ConfigErrorKind')).some(
      (result) => result.id === 'M09-L05',
    ),
  ).toBe(true)
  expect(
    (await searchLessons('JoinError')).some(
      (result) => result.id === 'M14-L01',
    ),
  ).toBe(false)
})

// Ranking prefers exact lesson titles and result fields never expose answer payloads.
it('ranks the matching title and returns only navigation-safe result data', async () => {
  const results = await searchLessons('ResourceLease')

  expect(results[0]?.id).toBe('M04-L01')
  expect(results[0]?.href).toBe('#/courses/m04/l01')
  expect(JSON.stringify(results)).not.toContain('referenceAnswer')
  expect(JSON.stringify(results)).not.toContain('correctAnswer')
})

// Search stays inside the published book and does not revive prototype or pack pages.
it('indexes published book pages without prototype or private identifiers', async () => {
  const results = await searchLessons('切片')
  expect(results.some((result) => result.href.startsWith('#/courses/'))).toBe(
    true,
  )
  expect(results.some((result) => result.href.startsWith('#/lesson/'))).toBe(
    false,
  )
  expect(
    results.some((result) => result.id === 'borrowed-text-first-token'),
  ).toBe(false)
  expect(await searchLessons('borrowed-text-hidden-check')).toEqual([])
})
