import React from 'react';
import HexagonGrid from './components/LoadingDisplay/HexagonBackground/HexagonGrid';

const App: React.FC = () => {
  return (
    <main className="relative w-full h-screen bg-[#050b14] overflow-hidden">
      {/* Background Layer (Hexagon Grid Only) */}
      <div className="fixed inset-0 z-0">
        <HexagonGrid />
      </div>
    </main>
  );
};

export default App;