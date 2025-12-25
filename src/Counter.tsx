// Counter.tsx
import React from "react";
import useCounterStore from "./store";

const Counter: React.FC = () => {
    // Zustandのストアから状態とアクションを取得
    const { count, increment, decrement } = useCounterStore();

    return (
        <div>
            <h1>Counter: {count}</h1>
            <button onClick={increment}>+1</button>
            <button onClick={decrement}>-1</button>
        </div>
    );
};

export default Counter;