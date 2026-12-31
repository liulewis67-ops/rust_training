import { expect, it } from 'vitest'
import publicManifest from '../../content/public-course-manifest.json'
import {
  bookParts,
  chapterNumber,
  isPublishedBookModule,
  publishedBookStats,
  sectionNumber,
} from './bookCatalog'

it('numbers published sections in manifest reading order', () => {
  expect(publishedBookStats()).toEqual({
    parts: 3,
    chapters: 9,
    sections: publicManifest.markdown_lessons.length,
  })
  expect(sectionNumber('M01', 'L01')).toBe('1.1')
  expect(sectionNumber('M02', 'L01')).toBe('2.1')
  expect(sectionNumber('M02', 'L07')).toBe('2.2')
  expect(sectionNumber('M02', 'L02')).toBe('2.4')
  expect(sectionNumber('M09', 'L07')).toBe('9.1')
  expect(sectionNumber('M09', 'L06')).toBe('9.7')
  expect(chapterNumber('M04')).toBe(4)
  expect(isPublishedBookModule('M09')).toBe(true)
  expect(isPublishedBookModule('M10')).toBe(false)
  expect(bookParts[1].chapters).toEqual(['M04', 'M05', 'M06'])
})
