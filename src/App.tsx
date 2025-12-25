// App.tsx
import React from "react";
import Counter from "./Counter";

const App: React.FC = () => {
  return (
      <div>
        <h2>My Zustand Counter</h2>
        <Counter />
      </div>
  );
};

export default App;