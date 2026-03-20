import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Droplets, Wind, Sun, Eye, Sparkles, Sunrise, Sunset, CloudSun } from 'lucide-react';
import { WeatherData } from '../types';
import { GlassCard, Badge, cn } from '../components/UI';
import { generateWeatherInsight } from '../services/geminiService';

export const HomeScreen = ({ weather }: { weather: WeatherData }) => {
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(true);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const text = await generateWeatherInsight(weather);
      setInsight(text);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, [weather]);

  const getBackground = (condition: string) => {
    switch (condition) {
      case 'Sunny': return 'from-[#FF8C42] via-[#FF4D8D] to-[#8B5CF6]';
      case 'Rainy': return 'from-[#0F172A] via-[#475569] to-[#64748B]';
      case 'Hazy': return 'from-[#DC2626] via-[#EA580C] to-[#0b1326]';
      case 'Thunderstorm': return 'from-[#1a103d] via-[#0b1326] to-[#000000]';
      default: return 'from-[#0F172A] via-[#2E1065] to-[#000000]';
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn("min-h-screen pb-32 pt-20 px-6 bg-gradient-to-b transition-colors duration-1000", getBackground(weather.condition))}
    >
      <header className="flex flex-col items-center mb-12">
        <Badge className="mb-8">
          <MapPin className="w-3 h-3 text-primary" />
          <span className="text-sm font-medium">{weather.city}, {weather.country}</span>
        </Badge>
        
        <div className="relative flex flex-col items-center">
          <h1 className="font-headline italic text-[120px] leading-none text-white tracking-tighter drop-shadow-2xl">
            {weather.temp}°
          </h1>
          <p className="font-body text-lg text-white/90 mt-2">Feels like {weather.feelsLike}° · C</p>
          <div className="mt-6">
            <Badge className="border-primary/40 px-6">
              <span className="text-xl">☀️</span>
              <span className="font-semibold tracking-wide text-white uppercase text-xs">{weather.condition}</span>
            </Badge>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-3 mb-8">
        <div className="glass-panel p-3 rounded-full flex items-center gap-3">
          <Droplets className="w-5 h-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-[10px] text-white/60 uppercase font-bold tracking-tighter">Humidity</span>
            <span className="text-sm font-bold">{weather.humidity}%</span>
          </div>
        </div>
        <div className="glass-panel p-3 rounded-full flex items-center gap-3">
          <Wind className="w-5 h-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-[10px] text-white/60 uppercase font-bold tracking-tighter">Wind</span>
            <span className="text-sm font-bold">{weather.windSpeed} km/h</span>
          </div>
        </div>
        <div className="glass-panel p-3 rounded-full flex items-center gap-3">
          <Sun className="w-5 h-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-[10px] text-white/60 uppercase font-bold tracking-tighter">UV Index</span>
            <span className="text-sm font-bold">{weather.uvIndex}</span>
          </div>
        </div>
        <div className="glass-panel p-3 rounded-full flex items-center gap-3">
          <Eye className="w-5 h-5 text-primary" />
          <div className="flex flex-col">
            <span className="text-[10px] text-white/60 uppercase font-bold tracking-tighter">Visibility</span>
            <span className="text-sm font-bold">{weather.visibility} km</span>
          </div>
        </div>
      </section>

      <GlassCard className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary fill-current" />
          <span className="font-body text-[10px] uppercase tracking-widest text-primary font-bold">AI Daily Insight</span>
        </div>
        <p className={cn("text-white/90 leading-relaxed mb-6 font-medium", loadingInsight && "animate-pulse")}>
          {loadingInsight ? "Analyzing atmospheric patterns..." : insight}
        </p>
        <div className="flex flex-wrap gap-2">
          {['Apply SPF 50+', 'Stay Hydrated', 'Light Clothing'].map(chip => (
            <span key={chip} className="bg-white/10 px-3 py-1.5 rounded-full text-[10px] font-bold border border-white/5">
              {chip}
            </span>
          ))}
        </div>
      </GlassCard>

      <section className="mb-8">
        <h3 className="font-body text-[10px] uppercase tracking-[0.2em] text-white/60 mb-4 px-1">Hourly Forecast</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar py-2">
          {weather.hourly.map((h, i) => (
            <div key={i} className={cn(
              "flex-none w-16 glass-panel rounded-full py-4 flex flex-col items-center justify-between",
              h.time === 'Now' && "border-primary/30 bg-primary/10"
            )}>
              <span className="text-[10px] font-bold">{h.time}</span>
              <span className="text-xl">☀️</span>
              <div className="text-center">
                <span className="block text-sm font-bold">{h.temp}°</span>
                <span className="text-[8px] text-white/50">{h.precip}%</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <GlassCard className="mb-8">
        <h3 className="font-body text-[10px] uppercase tracking-[0.2em] text-white/60 mb-6 px-1">5-Day Forecast</h3>
        <div className="space-y-6">
          {weather.daily.map((d, i) => (
            <div key={i} className="flex items-center justify-between">
              <span className="w-12 text-sm font-bold">{d.day}</span>
              <span className="text-xl">☀️</span>
              <div className="flex-1 px-4">
                <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-primary to-orange-400 rounded-full" 
                    style={{ width: `${(d.high / 40) * 100}%`, marginLeft: '10%' }}
                  />
                </div>
              </div>
              <div className="w-16 text-right space-x-2">
                <span className="text-sm font-bold text-white/40">{d.low}°</span>
                <span className="text-sm font-bold">{d.high}°</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <section className="grid grid-cols-2 gap-4">
        <GlassCard className="h-40 flex flex-col justify-between p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">AQI Index</span>
          </div>
          <div>
            <span className="text-4xl font-headline italic">{weather.aqi}</span>
            <p className="text-[10px] font-bold text-green-300 mt-1 uppercase tracking-tighter">{weather.aqiStatus}</p>
          </div>
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-green-400" style={{ width: `${weather.aqi}%` }} />
          </div>
        </GlassCard>
        <GlassCard className="h-40 flex flex-col justify-between p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-white/60">Sun Cycle</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Sunrise className="w-3 h-3 text-primary" />
              <span className="text-sm font-bold">{weather.sunrise}</span>
            </div>
            <div className="flex items-center justify-between">
              <Sunset className="w-3 h-3 text-primary" />
              <span className="text-sm font-bold">{weather.sunset}</span>
            </div>
          </div>
          <div className="relative h-4 overflow-hidden">
            <svg className="w-full h-full stroke-primary fill-none opacity-40" viewBox="0 0 100 20">
              <path d="M0 20 C20 0, 80 0, 100 20" strokeWidth="2" />
            </svg>
          </div>
        </GlassCard>
      </section>
    </motion.div>
  );
};
