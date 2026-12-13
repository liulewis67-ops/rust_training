import { describe, expect, it } from 'vitest'
import knowledgeMap from '../../content/curriculum/knowledge-map.json'

const chinese = import.meta.glob<string>('../../content/releases/m0?-l0?.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const english = import.meta.glob<string>(
  '../../content/releases/en/m0?-l0?.md',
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
    expect(nodes).toHaveLength(36)
    expect(knowledgeMap.practices).toHaveLength(18)
    expect(new Set(ids).size).toBe(54)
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
    expect(migrated.map((node) => node.lessonId)).toEqual([
      'M01-L01',
      'M01-L02',
      'M01-L03',
      'M01-L04',
      'M02-L01',
      'M02-L02',
      'M02-L03',
      'M02-L04',
      'M03-L01',
      'M03-L02',
      'M03-L03',
      'M03-L04',
      'M04-L01',
      'M04-L02',
      'M04-L03',
      'M04-L04',
      'M05-L01',
      'M05-L02',
      'M05-L03',
      'M05-L04',
      'M06-L01',
      'M06-L02',
      'M06-L03',
      'M06-L04',
      'M07-L01',
      'M07-L02',
      'M07-L03',
      'M07-L04',
      'M08-L01',
      'M08-L02',
      'M08-L03',
      'M08-L04',
    ])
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
      expect(zh).toMatch(/^## 实践迁移：/m)
      expect(en).toMatch(/^## Practice transfer:/m)
    }
  })
})
