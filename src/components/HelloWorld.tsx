// src/components/HelloWorld.tsx
import { useState } from 'react';

type HelloWorldProps = {
  name?: string;
};

export function HelloWorld({ name = 'React 2026' }: HelloWorldProps) {
  const [count, setCount] = useState(0);

  return (
    <section style={{ padding: '1rem', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h1>🚀 Olá, {name}!</h1>
      <p>Este é um template de componente com Vite + TypeScript.</p>

      <button
        onClick={() => setCount((c) => c + 1)}
        style={{
          padding: '0.5rem 1rem',
          backgroundColor: '#646cff',
          color: '#fff',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Cliquei {count} vezes
      </button>
    </section>
  );
}
