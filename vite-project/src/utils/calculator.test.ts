// Unit-тесты для логики калькулятора

import { describe, it, expect } from 'vitest'
import {
  calculate,
  formatDisplay,
  isValidNumber,
  calculatePercent,
  calculateSquareRoot,
  calculateSquare,
  calculateReciprocal,
  toggleSign,
} from './calculator'

describe('calculate', () => {
  describe('Базовые операции', () => {
    it('TC-001: Сложение двух положительных чисел', () => {
      expect(calculate(5, 3, '+')).toBe(8)
    })

    it('TC-002: Вычитание двух положительных чисел', () => {
      expect(calculate(10, 4, '-')).toBe(6)
    })

    it('TC-003: Умножение двух положительных чисел', () => {
      expect(calculate(6, 7, '*')).toBe(42)
    })

    it('TC-004: Деление двух положительных чисел', () => {
      expect(calculate(15, 3, '/')).toBe(5)
    })
  })

  describe('Операции с отрицательными числами', () => {
    it('TC-005: Сложение отрицательного и положительного числа', () => {
      expect(calculate(-5, 3, '+')).toBe(-2)
    })

    it('TC-006: Вычитание отрицательного числа', () => {
      expect(calculate(10, -4, '-')).toBe(14)
    })

    it('TC-007: Умножение отрицательных чисел', () => {
      expect(calculate(-6, -7, '*')).toBe(42)
    })

    it('TC-008: Деление отрицательного числа', () => {
      expect(calculate(-15, 3, '/')).toBe(-5)
    })
  })

  describe('Операции с нулем', () => {
    it('TC-009: Сложение с нулем', () => {
      expect(calculate(5, 0, '+')).toBe(5)
    })

    it('TC-010: Вычитание нуля', () => {
      expect(calculate(10, 0, '-')).toBe(10)
    })

    it('TC-011: Умножение на ноль', () => {
      expect(calculate(5, 0, '*')).toBe(0)
    })

    it('TC-012: Деление на ноль (ошибка)', () => {
      expect(() => calculate(10, 0, '/')).toThrow('Деление на ноль невозможно')
    })
  })

  describe('Десятичные числа', () => {
    it('TC-013: Сложение десятичных чисел', () => {
      const result = calculate(0.1, 0.2, '+')
      expect(result).toBeCloseTo(0.3, 10)
    })

    it('TC-014: Деление десятичных чисел', () => {
      expect(calculate(0.5, 0.25, '/')).toBe(2)
    })
  })

  describe('Большие числа', () => {
    it('TC-015: Операции с большими числами', () => {
      expect(calculate(999999999, 1, '+')).toBe(1000000000)
    })

    it('TC-016: Операции с очень маленькими числами', () => {
      const result = calculate(0.0000001, 0.0000002, '+')
      expect(result).toBeCloseTo(0.0000003, 10)
    })
  })

  describe('Null оператор', () => {
    it('TC-017: Оператор null', () => {
      expect(calculate(5, 3, null)).toBe(3)
    })
  })
})

describe('formatDisplay', () => {
  describe('Базовое форматирование', () => {
    it('TC-018: Форматирование целого числа', () => {
      expect(formatDisplay(42)).toBe('42')
    })

    it('TC-019: Форматирование десятичного числа', () => {
      expect(formatDisplay(3.14)).toBe('3.14')
    })

    it('TC-020: Форматирование числа с лишними нулями', () => {
      expect(formatDisplay(5.0)).toBe('5')
    })

    it('TC-021: Форматирование очень маленького числа', () => {
      const result = formatDisplay(0.0000001)
      expect(result).toMatch(/0\.0+1/)
    })
  })

  describe('Специальные случаи', () => {
    it('TC-022: Форматирование NaN', () => {
      expect(formatDisplay(NaN)).toBe('Error')
    })

    it('TC-023: Форматирование Infinity', () => {
      expect(formatDisplay(Infinity)).toBe('Error')
    })

    it('TC-024: Форматирование -Infinity', () => {
      expect(formatDisplay(-Infinity)).toBe('Error')
    })

    it('TC-025: Форматирование строки', () => {
      expect(formatDisplay('Error')).toBe('Error')
    })

    it('TC-026: Форматирование нуля', () => {
      expect(formatDisplay(0)).toBe('0')
    })
  })
})

describe('isValidNumber', () => {
  it('TC-027: Валидация корректного числа', () => {
    expect(isValidNumber('42')).toBe(true)
  })

  it('TC-028: Валидация десятичного числа', () => {
    expect(isValidNumber('3.14')).toBe(true)
  })

  it('TC-029: Валидация отрицательного числа', () => {
    expect(isValidNumber('-5')).toBe(true)
  })

  it('TC-030: Валидация невалидной строки', () => {
    expect(isValidNumber('abc')).toBe(false)
  })

  it('TC-031: Валидация пустой строки', () => {
    expect(isValidNumber('')).toBe(false)
  })
})

describe('calculatePercent', () => {
  it('TC-032: Вычисление процента от положительного числа', () => {
    expect(calculatePercent(50)).toBe(0.5)
  })

  it('TC-033: Вычисление процента от отрицательного числа', () => {
    expect(calculatePercent(-50)).toBe(-0.5)
  })

  it('TC-034: Вычисление процента от нуля', () => {
    expect(calculatePercent(0)).toBe(0)
  })
})

describe('calculateSquareRoot', () => {
  it('TC-035: Квадратный корень из положительного числа', () => {
    expect(calculateSquareRoot(16)).toBe(4)
  })

  it('TC-036: Квадратный корень из нуля', () => {
    expect(calculateSquareRoot(0)).toBe(0)
  })

  it('TC-037: Квадратный корень из отрицательного числа (ошибка)', () => {
    expect(() => calculateSquareRoot(-4)).toThrow('Нельзя извлечь корень из отрицательного числа')
  })

  it('TC-038: Квадратный корень из десятичного числа', () => {
    expect(calculateSquareRoot(2.25)).toBe(1.5)
  })
})

describe('calculateSquare', () => {
  it('TC-039: Квадрат положительного числа', () => {
    expect(calculateSquare(5)).toBe(25)
  })

  it('TC-040: Квадрат отрицательного числа', () => {
    expect(calculateSquare(-5)).toBe(25)
  })

  it('TC-041: Квадрат нуля', () => {
    expect(calculateSquare(0)).toBe(0)
  })

  it('TC-042: Квадрат десятичного числа', () => {
    expect(calculateSquare(2.5)).toBe(6.25)
  })
})

describe('calculateReciprocal', () => {
  it('TC-043: Обратное число от положительного числа', () => {
    expect(calculateReciprocal(4)).toBe(0.25)
  })

  it('TC-044: Обратное число от отрицательного числа', () => {
    expect(calculateReciprocal(-4)).toBe(-0.25)
  })

  it('TC-045: Обратное число от нуля (ошибка)', () => {
    expect(() => calculateReciprocal(0)).toThrow('Деление на ноль невозможно')
  })

  it('TC-046: Обратное число от десятичного числа', () => {
    expect(calculateReciprocal(0.5)).toBe(2)
  })
})

describe('toggleSign', () => {
  it('TC-047: Изменение знака положительного числа', () => {
    expect(toggleSign(5)).toBe(-5)
  })

  it('TC-048: Изменение знака отрицательного числа', () => {
    expect(toggleSign(-5)).toBe(5)
  })

  it('TC-049: Изменение знака нуля', () => {
    expect(toggleSign(0)).toBe(0)
  })
})

