import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import PhoneMockup from '../components/PhoneMockup'

describe('PhoneMockup', () => {
  it('renders iOS notch when variant is ios', () => {
    const { container } = render(<PhoneMockup variant="ios"><div>content</div></PhoneMockup>)
    expect(container.querySelector('.phone-mockup__notch')).toBeTruthy()
    expect(container.querySelector('.phone-mockup--ios')).toBeTruthy()
  })

  it('renders Android punch-hole and nav bar when variant is android', () => {
    const { container } = render(<PhoneMockup variant="android"><div>content</div></PhoneMockup>)
    expect(container.querySelector('.phone-mockup__punch-hole')).toBeTruthy()
    expect(container.querySelector('.phone-mockup__nav-bar')).toBeTruthy()
    expect(container.querySelector('.phone-mockup--android')).toBeTruthy()
  })

  it('renders iOS by default when no variant provided', () => {
    const { container } = render(<PhoneMockup><div>content</div></PhoneMockup>)
    expect(container.querySelector('.phone-mockup--ios')).toBeTruthy()
    expect(container.querySelector('.phone-mockup__notch')).toBeTruthy()
  })

  it('renders children inside content area', () => {
    render(<PhoneMockup variant="ios"><div data-testid="child">hello</div></PhoneMockup>)
    expect(screen.getByTestId('child')).toBeTruthy()
  })
})
