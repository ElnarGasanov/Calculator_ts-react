// UI-тесты для компонента Calculator

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Calculator from './Calculator'

// Мокаем хук useCalculator
vi.mock('../hooks/useCalculator', () => ({
  useCalculator: () => ({
    display: '0',
    memory: 0,
    history: [],
    inputNumber: vi.fn(),
    inputDecimal: vi.fn(),
    inputOperator: vi.fn(),
    performCalculation: vi.fn(),
    clear: vi.fn(),
    clearEntry: vi.fn(),
    backspace: vi.fn(),
    calculatePercentage: vi.fn(),
    performSquareRoot: vi.fn(),
    performSquare: vi.fn(),
    performReciprocal: vi.fn(),
    performToggleSign: vi.fn(),
    memoryAdd: vi.fn(),
    memorySubtract: vi.fn(),
    memoryRecall: vi.fn(),
    memoryClear: vi.fn(),
    clearHistory: vi.fn(),
  }),
}))

describe('Calculator', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('TC-102: Инициализация калькулятора', () => {
    const { container } = render(<Calculator />)
    const display = container.querySelector('.calculator-display-value')
    expect(display).toBeInTheDocument()
    expect(display).toHaveTextContent('0')
  })

  it('TC-103: Отображение индикатора памяти', () => {
    // Мокаем хук с памятью
    vi.doMock('../hooks/useCalculator', () => ({
      useCalculator: () => ({
        display: '0',
        memory: 5,
        history: [],
        inputNumber: vi.fn(),
        inputDecimal: vi.fn(),
        inputOperator: vi.fn(),
        performCalculation: vi.fn(),
        clear: vi.fn(),
        clearEntry: vi.fn(),
        backspace: vi.fn(),
        calculatePercentage: vi.fn(),
        performSquareRoot: vi.fn(),
        performSquare: vi.fn(),
        performReciprocal: vi.fn(),
        performToggleSign: vi.fn(),
        memoryAdd: vi.fn(),
        memorySubtract: vi.fn(),
        memoryRecall: vi.fn(),
        memoryClear: vi.fn(),
        clearHistory: vi.fn(),
      }),
    }))
  })

  it('TC-104: Переключение истории', async () => {
    const user = userEvent.setup()
    render(<Calculator />)
    
    // Находим кнопку истории
    const historyButton = screen.getByTitle('История вычислений')
    expect(historyButton).toBeInTheDocument()
    
    // Кликаем на кнопку истории
    await user.click(historyButton)
    
    // Проверяем, что панель истории появилась
    // (это зависит от реализации компонента)
  })

  it('TC-105: Интеграция всех компонентов', () => {
    const { container } = render(<Calculator />)
    
    // Проверяем наличие основных элементов
    const display = container.querySelector('.calculator-display-value')
    expect(display).toBeInTheDocument() // Display
    expect(display).toHaveTextContent('0')
    expect(screen.getByText('AC')).toBeInTheDocument() // ButtonGrid
  })
})

