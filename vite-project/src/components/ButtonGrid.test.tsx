// UI-тесты для компонента ButtonGrid

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import ButtonGrid from './ButtonGrid'

describe('ButtonGrid', () => {
  const defaultProps = {
    onNumberClick: vi.fn(),
    onOperatorClick: vi.fn(),
    onEqualsClick: vi.fn(),
    onClearClick: vi.fn(),
    onClearEntryClick: vi.fn(),
    onDecimalClick: vi.fn(),
    onBackspaceClick: vi.fn(),
    onPercentageClick: vi.fn(),
    onSquareRootClick: vi.fn(),
    onSquareClick: vi.fn(),
    onReciprocalClick: vi.fn(),
    onToggleSignClick: vi.fn(),
    onMemoryAddClick: vi.fn(),
    onMemorySubtractClick: vi.fn(),
    onMemoryRecallClick: vi.fn(),
    onMemoryClearClick: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('TC-098: Рендеринг всех кнопок', () => {
    render(<ButtonGrid {...defaultProps} />)
    
    // Проверяем наличие основных кнопок
    expect(screen.getByText('0')).toBeInTheDocument()
    expect(screen.getByText('1')).toBeInTheDocument()
    expect(screen.getByText('2')).toBeInTheDocument()
    expect(screen.getByText('3')).toBeInTheDocument()
    expect(screen.getByText('4')).toBeInTheDocument()
    expect(screen.getByText('5')).toBeInTheDocument()
    expect(screen.getByText('6')).toBeInTheDocument()
    expect(screen.getByText('7')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('9')).toBeInTheDocument()
    expect(screen.getByText('+')).toBeInTheDocument()
    expect(screen.getByText('−')).toBeInTheDocument()
    expect(screen.getByText('×')).toBeInTheDocument()
    expect(screen.getByText('÷')).toBeInTheDocument()
    expect(screen.getByText('=')).toBeInTheDocument()
    expect(screen.getByText('.')).toBeInTheDocument()
    expect(screen.getByText('AC')).toBeInTheDocument()
    expect(screen.getByText('C')).toBeInTheDocument()
  })

  it('TC-099: Обработка кликов на цифры', async () => {
    const user = userEvent.setup()
    render(<ButtonGrid {...defaultProps} />)
    
    await user.click(screen.getByText('5'))
    expect(defaultProps.onNumberClick).toHaveBeenCalledWith('5')
    
    await user.click(screen.getByText('3'))
    expect(defaultProps.onNumberClick).toHaveBeenCalledWith('3')
  })

  it('TC-100: Обработка кликов на операторы', async () => {
    const user = userEvent.setup()
    render(<ButtonGrid {...defaultProps} />)
    
    await user.click(screen.getByText('+'))
    expect(defaultProps.onOperatorClick).toHaveBeenCalledWith('+')
    
    await user.click(screen.getByText('−'))
    expect(defaultProps.onOperatorClick).toHaveBeenCalledWith('-')
    
    await user.click(screen.getByText('×'))
    expect(defaultProps.onOperatorClick).toHaveBeenCalledWith('*')
    
    await user.click(screen.getByText('÷'))
    expect(defaultProps.onOperatorClick).toHaveBeenCalledWith('/')
  })

  it('TC-101: Обработка кликов на специальные кнопки', async () => {
    const user = userEvent.setup()
    render(<ButtonGrid {...defaultProps} />)
    
    await user.click(screen.getByText('AC'))
    expect(defaultProps.onClearClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('C'))
    expect(defaultProps.onClearEntryClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('='))
    expect(defaultProps.onEqualsClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('.'))
    expect(defaultProps.onDecimalClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('⌫'))
    expect(defaultProps.onBackspaceClick).toHaveBeenCalledTimes(1)
  })

  it('TC-101: Обработка кликов на научные функции', async () => {
    const user = userEvent.setup()
    render(<ButtonGrid {...defaultProps} />)
    
    await user.click(screen.getByText('√'))
    expect(defaultProps.onSquareRootClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('x²'))
    expect(defaultProps.onSquareClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('1/x'))
    expect(defaultProps.onReciprocalClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('±'))
    expect(defaultProps.onToggleSignClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('%'))
    expect(defaultProps.onPercentageClick).toHaveBeenCalledTimes(1)
  })

  it('TC-101: Обработка кликов на память', async () => {
    const user = userEvent.setup()
    render(<ButtonGrid {...defaultProps} />)
    
    await user.click(screen.getByText('M+'))
    expect(defaultProps.onMemoryAddClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('M-'))
    expect(defaultProps.onMemorySubtractClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('MR'))
    expect(defaultProps.onMemoryRecallClick).toHaveBeenCalledTimes(1)
    
    await user.click(screen.getByText('MC'))
    expect(defaultProps.onMemoryClearClick).toHaveBeenCalledTimes(1)
  })
})

