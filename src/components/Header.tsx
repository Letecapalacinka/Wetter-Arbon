import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white p-4 shadow-lg">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold">Wetter Arbon</h1>
        <p className="text-sm mt-1">Ihr lokaler Wetterdienst</p>
      </div>
    </header>
  );
};

export default Header;
