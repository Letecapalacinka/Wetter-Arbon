import React from 'react';

interface WeatherCardProps {
  temperature: number;
  condition: string;
  humidity: number;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ temperature, condition, humidity }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 m-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Aktuelles Wetter</h2>
      <div className="space-y-2">
        <p className="text-4xl font-bold text-blue-600">{temperature}°C</p>
        <p className="text-lg text-gray-600">{condition}</p>
        <p className="text-sm text-gray-500">Luftfeuchtigkeit: {humidity}%</p>
      </div>
    </div>
  );
};

export default WeatherCard;
