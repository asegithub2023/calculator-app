import React, { useState } from 'react';
import Display from './Display';
import Button from './Button';

const Calculator: React.FC = () => {
  const [input, setInput] = useState('');

  const handleClick = (value: string) => {
    setInput(prev => prev + value);
  };

  const calculate = () => {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput('Error');
    }
  };

  const clear = () => setInput('');
  const deleteLast = () => setInput(prev => prev.slice(0, -1));

  return (
    <div className="calculator">
      <Display value={input} />

      <div className="buttons">
        <Button label="AC" onClick={clear} className="action" />
        <Button label="DEL" onClick={deleteLast} className="action" />
        <Button label="/" onClick={() => handleClick('/')} className="operator" />

        <Button label="7" onClick={() => handleClick('7')} />
        <Button label="8" onClick={() => handleClick('8')} />
        <Button label="9" onClick={() => handleClick('9')} />
        <Button label="*" onClick={() => handleClick('*')} className="operator" />

        <Button label="4" onClick={() => handleClick('4')} />
        <Button label="5" onClick={() => handleClick('5')} />
        <Button label="6" onClick={() => handleClick('6')} className="operator" />

        <Button label="1" onClick={() => handleClick('1')} />
        <Button label="2" onClick={() => handleClick('2')} />
        <Button label="3" onClick={() => handleClick('3')} className="operator" />

        <Button label="0" onClick={() => handleClick('0')} />
        <Button label="." onClick={() => handleClick('.')} />
        <Button label="=" onClick={calculate} className="equal" />
        <Button label="+" onClick={() => handleClick('+')} className="operator" />
      </div>
    </div>
  );
};

export default Calculator;
