import React, { useState } from 'react';

const App = () => {
  const [value1, setValue1] = useState(0);
  const [value2, setValue2] = useState(0);
  const [value3, setValue3] = useState(0);

  const total = Number(value1) + Number(value2) + Number(value3);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Simple Sum Calculator</h2>

      <input
        type="number"
        placeholder="Value 1"
        value={value1}
        onChange={(e) => setValue1(e.target.value)}
        style={{ marginRight: '10px' }}
      />

      <input
        type="number"
        placeholder="Value 2"
        value={value2}
        onChange={(e) => setValue2(e.target.value)}
        style={{ marginRight: '10px' }}
      />

      <input
        type="number"
        placeholder="Value 3"
        value={value3}
        onChange={(e) => setValue3(e.target.value)}
        style={{ marginRight: '10px' }}
      />

      <h3>Total: {total}</h3>
    </div>
  );
};

export default App;
