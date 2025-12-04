import React from 'react';
import { Header, Footer } from '../components';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Über uns</h2>
          <p className="text-gray-600 mb-4">
            Wetter Arbon ist Ihr zuverlässiger lokaler Wetterdienst für die Region Arbon.
          </p>
          <p className="text-gray-600">
            Wir bieten aktuelle Wetterinformationen und Vorhersagen für Ihre Planung.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
