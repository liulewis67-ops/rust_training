import { describe, expect, it } from 'vitest'
import publicManifest from '../../content/public-course-manifest.json'
import evidenceMap from '../../content/curriculum/lesson-evidence.json'

const chinese = import.meta.glob<string>('../../content/releases/m0?-l??.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const english = import.meta.glob<string>(
  '../../content/releases/en/m0?-l??.md',
  { query: '?raw', import: 'default', eager: true },
)
const rust = import.meta.glob<string>(
  '../../content/samples/verified-lesson-drills/src/*.rs',
  { query: '?raw', import: 'default', eager: true },
)

const sources: Record<string, { module: string; filter: string }> =
  evidenceMap.lessons

describe('all published Rust lessons have bilingual executable evidence', () => {
  it('covers every released lesson in each language', () => {
    expect(Object.keys(chinese)).toHaveLength(
      publicManifest.markdown_lessons.length,
    )
    expect(Object.keys(english)).toHaveLength(
      publicManifest.markdown_lessons.length,
    )
  })

  it('keeps all original and split lesson-to-source links valid in both languages', () => {
    expect(Object.keys(sources).sort()).toEqual(
      [...publicManifest.markdown_lessons].sort(),
    )
    for (const lessonId of publicManifest.markdown_lessons) {
      const id = lessonId.toLowerCase()
      const module = sources[lessonId]?.module
      expect(module, `Missing evidence mapping for ${id}`).toBeDefined()
      const sourcePath = `../../content/samples/verified-lesson-drills/src/${module}.rs`
      const sourceLink = `verified-lesson-drills/src/${module}.rs`

      expect(rust[sourcePath], `Missing source for ${id}`).toBeDefined()
      for (const [language, lessons] of [
        ['zh', chinese],
        ['en', english],
      ] as const) {
        const filename =
          language === 'zh'
            ? `../../content/releases/${id}.md`
            : `../../content/releases/en/${id}.md`
        const text = lessons[filename]
        expect(text, `Missing ${language} lesson ${id}`).toBeDefined()
        expect(text, `Unlinked ${language} source for ${id}`).toContain(
          sourceLink,
        )
      }
    }
  })

  it('separates L05 lab evidence from L06 independent delivery', () => {
    for (let moduleIndex = 0; moduleIndex < 9; moduleIndex++) {
      const id = String(moduleIndex + 1).padStart(2, '0')
      const lab = chinese[`../../content/releases/m${id}-l05.md`]
      const check = chinese[`../../content/releases/m${id}-l06.md`]
      const labEn = english[`../../content/releases/en/m${id}-l05.md`]
      const checkEn = english[`../../content/releases/en/m${id}-l06.md`]

      expect(lab).toContain('## 实证化实验验收')
      expect(check).toContain('## 独立交付与边界验收')
      expect(labEn).toContain('## Evidence-based lab acceptance')
      expect(checkEn).toContain('## Independent graduation acceptance')
      for (const text of [lab, labEn]) {
        expect(text).toContain(`m${id}_capstone::tests::l05_`)
      }
      for (const text of [check, checkEn]) {
        expect(text).toContain(`m${id}_capstone::tests::l06_`)
      }
    }
  })
})
