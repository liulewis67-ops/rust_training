import { describe, expect, it } from 'vitest'
import l01 from '../../content/releases/m05-l01.md?raw'
import l02 from '../../content/releases/m05-l02.md?raw'
import l03 from '../../content/releases/m05-l03.md?raw'
import l04 from '../../content/releases/m05-l04.md?raw'
import l05 from '../../content/releases/m05-l05.md?raw'
import l06 from '../../content/releases/m05-l06.md?raw'

const lessons = [l01, l02, l03, l04, l05, l06]

describe('Chapter 5 book sections', () => {
  it('keeps sources and closed fences', () => {
    lessons.forEach((lesson) => {
      expect(lesson).toMatch(/^# (?!M05-L)/)
      expect(lesson).toMatch(/^## 来源$/m)
      const fences = lesson.match(/^(```|~~~)/gm) ?? []
      expect(fences.length % 2).toBe(0)
    })
  })

  it('keeps both labs self-checkable without exposing solutions', () => {
    ;[l05, l06].forEach((lesson) => {
      expect(lesson).toMatch(/^## 分层提示$/m)
      expect(lesson).toMatch(/^## 参考实现$/m)
      expect(lesson).toMatch(/^## 自查清单$/m)
    })
  })
})
