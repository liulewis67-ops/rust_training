import { describe, expect, it } from 'vitest'
import l01 from '../../content/releases/m01-l01.md?raw'
import l02 from '../../content/releases/m01-l02.md?raw'
import l03 from '../../content/releases/m01-l03.md?raw'
import l04 from '../../content/releases/m01-l04.md?raw'
import l05 from '../../content/releases/m01-l05.md?raw'
import l06 from '../../content/releases/m01-l06.md?raw'

const lessons = [l01, l02, l03, l04, l05, l06]

describe('Chapter 1 book sections', () => {
  it('keeps sources and closed fences', () => {
    lessons.forEach((lesson) => {
      expect(lesson).toMatch(/^# (?!M01-L)/)
      expect(lesson).toMatch(/^## 来源$/m)
      expect((lesson.match(/^```/gm) ?? []).length % 2).toBe(0)
    })
  })

  it('keeps chapter practice hints and solutions behind disclosures', () => {
    ;[l05, l06].forEach((lesson) => {
      const hints = lesson.indexOf('\n## 分层提示\n')
      const answers = lesson.indexOf('\n## 参考实现\n')
      expect(hints).toBeGreaterThan(0)
      expect(answers).toBeGreaterThan(hints)
      expect(lesson).toMatch(/^## 自查清单$/m)
      expect(lesson).toMatch(/^# 本章(实践|检查)：/)
    })
  })
})
