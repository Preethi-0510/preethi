import React, { useEffect } from 'react';

function App() {

  const callAPI = async () => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos/1');
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      console.log("Data:", data);
    } catch (err) {
      console.error("Error:", err);
    }
  };

  useEffect(() => {

    callAPI();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>CORS Error Demo in React</h2>
      <button onClick={callAPI}>Click to Trigger API Call</button>
    </div>
  );
}

export default App;
