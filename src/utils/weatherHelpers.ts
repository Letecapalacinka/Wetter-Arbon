/**
 * Convert Celsius to Fahrenheit
 * @param celsius - Temperature in Celsius
 * @returns Temperature in Fahrenheit
 */
export const celsiusToFahrenheit = (celsius: number): number => {
  return (celsius * 9) / 5 + 32;
};

/**
 * Get weather icon based on condition
 * @param condition - Weather condition string
 * @returns Icon identifier
 */
export const getWeatherIcon = (condition: string): string => {
  const conditions: Record<string, string> = {
    'Sonnig': '☀️',
    'Bewölkt': '☁️',
    'Regnerisch': '🌧️',
    'Schnee': '❄️',
    'Gewitter': '⛈️',
  };
  return conditions[condition] || '🌤️';
};
