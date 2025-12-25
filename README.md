# Zustand Counter App

Zustandを使った状態管理のサンプルアプリです。

## 機能

- カウンターの数値を表示
- `+1` ボタンで数値を増やす
- `-1` ボタンで数値を減らす

## 技術スタック

- React 18
- TypeScript
- Zustand 5

## ファイル構成

```
src/
├── App.tsx        # メインコンポーネント
├── Counter.tsx    # カウンターUI
└── store.ts       # Zustandストア（状態管理）
```

## セットアップ

```bash
npm install
npm start
```

http://localhost:3000 で確認できます。

## Zustandの使い方

### ストアの定義 (store.ts)

```typescript
import { create } from "zustand";

interface CounterState {
  count: number;
  increment: () => void;
  decrement: () => void;
}

const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));
```

### コンポーネントでの使用 (Counter.tsx)

```typescript
const { count, increment, decrement } = useCounterStore();
```

## 参考

- [Zustand公式ドキュメント](https://docs.pmnd.rs/zustand/getting-started/introduction)
