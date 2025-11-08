// Компонент панели истории вычислений

import './HistoryPanel.css';

interface HistoryItem {
  expression: string;
  result: string;
}

interface HistoryPanelProps {
  history: HistoryItem[];
  onClear: () => void;
}

export default function HistoryPanel({ history, onClear }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="history-panel">
        <div className="history-header">
          <h3>История вычислений</h3>
          <button onClick={onClear} className="clear-history-btn" title="Очистить историю">
            ✕
          </button>
        </div>
        <div className="history-empty">История пуста</div>
      </div>
    );
  }

  return (
    <div className="history-panel">
      <div className="history-header">
        <h3>История вычислений</h3>
        <button onClick={onClear} className="clear-history-btn" title="Очистить историю">
          ✕
        </button>
      </div>
      <div className="history-list">
        {history.slice().reverse().map((item, index) => (
          <div key={index} className="history-item">
            <div className="history-expression">{item.expression}</div>
            <div className="history-result">= {item.result}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

