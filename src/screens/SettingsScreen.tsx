import { motion } from 'motion/react';
import { ArrowLeft, Thermometer, Moon, Umbrella, Sun, Wind, Bell, Info, Cpu, RotateCcw } from 'lucide-react';
import { GlassCard } from '../components/UI';

export const SettingsScreen = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-32 pt-20 px-6 bg-gradient-to-br from-[#FF8C42] via-[#FF4D8D] to-[#8B5CF6] bg-opacity-30"
    >
      <header className="flex flex-col items-start mb-8">
        <div className="flex items-center gap-4 mb-2">
          <button className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-white/5 transition-colors">
            <ArrowLeft className="w-6 h-6 text-amber-400" />
          </button>
          <h1 className="font-headline italic text-4xl text-amber-50 tracking-tight">Settings</h1>
        </div>
        <p className="text-on-surface-variant font-body text-base px-12">Customize your experience</p>
      </header>

      <div className="space-y-6">
        <section className="glass-panel p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Thermometer className="w-6 h-6 text-primary" />
            <div>
              <h3 className="text-lg font-semibold text-on-surface">Temperature Unit</h3>
              <p className="text-sm text-on-surface-variant">Default unit for forecasts</p>
            </div>
          </div>
          <div className="flex bg-surface-container-highest p-1 rounded-full w-24 relative">
            <div className="absolute inset-y-1 left-1 w-[44px] bg-primary rounded-full" />
            <button className="relative z-10 w-full text-xs font-bold text-on-primary py-1">°C</button>
            <button className="relative z-10 w-full text-xs font-bold text-on-surface-variant py-1">°F</button>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-4">
          {[
            { icon: Moon, title: 'Dark Background Boost', desc: 'Deepen gradients for night-time use' },
            { icon: Umbrella, title: 'Rain Alerts', desc: 'Get notified before rain events' },
            { icon: Sun, title: 'Extreme Heat Alerts', desc: 'Alert when UV > 8 or Temp > 40°C' },
            { icon: Wind, title: 'AQI Alerts', desc: 'Notify when air quality is poor' },
          ].map((item, i) => (
            <label key={i} className="glass-panel p-6 flex items-center justify-between cursor-pointer">
              <div className="flex gap-4">
                <item.icon className="w-6 h-6 text-secondary" />
                <div>
                  <h3 className="text-lg font-semibold text-on-surface">{item.title}</h3>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
              <div className="relative inline-flex items-center">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </div>
            </label>
          ))}

          <label className="glass-panel p-6 flex items-center justify-between cursor-pointer">
            <div className="flex gap-4">
              <Bell className="w-6 h-6 text-secondary" />
              <div>
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-semibold text-on-surface">Daily Summary</h3>
                  <span className="px-2 py-0.5 rounded-full bg-primary-container text-primary text-[10px] font-bold uppercase">Recommended</span>
                </div>
                <p className="text-sm text-on-surface-variant">Morning briefing at 7 AM</p>
              </div>
            </div>
            <div className="relative inline-flex items-center">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface-container-highest rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
            </div>
          </label>
        </div>

        <div className="pt-8 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant ml-2 opacity-60">System Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="glass-panel bg-white/5 p-5 flex items-center gap-4">
              <Info className="w-5 h-5 text-outline" />
              <div>
                <p className="text-xs text-on-surface-variant font-medium">App Version</p>
                <p className="text-on-surface font-semibold">2.0.1 (Build 2025.03)</p>
              </div>
            </div>
            <div className="glass-panel bg-white/5 p-5 flex items-center gap-4">
              <Cpu className="w-5 h-5 text-outline" />
              <div>
                <p className="text-xs text-on-surface-variant font-medium">AI Model</p>
                <p className="text-on-surface font-semibold">Skyline AI Engine v2.0</p>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex justify-center">
          <button className="flex items-center gap-2 text-error hover:bg-error/10 px-6 py-3 rounded-full transition-colors">
            <RotateCcw className="w-5 h-5" />
            <span className="font-bold tracking-wide">Reset to Defaults</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
