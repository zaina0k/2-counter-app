import { useState } from 'react'
import './App.css'
import Buttons from './components/Buttons'

function App() {

  const [displayValue,SetDisplayValue] = useState(0)

  return (
    <>
    <h2>Current Value: {displayValue}</h2>
      <Buttons SetDisplayValue={SetDisplayValue} value={displayValue}/>
    </>
  )
}

export default App
