// Кастомный хук для логики калькулятора

import { useState, useCallback } from 'react';
import {
  calculate,
  formatDisplay,
  calculatePercent,
  calculateSquareRoot,
  calculateSquare,
  calculateReciprocal,
  toggleSign,
} from '../utils/calculator';

// Определяем типы локально, чтобы избежать проблем с импортом типов в runtime
type Operator = '+' | '-' | '*' | '/' | null;

interface CalculatorState {
  display: string;
  previousValue: number | null;
  operator: Operator;
  waitingForOperand: boolean;
  memory: number;
  history: Array<{ expression: string; result: string }>;
}

const initialState: CalculatorState = {
  display: '0',
  previousValue: null,
  operator: null,
  waitingForOperand: false,
  memory: 0,
  history: [],
};

// Функция для проверки валидности памяти
function isValidMemory(value: number): boolean {
  return !isNaN(value) && isFinite(value);
}

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>(initialState);

  // Обработка ввода цифры
  const inputNumber = useCallback((digit: string) => {
    setState((prevState) => {
      if (prevState.waitingForOperand) {
        return {
          ...prevState,
          display: digit,
          waitingForOperand: false,
        };
      }

      // Предотвращаем ввод слишком длинных чисел
      if (prevState.display.length >= 15) {
        return prevState;
      }

      // Заменяем 0 на новую цифру, если экран показывает только 0
      if (prevState.display === '0') {
        return {
          ...prevState,
          display: digit,
        };
      }

      return {
        ...prevState,
        display: prevState.display + digit,
      };
    });
  }, []);

  // Обработка ввода десятичной точки
  const inputDecimal = useCallback(() => {
    setState((prevState) => {
      if (prevState.waitingForOperand) {
        return {
          ...prevState,
          display: '0.',
          waitingForOperand: false,
        };
      }

      // Если точка уже есть, не добавляем вторую
      if (prevState.display.includes('.')) {
        return prevState;
      }

      return {
        ...prevState,
        display: prevState.display + '.',
      };
    });
  }, []);

  // Обработка оператора
  const inputOperator = useCallback((nextOperator: Operator) => {
    setState((prevState) => {
      const inputValue = parseFloat(prevState.display);

      if (prevState.previousValue === null) {
        // Первая операция
        return {
          ...prevState,
          previousValue: inputValue,
          operator: nextOperator,
          waitingForOperand: true,
        };
      }

      if (prevState.operator && !prevState.waitingForOperand) {
        // Выполняем предыдущую операцию
        const currentValue = prevState.previousValue || 0;
        try {
          const newValue = calculate(currentValue, inputValue, prevState.operator);
          return {
            display: formatDisplay(newValue),
            previousValue: newValue,
            operator: nextOperator,
            waitingForOperand: true,
          };
        } catch (error) {
          // Обработка ошибок (например, деление на ноль)
          return {
            display: 'Error',
            previousValue: null,
            operator: null,
            waitingForOperand: false,
          };
        }
      }

      // Просто меняем оператор
      return {
        ...prevState,
        operator: nextOperator,
        waitingForOperand: true,
      };
    });
  }, []);

  // Выполнение вычисления (равно)
  const performCalculation = useCallback(() => {
    setState((prevState) => {
      if (prevState.operator === null || prevState.previousValue === null) {
        return prevState;
      }

      // Проверяем валидность входных данных
      if (prevState.display === 'Error') {
        return {
          display: 'Error',
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          memory: isValidMemory(prevState.memory) ? prevState.memory : 0,
        };
      }

      const inputValue = parseFloat(prevState.display);
      if (isNaN(inputValue) || !isFinite(inputValue)) {
        return {
          display: 'Error',
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          memory: isValidMemory(prevState.memory) ? prevState.memory : 0,
        };
      }

      try {
        const newValue = calculate(prevState.previousValue, inputValue, prevState.operator);
        const expression = `${formatDisplay(prevState.previousValue)} ${prevState.operator} ${formatDisplay(inputValue)}`;
        const result = formatDisplay(newValue);
        
        return {
          display: result,
          previousValue: null,
          operator: null,
          waitingForOperand: true,
          history: [...prevState.history, { expression, result }].slice(-10), // Храним последние 10 вычислений
          memory: isValidMemory(prevState.memory) ? prevState.memory : 0, // Сохраняем валидную память
        };
      } catch (error) {
        return {
          display: 'Error',
          previousValue: null,
          operator: null,
          waitingForOperand: false,
          memory: isValidMemory(prevState.memory) ? prevState.memory : 0, // Сохраняем валидную память при ошибке
        };
      }
    });
  }, []);

  // Очистка (AC - All Clear)
  const clear = useCallback(() => {
    setState((prevState) => ({
      ...initialState,
      memory: prevState.memory, // Сохраняем память при очистке
    }));
  }, []);

  // Очистка текущего ввода (C - Clear)
  const clearEntry = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      display: '0',
    }));
  }, []);

  // Удаление последнего символа (Backspace)
  const backspace = useCallback(() => {
    setState((prevState) => {
      if (prevState.waitingForOperand) {
        return prevState;
      }

      if (prevState.display.length === 1) {
        return {
          ...prevState,
          display: '0',
        };
      }

      return {
        ...prevState,
        display: prevState.display.slice(0, -1),
      };
    });
  }, []);

  // Вычисление процента
  const calculatePercentage = useCallback(() => {
    setState((prevState) => {
      const currentValue = parseFloat(prevState.display);
      try {
        let result: number;
        if (prevState.previousValue !== null && prevState.operator) {
          // Процент от предыдущего значения с учетом оператора
          // Например: 100 + 10% = 110 (10% от 100 = 10, 100 + 10 = 110)
          const percentValue = (prevState.previousValue * currentValue) / 100;
          result = calculate(prevState.previousValue, percentValue, prevState.operator);
        } else {
          // Просто процент от текущего значения (деление на 100)
          result = calculatePercent(currentValue);
        }
        return {
          ...prevState,
          display: formatDisplay(result),
          waitingForOperand: true,
        };
      } catch (error) {
        return {
          ...prevState,
          display: 'Error',
          waitingForOperand: false,
        };
      }
    });
  }, []);

  // Квадратный корень
  const performSquareRoot = useCallback(() => {
    setState((prevState) => {
      const currentValue = parseFloat(prevState.display);
      try {
        const result = calculateSquareRoot(currentValue);
        return {
          ...prevState,
          display: formatDisplay(result),
          waitingForOperand: true,
        };
      } catch (error) {
        return {
          ...prevState,
          display: 'Error',
          waitingForOperand: false,
        };
      }
    });
  }, []);

  // Квадрат числа
  const performSquare = useCallback(() => {
    setState((prevState) => {
      const currentValue = parseFloat(prevState.display);
      try {
        const result = calculateSquare(currentValue);
        return {
          ...prevState,
          display: formatDisplay(result),
          waitingForOperand: true,
        };
      } catch (error) {
        return {
          ...prevState,
          display: 'Error',
          waitingForOperand: false,
        };
      }
    });
  }, []);

  // Обратное число (1/x)
  const performReciprocal = useCallback(() => {
    setState((prevState) => {
      const currentValue = parseFloat(prevState.display);
      try {
        const result = calculateReciprocal(currentValue);
        return {
          ...prevState,
          display: formatDisplay(result),
          waitingForOperand: true,
        };
      } catch (error) {
        return {
          ...prevState,
          display: 'Error',
          waitingForOperand: false,
        };
      }
    });
  }, []);

  // Изменение знака
  const performToggleSign = useCallback(() => {
    setState((prevState) => {
      if (prevState.display === '0' || prevState.display === 'Error') {
        return prevState;
      }
      const currentValue = parseFloat(prevState.display);
      const result = toggleSign(currentValue);
      return {
        ...prevState,
        display: formatDisplay(result),
      };
    });
  }, []);

  // Память: Memory Add
  const memoryAdd = useCallback(() => {
    setState((prevState) => {
      // Проверяем, что на экране не ошибка и значение валидное
      if (prevState.display === 'Error') {
        return prevState;
      }
      const currentValue = parseFloat(prevState.display);
      if (isNaN(currentValue) || !isFinite(currentValue)) {
        return prevState;
      }
      const newMemory = prevState.memory + currentValue;
      // Проверяем, что память осталась валидной
      if (isNaN(newMemory) || !isFinite(newMemory)) {
        return prevState;
      }
      return {
        ...prevState,
        memory: newMemory,
        waitingForOperand: true, // Устанавливаем флаг для замены следующего ввода
      };
    });
  }, []);

  // Память: Memory Subtract
  const memorySubtract = useCallback(() => {
    setState((prevState) => {
      // Проверяем, что на экране не ошибка и значение валидное
      if (prevState.display === 'Error') {
        return prevState;
      }
      const currentValue = parseFloat(prevState.display);
      if (isNaN(currentValue) || !isFinite(currentValue)) {
        return prevState;
      }
      const newMemory = prevState.memory - currentValue;
      // Проверяем, что память осталась валидной
      if (isNaN(newMemory) || !isFinite(newMemory)) {
        return prevState;
      }
      return {
        ...prevState,
        memory: newMemory,
        waitingForOperand: true, // Устанавливаем флаг для замены следующего ввода
      };
    });
  }, []);

  // Память: Memory Recall
  const memoryRecall = useCallback(() => {
    setState((prevState) => {
      // Проверяем, что память валидная
      if (isNaN(prevState.memory) || !isFinite(prevState.memory)) {
        return prevState;
      }
      return {
        ...prevState,
        display: formatDisplay(prevState.memory),
        waitingForOperand: true,
      };
    });
  }, []);

  // Память: Memory Clear
  const memoryClear = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      memory: 0,
    }));
  }, []);

  // Получить историю
  const getHistory = useCallback(() => {
    return state.history;
  }, [state.history]);

  // Очистить историю
  const clearHistory = useCallback(() => {
    setState((prevState) => ({
      ...prevState,
      history: [],
    }));
  }, []);

  return {
    display: state.display,
    memory: state.memory,
    history: state.history,
    inputNumber,
    inputDecimal,
    inputOperator,
    performCalculation,
    clear,
    clearEntry,
    backspace,
    calculatePercentage,
    performSquareRoot,
    performSquare,
    performReciprocal,
    performToggleSign,
    memoryAdd,
    memorySubtract,
    memoryRecall,
    memoryClear,
    getHistory,
    clearHistory,
  };
}
