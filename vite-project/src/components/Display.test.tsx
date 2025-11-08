// UI-тесты для компонента Display

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Display from './Display'

describe('Display', () => {
  it('TC-090: Отображение начального значения', () => {
    render(<Display value="0" />)
    expect(screen.getByText('0')).toBeInTheDocument()
  })

  it('TC-091: Отображение числа', () => {
    render(<Display value="42" />)
    expect(screen.getByText('42')).toBeInTheDocument()
  })

  it('TC-092: Отображение ошибки', () => {
    render(<Display value="Error" />)
    expect(screen.getByText('Error')).toBeInTheDocument()
  })

  it('TC-093: Отображение длинных чисел', () => {
    const longNumber = '123456789012345'
    render(<Display value={longNumber} />)
    expect(screen.getByText(longNumber)).toBeInTheDocument()
  })

  it('TC-093: Отображение десятичных чисел', () => {
    render(<Display value="3.14159" />)
    expect(screen.getByText('3.14159')).toBeInTheDocument()
  })

  it('TC-093: Отображение отрицательных чисел', () => {
    render(<Display value="-42" />)
    expect(screen.getByText('-42')).toBeInTheDocument()
  })
})

