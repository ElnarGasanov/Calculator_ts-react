// Тесты для хука useCalculator

import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useCalculator } from './useCalculator'

describe('useCalculator', () => {
  describe('Ввод цифр (inputNumber)', () => {
    it('TC-050: Ввод первой цифры', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-051: Ввод второй цифры', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputNumber('3')
      })
      
      expect(result.current.display).toBe('53')
    })

    it('TC-052: Ввод цифры после оператора', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
      })
      
      expect(result.current.display).toBe('3')
    })

    it('TC-053: Замена нуля на цифру', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('0')
        result.current.inputNumber('5')
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-054: Ограничение длины числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        // Вводим 16 цифр
        for (let i = 0; i < 16; i++) {
          result.current.inputNumber('1')
        }
      })
      
      // Должно быть только 15 символов
      expect(result.current.display.length).toBeLessThanOrEqual(15)
    })
  })

  describe('Десятичная точка (inputDecimal)', () => {
    it('TC-055: Добавление точки к числу', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputDecimal()
      })
      
      expect(result.current.display).toBe('5.')
    })

    it('TC-056: Добавление точки к нулю', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputDecimal()
      })
      
      expect(result.current.display).toBe('0.')
    })

    it('TC-057: Предотвращение двойной точки', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputDecimal()
        result.current.inputDecimal()
      })
      
      expect(result.current.display).toBe('5.')
    })

    it('TC-058: Точка после оператора', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputDecimal()
      })
      
      expect(result.current.display).toBe('0.')
    })
  })

  describe('Операторы (inputOperator)', () => {
    it('TC-059: Выбор первого оператора', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-060: Смена оператора', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputOperator('-')
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-061: Цепочка операций', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.inputOperator('*')
      })
      
      expect(result.current.display).toBe('8')
    })
  })

  describe('Вычисление (performCalculation)', () => {
    it('TC-062: Простое вычисление', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.performCalculation()
      })
      
      expect(result.current.display).toBe('8')
    })

    it('TC-063: Вычисление без оператора', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        const displayBefore = result.current.display
        result.current.performCalculation()
        expect(result.current.display).toBe(displayBefore)
      })
    })

    it('TC-064: Деление на ноль', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('/')
        result.current.inputNumber('0')
        result.current.performCalculation()
      })
      
      expect(result.current.display).toBe('Error')
    })

    it('TC-065: Добавление в историю', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.performCalculation()
      })
      
      expect(result.current.history.length).toBe(1)
      expect(result.current.history[0].expression).toContain('5')
      expect(result.current.history[0].expression).toContain('+')
      expect(result.current.history[0].expression).toContain('3')
      expect(result.current.history[0].result).toBe('8')
    })

    it('TC-066: Ограничение истории (10 записей)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        // Выполняем 11 вычислений
        for (let i = 0; i < 11; i++) {
          result.current.inputNumber('1')
          result.current.inputOperator('+')
          result.current.inputNumber('1')
          result.current.performCalculation()
        }
      })
      
      expect(result.current.history.length).toBeLessThanOrEqual(10)
    })
  })

  describe('Очистка (clear, clearEntry)', () => {
    it('TC-067: Полная очистка (AC)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.clear()
      })
      
      expect(result.current.display).toBe('0')
      expect(result.current.memory).toBe(0)
    })

    it('TC-068: Очистка текущего ввода (C)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.clearEntry()
      })
      
      expect(result.current.display).toBe('0')
    })
  })

  describe('Backspace (backspace)', () => {
    it('TC-069: Удаление последней цифры', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputNumber('3')
        result.current.backspace()
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-070: Удаление последней цифры из однозначного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.backspace()
      })
      
      expect(result.current.display).toBe('0')
    })
  })

  describe('Процент (calculatePercentage)', () => {
    it('TC-072: Процент от числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputNumber('0')
        result.current.calculatePercentage()
      })
      
      expect(result.current.display).toBe('0.5')
    })
  })

  describe('Квадратный корень (performSquareRoot)', () => {
    it('TC-074: Квадратный корень из положительного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('1')
        result.current.inputNumber('6')
        result.current.performSquareRoot()
      })
      
      expect(result.current.display).toBe('4')
    })

    it('TC-075: Квадратный корень из отрицательного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('4')
        result.current.performToggleSign()
        result.current.performSquareRoot()
      })
      
      expect(result.current.display).toBe('Error')
    })
  })

  describe('Квадрат (performSquare)', () => {
    it('TC-076: Квадрат положительного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.performSquare()
      })
      
      expect(result.current.display).toBe('25')
    })

    it('TC-077: Квадрат отрицательного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.performToggleSign()
        result.current.performSquare()
      })
      
      expect(result.current.display).toBe('25')
    })
  })

  describe('Обратное число (performReciprocal)', () => {
    it('TC-078: Обратное число от положительного', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('4')
        result.current.performReciprocal()
      })
      
      expect(result.current.display).toBe('0.25')
    })

    it('TC-079: Обратное число от нуля', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('0')
        result.current.performReciprocal()
      })
      
      expect(result.current.display).toBe('Error')
    })
  })

  describe('Изменение знака (performToggleSign)', () => {
    it('TC-080: Изменение знака положительного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.performToggleSign()
      })
      
      expect(result.current.display).toBe('-5')
    })

    it('TC-081: Изменение знака отрицательного числа', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.performToggleSign()
        result.current.performToggleSign()
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-082: Изменение знака нуля', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('0')
        result.current.performToggleSign()
      })
      
      expect(result.current.display).toBe('0')
    })
  })

  describe('Память (memoryAdd, memorySubtract, memoryRecall, memoryClear)', () => {
    it('TC-083: Добавление в память (M+)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.memoryAdd()
      })
      
      expect(result.current.memory).toBe(5)
    })

    it('TC-084: Вычитание из памяти (M-)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.memoryAdd()
        result.current.inputNumber('2')
        result.current.memorySubtract()
      })
      
      expect(result.current.memory).toBe(3)
    })

    it('TC-085: Восстановление из памяти (MR)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.memoryAdd()
        result.current.clear()
        result.current.memoryRecall()
      })
      
      expect(result.current.display).toBe('5')
    })

    it('TC-086: Очистка памяти (MC)', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.memoryAdd()
        result.current.memoryClear()
      })
      
      expect(result.current.memory).toBe(0)
    })
  })

  describe('История (clearHistory)', () => {
    it('TC-089: Очистка истории', () => {
      const { result } = renderHook(() => useCalculator())
      
      act(() => {
        result.current.inputNumber('5')
        result.current.inputOperator('+')
        result.current.inputNumber('3')
        result.current.performCalculation()
        result.current.clearHistory()
      })
      
      expect(result.current.history.length).toBe(0)
    })
  })
})

