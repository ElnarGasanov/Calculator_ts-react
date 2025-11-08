// Главный компонент калькулятора

import { useEffect, useState } from 'react';
import Display from './Display';
import ButtonGrid from './ButtonGrid';
import HistoryPanel from './HistoryPanel';
import { useCalculator } from '../hooks/useCalculator';
import { formatDisplay } from '../utils/calculator';
import './Calculator.css';

export default function Calculator() {
  const [showHistory, setShowHistory] = useState(false);
  
  const {
    display,
    expression,
    memory,
    history,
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
    clearHistory,
  } = useCalculator();

  // Обработка ввода с клавиатуры
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const { key } = event;

      // Цифры
      if (key >= '0' && key <= '9') {
        inputNumber(key);
        return;
      }

      // Операторы
      if (key === '+' || key === '-') {
        inputOperator(key);
        return;
      }

      if (key === '*') {
        inputOperator('*');
        return;
      }

      if (key === '/') {
        event.preventDefault(); // Предотвращаем открытие контекстного меню
        inputOperator('/');
        return;
      }

      // Десятичная точка
      if (key === '.' || key === ',') {
        inputDecimal();
        return;
      }

      // Равно и Enter
      if (key === '=' || key === 'Enter') {
        performCalculation();
        return;
      }

      // Escape для очистки
      if (key === 'Escape') {
        clear();
        return;
      }

      // Backspace
      if (key === 'Backspace') {
        event.preventDefault();
        backspace();
        return;
      }

      // Delete для очистки текущего ввода
      if (key === 'Delete') {
        clearEntry();
        return;
      }

      // r для квадратного корня
      if (key === 'r' || key === 'R') {
        event.preventDefault();
        performSquareRoot();
        return;
      }

      // q для квадрата
      if (key === 'q' || key === 'Q') {
        event.preventDefault();
        performSquare();
        return;
      }

      // % для процента
      if (key === '%') {
        event.preventDefault();
        calculatePercentage();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    inputNumber,
    inputDecimal,
    inputOperator,
    performCalculation,
    clear,
    clearEntry,
    backspace,
    performSquareRoot,
    performSquare,
    calculatePercentage,
  ]);

  return (
    <div className="calculator-container">
      <div className="calculator">
        <div className="calculator-header">
          {memory !== 0 && !isNaN(memory) && isFinite(memory) && (
            <div className="memory-indicator" title={`Память: ${memory}`}>
              M: {formatDisplay(memory)}
            </div>
          )}
          <button
            className="history-toggle"
            onClick={() => setShowHistory(!showHistory)}
            title="История вычислений"
          >
            {showHistory ? '✕' : '📊'}
          </button>
        </div>
        <Display value={display} expression={expression} />
        <ButtonGrid
          onNumberClick={inputNumber}
          onOperatorClick={inputOperator}
          onEqualsClick={performCalculation}
          onClearClick={clear}
          onClearEntryClick={clearEntry}
          onDecimalClick={inputDecimal}
          onBackspaceClick={backspace}
          onPercentageClick={calculatePercentage}
          onSquareRootClick={performSquareRoot}
          onSquareClick={performSquare}
          onReciprocalClick={performReciprocal}
          onToggleSignClick={performToggleSign}
          onMemoryAddClick={memoryAdd}
          onMemorySubtractClick={memorySubtract}
          onMemoryRecallClick={memoryRecall}
          onMemoryClearClick={memoryClear}
        />
      </div>
      {showHistory && (
        <HistoryPanel history={history} onClear={clearHistory} />
      )}
    </div>
  );
}
