import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import StepHighlighter from '../components/StepHighlighter'

describe('StepHighlighter', () => {
  it('applies active class when isActive is true', () => {
    const { container } = render(
      <StepHighlighter isActive={true}>
        <button>Test</button>
      </StepHighlighter>
    )
    const wrapper = container.firstChild
    expect(wrapper.classList.contains('step-highlighter--active')).toBe(true)
    expect(wrapper.classList.contains('step-highlighter')).toBe(true)
  })

  it('does not apply active class when isActive is false', () => {
    const { container } = render(
      <StepHighlighter isActive={false}>
        <button>Test</button>
      </StepHighlighter>
    )
    const wrapper = container.firstChild
    expect(wrapper.classList.contains('step-highlighter--active')).toBe(false)
    expect(wrapper.classList.contains('step-highlighter')).toBe(true)
  })

  it('renders children', () => {
    const { getByText } = render(
      <StepHighlighter isActive={false}>
        <span>child content</span>
      </StepHighlighter>
    )
    expect(getByText('child content')).toBeTruthy()
  })

  it('passes additional className to the wrapper', () => {
    const { container } = render(
      <StepHighlighter isActive={false} className="custom-class">
        <div>content</div>
      </StepHighlighter>
    )
    expect(container.firstChild.classList.contains('custom-class')).toBe(true)
  })
})
