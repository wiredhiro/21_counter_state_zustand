// store.ts
import { create } from "zustand"; // インポートの修正

// ストアの型を定義
interface CounterState {
    count: number;
    increment: () => void;
    decrement: () => void;
}

// Zustandのストアを作成
const useCounterStore = create<CounterState>((set) => ({
    count: 0,
    increment: () =>
        set((state) => ({
            ...state,
            count: state.count + 1,
        })),
    decrement: () =>
        set((state) => ({
            ...state,
            count: state.count - 1,
        })),
}));

export default useCounterStore;