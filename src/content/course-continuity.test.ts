import { describe, expect, it } from 'vitest'
import curriculum from '../../content/course-continuity.json'
import {
  findContinuity,
  locateContinuity,
  adjacentContinuity,
} from '../data/learningContinuity'

const pilotChinese = import.meta.glob<string>(
  '../../content/releases/m01-l0?.md',
  { query: '?raw', import: 'default', eager: true },
)
const pilotEnglish = import.meta.glob<string>(
  '../../content/releases/en/m01-l0?.md',
  { query: '?raw', import: 'default', eager: true },
)

describe('Coherent, bilingual engineering lesson dependencies', () => {
  it('preserves the original 54 engineering continuity steps', () => {
    expect(curriculum.modules).toHaveLength(9)
    const ids = curriculum.modules.flatMap((m) => m.steps.map((s) => s.id))
    expect(ids).toHaveLength(54)
    expect(new Set(ids).size).toBe(54)
    for (const module of curriculum.modules) {
      expect(module.steps).toHaveLength(6)
      expect(module.goal.zh.length).toBeGreaterThan(6)
      expect(module.goal.en.length).toBeGreaterThan(6)
      for (const step of module.steps) {
        for (const field of [
          step.label,
          step.problem,
          step.decision,
          step.artifact,
          step.evidence,
        ]) {
          expect(field.zh.trim().length).toBeGreaterThan(3)
          expect(field.en.trim().length).toBeGreaterThan(4)
        }
        expect(locateContinuity(module.id, step.id.slice(-3))?.step.id).toBe(
          step.id,
        )
      }
    }
    expect(findContinuity('M10')).toBeUndefined()
  })

  it('connects the final artifact of one module to the next module', () => {
    const last = adjacentContinuity('M01', 'L06')
    expect(last.previous?.id).toBe('M01-L05')
    expect(last.next?.id).toBe('M02-L01')
    expect(adjacentContinuity('M09', 'L06').next).toBeUndefined()
    expect(adjacentContinuity('M01', 'L01').previous).toBeUndefined()
  })

  it.each(['m01-l05', 'm01-l06'])(
    '%s keeps chapter practice contracts without classroom bridges',
    (id) => {
      const zh = pilotChinese[`../../content/releases/${id}.md`]
      const en = pilotEnglish[`../../content/releases/en/${id}.md`]
      expect(zh).toMatch(/^# 本章(实践|检查)：/)
      expect(en).toMatch(/^# Chapter (practice|check):/i)
      expect(zh).not.toMatch(/^## 工程推进：/m)
      expect(en).not.toMatch(/^## Engineering thread:/m)
      expect(zh).toMatch(/\.zip|content\/samples\//)
      expect(en).toMatch(/\.zip|content\/samples\//)
      expect(zh).toMatch(/^## (?:公开)?参考实现$/m)
      expect(en).toMatch(/^## Reference implementation$/m)
      expect(zh).toMatch(/^## 自查清单$/m)
    },
  )
})
