import { WeatherData } from './types';

export const mockWeatherData: Record<string, WeatherData> = {
  'San Francisco': {
    city: 'San Francisco',
    country: 'US',
    temp: 28,
    feelsLike: 30,
    condition: 'Sunny',
    humidity: 45,
    windSpeed: 12,
    uvIndex: 7,
    visibility: 10,
    aqi: 42,
    aqiStatus: 'Good Condition',
    sunrise: '06:14',
    sunset: '19:52',
    hourly: [
      { time: 'Now', temp: 28, condition: 'Sunny', precip: 0 },
      { time: '1 PM', temp: 29, condition: 'Sunny', precip: 0 },
      { time: '2 PM', temp: 30, condition: 'Sunny', precip: 0 },
      { time: '3 PM', temp: 29, condition: 'Sunny', precip: 0 },
      { time: '4 PM', temp: 28, condition: 'Partly Cloudy', precip: 5 },
    ],
    daily: [
      { day: 'Today', high: 30, low: 20, condition: 'Sunny' },
      { day: 'Tue', high: 29, low: 19, condition: 'Sunny' },
      { day: 'Wed', high: 26, low: 18, condition: 'Partly Cloudy' },
    ]
  },
  'London': {
    city: 'London',
    country: 'UK',
    temp: 18,
    feelsLike: 16,
    condition: 'Rainy',
    humidity: 82,
    windSpeed: 22,
    uvIndex: 2,
    visibility: 8,
    aqi: 42,
    aqiStatus: 'Good',
    sunrise: '05:42',
    sunset: '20:15',
    hourly: [
      { time: 'Now', temp: 18, condition: 'Rainy', precip: 75 },
      { time: '3 PM', temp: 17, condition: 'Rainy', precip: 60 },
      { time: '4 PM', temp: 16, condition: 'Rainy', precip: 80 },
      { time: '5 PM', temp: 15, condition: 'Rainy', precip: 85 },
    ],
    daily: [
      { day: 'Mon', high: 18, low: 12, condition: 'Rainy' },
      { day: 'Tue', high: 14, low: 10, condition: 'Rainy' },
      { day: 'Wed', high: 21, low: 14, condition: 'Partly Cloudy' },
    ]
  },
  'Seattle': {
    city: 'Seattle',
    country: 'US',
    temp: 22,
    feelsLike: 21,
    condition: 'Partly Cloudy',
    humidity: 55,
    windSpeed: 10,
    uvIndex: 4,
    visibility: 12,
    aqi: 32,
    aqiStatus: 'Good',
    sunrise: '06:12',
    sunset: '20:05',
    hourly: [
      { time: 'Now', temp: 22, condition: 'Sunny', precip: 0 },
      { time: '10 AM', temp: 21, condition: 'Partly Cloudy', precip: 10 },
      { time: '11 AM', temp: 22, condition: 'Partly Cloudy', precip: 10 },
      { time: '12 PM', temp: 23, condition: 'Sunny', precip: 0 },
    ],
    daily: [
      { day: 'Tue', high: 24, low: 12, condition: 'Sunny' },
      { day: 'Wed', high: 22, low: 14, condition: 'Partly Cloudy' },
      { day: 'Thu', high: 19, low: 11, condition: 'Partly Cloudy' },
    ]
  }
};
