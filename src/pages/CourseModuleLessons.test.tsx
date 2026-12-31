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
  expect(screen.getByRole('heading', { name: '正文' })).toBeDefined()
  expect(screen.getByRole('heading', { name: '章末实践' })).toBeDefined()
  expect(screen.getAllByRole('button')).toHaveLength(8)
  expect(screen.queryByText('尚未出版')).toBeNull()
})

it('shows unpublished roadmap items without navigation buttons', () => {
  render(
    <CourseModuleLessons
      module={findCourseModule('M10')!}
      onNavigate={vi.fn()}
    />,
  )
  expect(screen.getByRole('heading', { name: '尚未出版' })).toBeDefined()
  expect(screen.queryAllByRole('button')).toHaveLength(0)
  expect(screen.getAllByText('尚未出版').length).toBeGreaterThan(1)
})
