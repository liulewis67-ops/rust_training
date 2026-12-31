import { describe, expect, it } from 'vitest'
import l01 from '../../content/releases/m03-l01.md?raw'
import l02 from '../../content/releases/m03-l02.md?raw'
import l03 from '../../content/releases/m03-l03.md?raw'
import l04 from '../../content/releases/m03-l04.md?raw'
import l05 from '../../content/releases/m03-l05.md?raw'
import l06 from '../../content/releases/m03-l06.md?raw'

const lessons = [l01, l02, l03, l04, l05, l06]

describe('Chapter 3 book sections', () => {
  it('keeps sources and closed fences', () => {
    lessons.forEach((lesson) => {
      expect(lesson).toMatch(/^# (?!M03-L)/)
      expect(lesson).toMatch(/^## 来源$/m)
      expect((lesson.match(/^```/gm) ?? []).length % 2).toBe(0)
    })
  })

  it('keeps lab hints and full solutions behind disclosure titles', () => {
    ;[l05, l06].forEach((lesson) => {
      expect(lesson).toMatch(/^## 分层提示$/m)
      expect(lesson).toMatch(/^## (?:公开)?参考实现$/m)
      expect(lesson).toMatch(/^## 自查清单$/m)
    })
  })
})
