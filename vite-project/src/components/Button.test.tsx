// UI-тесты для компонента Button

import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Button from './Button'

describe('Button', () => {
  it('TC-094: Рендеринг кнопки', () => {
    render(<Button label="5" onClick={() => {}} />)
    expect(screen.getByText('5')).toBeInTheDocument()
  })

  it('TC-095: Обработка клика', async () => {
    const handleClick = vi.fn()
    const user = userEvent.setup()
    
    render(<Button label="5" onClick={handleClick} />)
    
    await user.click(screen.getByText('5'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('TC-096: Применение классов стилей', () => {
    const { container } = render(
      <Button label="5" onClick={() => {}} type="number" />
    )
    const button = container.querySelector('.calculator-button.number')
    expect(button).toBeInTheDocument()
  })

  it('TC-096: Применение классов для оператора', () => {
    const { container } = render(
      <Button label="+" onClick={() => {}} type="operator" />
    )
    const button = container.querySelector('.calculator-button.operator')
    expect(button).toBeInTheDocument()
  })

  it('TC-096: Применение классов для equals', () => {
    const { container } = render(
      <Button label="=" onClick={() => {}} type="equals" />
    )
    const button = container.querySelector('.calculator-button.equals')
    expect(button).toBeInTheDocument()
  })

  it('TC-097: Отображение title', () => {
    render(<Button label="5" onClick={() => {}} title="Цифра 5" />)
    const button = screen.getByTitle('Цифра 5')
    expect(button).toBeInTheDocument()
  })

  it('TC-096: Применение дополнительных классов', () => {
    const { container } = render(
      <Button label="0" onClick={() => {}} className="zero" />
    )
    const button = container.querySelector('.calculator-button.zero')
    expect(button).toBeInTheDocument()
  })
})

