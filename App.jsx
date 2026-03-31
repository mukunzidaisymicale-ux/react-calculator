import { useState } from 'react';

const buttons = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', '.', '=', '+'
];

function App() {
  const [display, setDisplay] = useState('');

  const handleClick = (value) => {
    if (value === '=') {
      try {
        const result = Function(`return ${display}`)();
        setDisplay(String(result));
      } catch {
        setDisplay('Error');
      }
      return;
    }

    if (value === 'C') {
      setDisplay('');
      return;
    }

    setDisplay((current) => {
      if (current === 'Error') {
        return value;
      }
      return current + value;
    });
  };

  const handleClear = () => setDisplay('');

  return (
    <div className="calculator-page">
      <div className="calculator">
        <div className="display">{display || '0'}</div>
        <button className="button clear" onClick={handleClear}>
          C
        </button>
        <div className="button-grid">
          {buttons.map((button) => (
            <button
              key={button}
              className={`button ${button === '=' ? 'equals' : ''}`}
              onClick={() => handleClick(button)}
            >
              {button}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
