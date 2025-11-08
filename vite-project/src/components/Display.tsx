// Компонент экрана калькулятора

import './Display.css';

interface DisplayProps {
  value: string;
}

export default function Display({ value }: DisplayProps) {
  return (
    <div className="calculator-display">
      <div className="calculator-display-value">{value}</div>
    </div>
  );
}
