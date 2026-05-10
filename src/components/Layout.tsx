import { useLocation, useNavigate } from 'react-router-dom';
import { FlaskConical, Grid3X3, BookOpen, Atom, Trash2, Minus, Plus } from 'lucide-react';
import { useElements } from '@/contexts/ElementsContext';
import { motion, AnimatePresence } from 'framer-motion';

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { selectedElements, clearElements, updateQuantity, beakerVisible } = useElements();

  const navItems = [
    { path: '/', label: 'Elements', icon: Grid3X3 },
    { path: '/lab', label: 'My Lab', icon: FlaskConical },
    { path: '/library', label: 'Library', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-[#E5E5E5]">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <Atom className="w-6 h-6 text-black" />
            <span className="text-lg font-bold tracking-tight font-mono">AtomicArchitect</span>
          </div>

          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-black text-white'
                      : 'text-gray-600 hover:text-black hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-14">
        {children}
      </main>

      {/* Sticky Beaker Bar */}
      <AnimatePresence>
        {beakerVisible && selectedElements.length > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
          >
            <div className="bg-black text-white rounded-2xl px-6 py-3 shadow-2xl flex items-center gap-4 min-w-[320px]">
              <div className="flex-1 flex items-center gap-2 flex-wrap">
                {selectedElements.map((se) => (
                  <motion.div
                    key={se.element.symbol}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="flex items-center gap-1 bg-white/10 rounded-lg px-2 py-1"
                  >
                    <span
                      className="font-mono font-bold text-sm"
                      style={{ color: se.element.color }}
                    >
                      {se.element.symbol}
                    </span>
                    <span className="font-mono text-xs text-white/60">x{se.quantity}</span>
                    <div className="flex items-center ml-1">
                      <button
                        onClick={() => updateQuantity(se.element.symbol, se.quantity - 1)}
                        className="w-4 h-4 flex items-center justify-center rounded hover:bg-white/20 transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => updateQuantity(se.element.symbol, se.quantity + 1)}
                        className="w-4 h-4 flex items-center justify-center rounded hover:bg-white/20 transition-colors ml-0.5"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                <button
                  onClick={() => navigate('/lab')}
                  className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  <FlaskConical className="w-4 h-4" />
                  React
                </button>
                <button
                  onClick={clearElements}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors"
                  title="Clear all"
                >
                  <Trash2 className="w-4 h-4 text-white/60" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
