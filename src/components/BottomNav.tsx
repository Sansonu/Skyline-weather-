import { Home, Search, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from './UI';

export const BottomNav = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: Home, path: '/', label: 'Home' },
    { icon: Search, path: '/cities', label: 'Cities' },
    { icon: Settings, path: '/settings', label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-8 pb-8 pt-4 bg-[#0b1326]/60 backdrop-blur-xl rounded-t-[2rem] shadow-[0_-8px_32px_rgba(238,194,0,0.06)]">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={cn(
              "flex flex-col items-center justify-center p-3 transition-all duration-300 rounded-full",
              isActive ? "bg-primary/10 text-primary scale-110" : "text-slate-500 hover:text-amber-200"
            )}
          >
            <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
            {isActive && <span className="text-[10px] font-bold uppercase tracking-widest mt-1">{item.label}</span>}
          </Link>
        );
      })}
    </nav>
  );
};
