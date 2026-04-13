// components/Calculator.js
import { useState } from 'react'

export default function Calculator() {
  const [display, setDisplay] = useState('')

  const handleButton = (value) => {
    setDisplay((prev) => prev + value)
  }

  const handleClear = () => {
    setDisplay('')
  }

  const handleEquals = () => {
    try {
      const result = eval(display)
      setDisplay(String(result))
    } catch {
      setDisplay('Error')
    }
  }

  const buttonStyle = {
    padding: '16px',
    fontSize: '18px',
    margin: '4px',
    width: '60px',
    cursor: 'pointer',
  }

  return (
    <div style={{ display: 'inline-block', padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginTop: '40px' }}>
      <h2>Calculator</h2>
      <input
        data-cy="display"
        readOnly
        value={display}
        style={{ width: '100%', fontSize: '24px', padding: '8px', marginBottom: '12px', textAlign: 'right', boxSizing: 'border-box' }}
      />
      <div>
        {[7, 8, 9].map(n => (
          <button key={n} style={buttonStyle} onClick={() => handleButton(String(n))}>{n}</button>
        ))}
        <button style={buttonStyle} onClick={() => handleButton('/')}>/</button>
      </div>
      <div>
        {[4, 5, 6].map(n => (
          <button key={n} style={buttonStyle} onClick={() => handleButton(String(n))}>{n}</button>
        ))}
        <button style={buttonStyle} onClick={() => handleButton('*')}>*</button>
      </div>
      <div>
        {[1, 2, 3].map(n => (
          <button key={n} style={buttonStyle} onClick={() => handleButton(String(n))}>{n}</button>
        ))}
        <button style={buttonStyle} onClick={() => handleButton('-')}>-</button>
      </div>
      <div>
        <button style={buttonStyle} onClick={() => handleButton('0')}>0</button>
        <button style={buttonStyle} onClick={handleClear}>C</button>
        <button style={buttonStyle} onClick={handleEquals}>=</button>
        <button style={buttonStyle} onClick={() => handleButton('+')}>+</button>
        <button style={buttonStyle} onClick={() => handleButton('e')}>E</button>
      </div>
    </div>
  )
}