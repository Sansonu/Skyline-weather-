export type WeatherCondition = 'Sunny' | 'Rainy' | 'Hazy' | 'Thunderstorm' | 'Clear Night' | 'Partly Cloudy';

export interface WeatherData {
  city: string;
  country: string;
  temp: number;
  feelsLike: number;
  condition: WeatherCondition;
  humidity: number;
  windSpeed: number;
  uvIndex: number;
  visibility: number;
  aqi: number;
  aqiStatus: string;
  sunrise: string;
  sunset: string;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
}

export interface HourlyForecast {
  time: string;
  temp: number;
  condition: WeatherCondition;
  precip: number;
}

export interface DailyForecast {
  day: string;
  high: number;
  low: number;
  condition: WeatherCondition;
}
