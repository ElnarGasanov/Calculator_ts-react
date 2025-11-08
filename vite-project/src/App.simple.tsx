// Упрощенная версия для диагностики
import './App.css'

function App() {
  console.log('App component rendered');
  
  return (
    <div className="app" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '30px' }}>
        Калькулятор
      </h1>
      <div style={{ 
        background: 'linear-gradient(145deg, #2d3748, #1a202c)', 
        padding: '20px', 
        borderRadius: '20px',
        minWidth: '300px'
      }}>
        <div style={{ 
          background: '#1a202c', 
          padding: '20px', 
          borderRadius: '10px',
          marginBottom: '20px',
          color: 'white',
          fontSize: '2rem',
          textAlign: 'right',
          fontFamily: 'monospace'
        }}>
          0
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '12px'
        }}>
          {['AC', 'C', '⌫', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', '.', '='].map(btn => (
            <button
              key={btn}
              style={{
                padding: '20px',
                fontSize: '1.5rem',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                color: 'white',
                background: '#4a5568'
              }}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App

