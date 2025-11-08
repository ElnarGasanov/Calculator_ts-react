// Компонент сетки кнопок калькулятора

import Button from './Button';
import './ButtonGrid.css';

interface ButtonGridProps {
  onNumberClick: (digit: string) => void;
  onOperatorClick: (operator: '+' | '-' | '*' | '/') => void;
  onEqualsClick: () => void;
  onClearClick: () => void;
  onClearEntryClick: () => void;
  onDecimalClick: () => void;
  onBackspaceClick: () => void;
  onPercentageClick: () => void;
  onSquareRootClick: () => void;
  onSquareClick: () => void;
  onReciprocalClick: () => void;
  onToggleSignClick: () => void;
  onMemoryAddClick: () => void;
  onMemorySubtractClick: () => void;
  onMemoryRecallClick: () => void;
  onMemoryClearClick: () => void;
}

export default function ButtonGrid({
  onNumberClick,
  onOperatorClick,
  onEqualsClick,
  onClearClick,
  onClearEntryClick,
  onDecimalClick,
  onBackspaceClick,
  onPercentageClick,
  onSquareRootClick,
  onSquareClick,
  onReciprocalClick,
  onToggleSignClick,
  onMemoryAddClick,
  onMemorySubtractClick,
  onMemoryRecallClick,
  onMemoryClearClick,
}: ButtonGridProps) {
  return (
    <div className="button-grid">
      {/* Первая строка: Память */}
      <Button label="MC" onClick={onMemoryClearClick} type="clear" className="memory-btn" title="Memory Clear" />
      <Button label="MR" onClick={onMemoryRecallClick} type="clear" className="memory-btn" title="Memory Recall" />
      <Button label="M-" onClick={onMemorySubtractClick} type="clear" className="memory-btn" title="Memory Subtract" />
      <Button label="M+" onClick={onMemoryAddClick} type="clear" className="memory-btn" title="Memory Add" />

      {/* Вторая строка: Специальные функции */}
      <Button label="√" onClick={onSquareRootClick} type="operator" className="scientific" title="Квадратный корень" />
      <Button label="x²" onClick={onSquareClick} type="operator" className="scientific" title="Квадрат" />
      <Button label="1/x" onClick={onReciprocalClick} type="operator" className="scientific" title="Обратное число" />
      <Button label="±" onClick={onToggleSignClick} type="operator" className="scientific" title="Изменить знак" />

      {/* Третья строка: AC, C, Backspace, ÷ */}
      <Button label="AC" onClick={onClearClick} type="clear" className="clear-all" />
      <Button label="C" onClick={onClearEntryClick} type="clear" />
      <Button label="⌫" onClick={onBackspaceClick} type="backspace" />
      <Button label="÷" onClick={() => onOperatorClick('/')} type="operator" />

      {/* Четвертая строка: 7, 8, 9, × */}
      <Button label="7" onClick={() => onNumberClick('7')} type="number" />
      <Button label="8" onClick={() => onNumberClick('8')} type="number" />
      <Button label="9" onClick={() => onNumberClick('9')} type="number" />
      <Button label="×" onClick={() => onOperatorClick('*')} type="operator" />

      {/* Пятая строка: 4, 5, 6, − */}
      <Button label="4" onClick={() => onNumberClick('4')} type="number" />
      <Button label="5" onClick={() => onNumberClick('5')} type="number" />
      <Button label="6" onClick={() => onNumberClick('6')} type="number" />
      <Button label="−" onClick={() => onOperatorClick('-')} type="operator" />

      {/* Шестая строка: 1, 2, 3, + */}
      <Button label="1" onClick={() => onNumberClick('1')} type="number" />
      <Button label="2" onClick={() => onNumberClick('2')} type="number" />
      <Button label="3" onClick={() => onNumberClick('3')} type="number" />
      <Button label="+" onClick={() => onOperatorClick('+')} type="operator" />
      <Button label="=" onClick={onEqualsClick} type="equals" className="equals-tall" />

      {/* Седьмая строка: 0, ., % */}
      <Button label="0" onClick={() => onNumberClick('0')} type="number" className="zero" />
      <Button label="." onClick={onDecimalClick} type="decimal" />
      <Button label="%" onClick={onPercentageClick} type="operator" className="scientific" title="Процент" />
    </div>
  );
}
