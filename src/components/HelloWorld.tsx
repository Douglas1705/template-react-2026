// src/components/HelloWorld.tsx
import { useState } from 'react';

type HelloWorldProps = {
  name?: string;
};

export function HelloWorld({ name = 'React 2026' }: HelloWorldProps) {
  const [count, setCount] = useState(0);

  return (
    <section className="p-4 border border-gray-300 rounded-lg shadow-sm">
      <h1 className="text-2xl font-bold mb-2">🚀 Olá, {name}!</h1>
      <p className="text-gray-600 mb-4">
        Este é um template de componente com Vite + TypeScript + Tailwind.
      </p>

      <button
        onClick={() => setCount((c) => c + 1)}
        className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
      >
        Cliquei {count} vezes
      </button>
    </section>
  );
}
