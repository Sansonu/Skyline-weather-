import { motion } from 'motion/react';
import { Search, X, MapPin } from 'lucide-react';
import { mockWeatherData } from '../mockData';
import { GlassCard, cn } from '../components/UI';

export const CitiesScreen = ({ onSelect }: { onSelect: (city: string) => void }) => {
  const cities = Object.values(mockWeatherData);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-32 pt-24 px-6 bg-gradient-to-br from-[#FF8C42] via-[#FF4D8D] to-[#8B5CF6]"
    >
      <section className="mb-8">
        <h2 className="font-headline text-[32px] leading-tight text-white drop-shadow-sm">My Cities</h2>
        <p className="font-body text-base text-white/80 mt-1">Manage your saved locations</p>
      </section>

      <section className="mb-8">
        <div className="glass-panel rounded-full flex items-center px-5 py-3.5 border border-white/10 shadow-lg">
          <Search className="w-5 h-5 text-white/60 mr-3" />
          <input 
            type="text" 
            placeholder="Search for a city..."
            className="bg-transparent border-none p-0 text-white placeholder:text-white/40 focus:ring-0 w-full text-sm font-medium"
          />
        </div>
      </section>

      <section className="space-y-4">
        {cities.map((city) => (
          <motion.div 
            key={city.city}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelect(city.city)}
            className={cn(
              "glass-panel p-5 rounded-[2rem] border border-white/10 shadow-xl relative overflow-hidden cursor-pointer",
              city.city === 'San Francisco' && "border-2 border-primary shadow-[0_8px_32px_rgba(238,194,0,0.15)]"
            )}
          >
            {city.city === 'San Francisco' && (
              <div className="absolute top-0 right-0 p-4">
                <span className="bg-[#4ADE80] text-[#064E3B] text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">Active</span>
              </div>
            )}
            
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-headline text-2xl text-white">{city.city}</h3>
                <p className="text-white/70 text-sm font-medium">{city.country === 'US' ? 'United States' : 'United Kingdom'}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                {city.city !== 'San Francisco' && (
                  <button className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center text-red-200 border border-red-500/20">
                    <X className="w-4 h-4" />
                  </button>
                )}
                <span className="font-headline text-4xl text-white">{city.temp}°</span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  <span className="text-white text-xs font-semibold">{city.condition}</span>
                </div>
                <div className="w-px h-3 bg-white/20" />
                <div className="flex items-center gap-1">
                  <span className="text-white/70 text-xs font-medium uppercase tracking-tight">AQI</span>
                  <span className="text-[#4ADE80] text-xs font-bold">{city.aqi}</span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3 text-white/60" />
                <span className="text-white/80 text-xs font-medium">{city.humidity}%</span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>
    </motion.div>
  );
};
