import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import { findCourseModule } from '../data/courseCatalog'
import { CourseModuleLessons } from './CourseModuleLessons'

afterEach(() => cleanup())

it('renders knowledge and practice as separate groups', () => {
  render(
    <CourseModuleLessons
      module={findCourseModule('M03')!}
      onNavigate={vi.fn()}
    />,
  )
  expect(screen.getByRole('heading', { name: '知识正文' })).toBeDefined()
  expect(screen.getByRole('heading', { name: '综合实践' })).toBeDefined()
  expect(screen.getAllByRole('button')).toHaveLength(8)
  expect(screen.queryByText('课程准备中')).toBeNull()
})

it('shows unpublished roadmap items without navigation buttons', () => {
  render(
    <CourseModuleLessons
      module={findCourseModule('M10')!}
      onNavigate={vi.fn()}
    />,
  )
  expect(screen.getByRole('heading', { name: '规划课节' })).toBeDefined()
  expect(screen.queryAllByRole('button')).toHaveLength(0)
  expect(screen.getAllByText('课程准备中')).toHaveLength(6)
})
