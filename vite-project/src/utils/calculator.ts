// Утилиты для вычислений калькулятора

/**
 * Выполняет математическую операцию между двумя числами
 */
export function calculate(
  firstValue: number,
  secondValue: number,
  operator: '+' | '-' | '*' | '/' | null
): number {
  if (operator === null) {
    return secondValue;
  }

  switch (operator) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '*':
      return firstValue * secondValue;
    case '/':
      if (secondValue === 0) {
        throw new Error('Деление на ноль невозможно');
      }
      return firstValue / secondValue;
    default:
      return secondValue;
  }
}

/**
 * Форматирует число для отображения
 */
export function formatDisplay(value: number | string): string {
  if (typeof value === 'string') {
    return value;
  }

  // Проверяем на NaN и Infinity
  if (!isFinite(value)) {
    return 'Error';
  }

  // Ограничиваем количество знаков после запятой
  const formatted = value.toFixed(10);
  
  // Убираем лишние нули в конце
  const result = formatted.replace(/\.?0+$/, '');
  
  // Если результат пустой, возвращаем 0
  return result || '0';
}

/**
 * Проверяет, является ли значение валидным числом
 */
export function isValidNumber(value: string): boolean {
  return !isNaN(parseFloat(value)) && isFinite(parseFloat(value));
}

/**
 * Вычисляет процент от числа
 */
export function calculatePercent(value: number): number {
  return value / 100;
}

/**
 * Вычисляет квадратный корень
 */
export function calculateSquareRoot(value: number): number {
  if (value < 0) {
    throw new Error('Нельзя извлечь корень из отрицательного числа');
  }
  return Math.sqrt(value);
}

/**
 * Возводит число в квадрат
 */
export function calculateSquare(value: number): number {
  return value * value;
}

/**
 * Вычисляет обратное число (1/x)
 */
export function calculateReciprocal(value: number): number {
  if (value === 0) {
    throw new Error('Деление на ноль невозможно');
  }
  return 1 / value;
}

/**
 * Изменяет знак числа
 */
export function toggleSign(value: number): number {
  if (value === 0) {
    return 0; // Предотвращаем -0
  }
  return -value;
}
