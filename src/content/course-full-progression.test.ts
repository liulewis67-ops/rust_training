import { describe, expect, it } from 'vitest'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import publicManifest from '../../content/public-course-manifest.json'
import curriculum from '../../content/course-continuity.json'

const migratedIds = new Set(
  knowledgeMap.nodes
    .filter((node) => node.status === 'knowledge-first')
    .map((node) => node.lessonId.toLowerCase()),
)

const zhPages = import.meta.glob<string>('../../content/releases/m0?-l??.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const enPages = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const steps = curriculum.modules.flatMap((module) => module.steps)

describe('Published lessons and legacy engineering practice', () => {
  it('covers released lessons and preserves legacy continuity entries', () => {
    expect(new Set(steps.map((step) => step.id)).size).toBe(steps.length)
    const releasedIds = new Set(publicManifest.markdown_lessons)
    expect(steps.every((step) => releasedIds.has(step.id))).toBe(true)
    for (const id of releasedIds) {
      const migrated = migratedIds.has(id.toLowerCase())
      const legacy = steps.some((step) => step.id === id)
      expect(migrated || legacy).toBe(true)
    }
    expect(Object.keys(zhPages)).toHaveLength(releasedIds.size)
    expect(Object.keys(enPages)).toHaveLength(releasedIds.size)
  })

  it.each(steps.filter((step) => !migratedIds.has(step.id.toLowerCase())))(
    '$id keeps chapter practice contracts without engineering-thread prose',
    (step) => {
      const key = step.id.toLowerCase()
      const zh = zhPages[`../../content/releases/${key}.md`]
      const en = enPages[`../../content/releases/en/${key}.md`]
      expect(zh).toMatch(/^# 本章(实践|检查)：/)
      expect(en).toMatch(/^# Chapter (practice|check):/i)
      expect(zh).not.toMatch(/^## 工程推进：/m)
      expect(en).not.toMatch(/^## Engineering thread:/m)
      expect(zh).toMatch(/\.zip|content\/samples\//)
      expect(en).toMatch(/\.zip|content\/samples\//)
      expect(zh).toMatch(/^## (?:公开)?参考实现$/m)
      expect(zh).toMatch(/^## 自查清单$/m)
      expect(zh).toMatch(/^## 来源$/m)
      expect(en).toMatch(/^## Sources$/m)
    },
  )
})
