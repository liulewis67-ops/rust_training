import { describe, expect, it } from 'vitest'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'
import publicManifest from '../../content/public-course-manifest.json'

const chinese = import.meta.glob<string>('../../content/releases/m0?-l??.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const english = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const nodes = knowledgeMap.nodes
const order = knowledgeMap.topologicalOrder
const migrated = nodes.filter((node) => node.status === 'knowledge-first')

describe('Knowledge-first curriculum', () => {
  it('covers all published IDs and orders semantic prerequisites without cycles', () => {
    const ids = [
      ...nodes.map((node) => node.lessonId),
      ...knowledgeMap.practices.map((practice) => practice.lessonId),
    ]
    expect(new Set(ids).size).toBe(ids.length)
    const released = [...publicManifest.markdown_lessons].sort()
    expect([...ids].sort()).toEqual(released)
    expect(new Set(order).size).toBe(nodes.length)
    expect([...order].sort()).toEqual(nodes.map((node) => node.id).sort())
    for (const node of nodes) {
      const id = node.lessonId.toLowerCase()
      expect(chinese[`../../content/releases/${id}.md`]).toBeDefined()
      expect(english[`../../content/releases/en/${id}.md`]).toBeDefined()
      for (const prerequisite of node.prerequisites) {
        expect(order.indexOf(prerequisite)).toBeGreaterThanOrEqual(0)
        expect(order.indexOf(prerequisite)).toBeLessThan(order.indexOf(node.id))
      }
    }
    for (const practice of knowledgeMap.practices) {
      const id = practice.lessonId.toLowerCase()
      expect(chinese[`../../content/releases/${id}.md`]).toBeDefined()
      expect(english[`../../content/releases/en/${id}.md`]).toBeDefined()
      for (const prerequisite of practice.prerequisites) {
        expect(order).toContain(prerequisite)
      }
    }
    expect(order.indexOf('option')).toBeLessThan(
      order.indexOf('conversion-invariants'),
    )
  })

  it('validates theory order and forward preview links', () => {
    expect(order).toEqual(nodes.map((node) => node.id))
    const theoryIds = new Set(nodes.map((node) => node.lessonId))
    expect(
      publicManifest.markdown_lessons.filter((id) => theoryIds.has(id)),
    ).toEqual(nodes.map((node) => node.lessonId))
    const previewIds = knowledgeMap.knownGaps.map((gap) => gap.lessonId)
    expect(new Set(previewIds).size).toBe(previewIds.length)
    for (const gap of knowledgeMap.knownGaps) {
      const node = nodes.find((entry) => entry.lessonId === gap.lessonId)
      expect(node).toBeDefined()
      expect(['bounded-preview', 'optional-advanced']).toContain(gap.kind)
      for (const target of gap.reviewAfter) {
        expect(order).toContain(target)
        expect(order.indexOf(target)).toBeGreaterThan(order.indexOf(node!.id))
      }
    }
  })

  it('introduces Result before fallible conversion', () => {
    const zh = chinese['../../content/releases/m03-l03.md']
    const en = english['../../content/releases/en/m03-l03.md']
    for (const page of [zh, en]) {
      expect(page).toContain('Result<T, E>')
      expect(page).toContain('Ok(T)')
      expect(page).toContain('Err(E)')
      expect(page).toContain('m09_propagation.rs')
      expect(page).toContain('parse_success_and_failure_are_result_variants')
    }
    const conversion = nodes.find((node) => node.id === 'conversion-invariants')
    expect(conversion?.prerequisites).toContain('option')
  })

  it('introduces dynamic dispatch independently of optional owning containers', () => {
    const zh = chinese['../../content/releases/m07-l03.md']
    const en = english['../../content/releases/en/m07-l03.md']
    for (const page of [zh, en]) {
      const simple = page.indexOf('render_dynamic(&item)')
      const complex = page.indexOf('let values: Vec<Box<dyn Label>>')
      expect(simple).toBeGreaterThan(0)
      expect(complex).toBeGreaterThan(simple)
    }
    expect(zh).toContain('进阶预览：异构拥有型容器')
    expect(en).toContain('Optional preview: heterogeneous owning collections')
  })

  it('migrates theory lessons without discarding evidence', () => {
    expect(migrated).toHaveLength(nodes.length)
    expect(migrated.map((node) => node.lessonId)).toEqual(
      nodes.map((node) => node.lessonId),
    )
    for (const node of migrated) {
      const id = node.lessonId.toLowerCase()
      const zh = chinese[`../../content/releases/${id}.md`]
      const en = english[`../../content/releases/en/${id}.md`]
      expect(zh).not.toMatch(/^## (工程推进|场景)：/m)
      expect(en).not.toMatch(/^## (Engineering thread|Scenario):/m)
      expect(en).not.toMatch(/^### Example \d+/m)
      expect(zh).toMatch(/^## 来源$/m)
      expect(en).toMatch(/^## Sources$/m)
      expect(zh).toMatch(/^## 本节小结$/m)
      expect(en).toMatch(/^## Summary$/m)
      expect(zh).toContain('verified-lesson-drills/src/')
      expect(en).toContain('verified-lesson-drills/src/')
      if (id === 'm01-l01') {
        expect(zh).not.toMatch(/^## 实践迁移：/m)
        expect(en).not.toMatch(/^## Practice transfer:/m)
        continue
      }
      expect(zh).toMatch(/^## 实践迁移：/m)
      expect(en).toMatch(/^## Practice transfer:/m)
      for (const marker of [
        '**先预测：**',
        '**动手改造：**',
        '**反例与边界：**',
        '**验收证据：**',
      ]) {
        expect(zh).toContain(marker)
      }
      for (const marker of [
        '**Predict:**',
        '**Implement:**',
        '**Counterexample and boundaries:**',
        '**Acceptance evidence:**',
      ]) {
        expect(en).toContain(marker)
      }
    }
  })
})
