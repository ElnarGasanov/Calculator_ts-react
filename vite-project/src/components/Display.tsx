// Компонент экрана калькулятора

import { useEffect, useRef, useCallback } from 'react';
import './Display.css';

interface DisplayProps {
  value: string;
  expression?: string;
}

export default function Display({ value, expression = '' }: DisplayProps) {
  const valueRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const adjustFontSize = useCallback(() => {
    const valueElement = valueRef.current;
    const containerElement = containerRef.current;
    
    if (!valueElement || !containerElement) return;

    // Сбрасываем размер шрифта для измерения
    valueElement.style.fontSize = '2.5rem';
    
    const containerWidth = containerElement.offsetWidth - 40; // учитываем padding
    const scrollWidth = valueElement.scrollWidth;
    
    if (scrollWidth > containerWidth && containerWidth > 0) {
      // Вычисляем нужный размер шрифта
      const scale = containerWidth / scrollWidth;
      const newFontSize = Math.max(1.2, 2.5 * scale);
      valueElement.style.fontSize = `${newFontSize}rem`;
    } else {
      valueElement.style.fontSize = '2.5rem';
    }
  }, []);

  useEffect(() => {
    adjustFontSize();
    
    // Обработчик изменения размера окна
    window.addEventListener('resize', adjustFontSize);
    
    return () => {
      window.removeEventListener('resize', adjustFontSize);
    };
  }, [value, adjustFontSize]);

  return (
    <div className="calculator-display" ref={containerRef}>
      {expression && (
        <div className="calculator-display-expression">{expression}</div>
      )}
      <div className="calculator-display-value" ref={valueRef}>{value}</div>
    </div>
  );
}
