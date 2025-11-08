import { useEffect } from 'react'
import Calculator from './components/Calculator'
import './App.css'

function App() {
  useEffect(() => {
    console.log('App component rendered')
  }, [])

  return (
    <div className="app">
      <h1 className="app-title">Калькулятор</h1>
      <Calculator />
    </div>
  )
}

export default App
