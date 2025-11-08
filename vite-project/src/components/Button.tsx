// Компонент кнопки калькулятора

import './Button.css';

interface ButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
  type?: 'number' | 'operator' | 'equals' | 'clear' | 'decimal' | 'backspace';
  title?: string;
}

export default function Button({ label, onClick, className = '', type = 'number', title }: ButtonProps) {
  const buttonClass = `calculator-button ${type} ${className}`.trim();

  return (
    <button className={buttonClass} onClick={onClick} type="button" title={title}>
      {label}
    </button>
  );
}
