import React from 'react';
import { Header, Footer, WeatherCard } from '../components';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <WeatherCard temperature={18} condition="Sonnig" humidity={65} />
          <WeatherCard temperature={15} condition="Bewölkt" humidity={72} />
          <WeatherCard temperature={12} condition="Regnerisch" humidity={85} />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
