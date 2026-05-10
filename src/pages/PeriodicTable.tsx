import { useState, useCallback, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Info, X } from 'lucide-react';
import { elements, elementCategories } from '@/data/elements';
import { useElements } from '@/contexts/ElementsContext';
import type { ChemicalElement } from '@/types';

// Periodic table grid positions (period, group) for each element
const elementPositions: Record<number, { row: number; col: number }> = {
  1: { row: 1, col: 1 },   // H
  2: { row: 1, col: 18 },  // He
  3: { row: 2, col: 1 },   // Li
  4: { row: 2, col: 2 },   // Be
  5: { row: 2, col: 13 },  // B
  6: { row: 2, col: 14 },  // C
  7: { row: 2, col: 15 },  // N
  8: { row: 2, col: 16 },  // O
  9: { row: 2, col: 17 },  // F
  10: { row: 2, col: 18 }, // Ne
  11: { row: 3, col: 1 },  // Na
  12: { row: 3, col: 2 },  // Mg
  13: { row: 3, col: 13 }, // Al
  14: { row: 3, col: 14 }, // Si
  15: { row: 3, col: 15 }, // P
  16: { row: 3, col: 16 }, // S
  17: { row: 3, col: 17 }, // Cl
  18: { row: 3, col: 18 }, // Ar
  19: { row: 4, col: 1 },  // K
  20: { row: 4, col: 2 },  // Ca
  21: { row: 4, col: 3 },  // Sc
  22: { row: 4, col: 4 },  // Ti
  23: { row: 4, col: 5 },  // V
  24: { row: 4, col: 6 },  // Cr
  25: { row: 4, col: 7 },  // Mn
  26: { row: 4, col: 8 },  // Fe
  27: { row: 4, col: 9 },  // Co
  28: { row: 4, col: 10 }, // Ni
  29: { row: 4, col: 11 }, // Cu
  30: { row: 4, col: 12 }, // Zn
  31: { row: 4, col: 13 }, // Ga
  32: { row: 4, col: 14 }, // Ge
  33: { row: 4, col: 15 }, // As
  34: { row: 4, col: 16 }, // Se
  35: { row: 4, col: 17 }, // Br
  36: { row: 4, col: 18 }, // Kr
  37: { row: 5, col: 1 },  // Rb
  38: { row: 5, col: 2 },  // Sr
  39: { row: 5, col: 3 },  // Y
  40: { row: 5, col: 4 },  // Zr
  41: { row: 5, col: 5 },  // Nb
  42: { row: 5, col: 6 },  // Mo
  43: { row: 5, col: 7 },  // Tc
  44: { row: 5, col: 8 },  // Ru
  45: { row: 5, col: 9 },  // Rh
  46: { row: 5, col: 10 }, // Pd
  47: { row: 5, col: 11 }, // Ag
  48: { row: 5, col: 12 }, // Cd
  49: { row: 5, col: 13 }, // In
  50: { row: 5, col: 14 }, // Sn
  51: { row: 5, col: 15 }, // Sb
  52: { row: 5, col: 16 }, // Te
  53: { row: 5, col: 17 }, // I
  54: { row: 5, col: 18 }, // Xe
};

const ROWS = 5;
const COLS = 18;

export default function PeriodicTable() {
  const navigate = useNavigate();
  const { addElement, selectedElements } = useElements();
  const [hoveredElement, setHoveredElement] = useState<ChemicalElement | null>(null);
  const [selectedElement, setSelectedElement] = useState<ChemicalElement | null>(null);
  const [showInfo, setShowInfo] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const isSelected = useCallback(
    (symbol: string) => selectedElements.some((se) => se.element.symbol === symbol),
    [selectedElements]
  );

  const getSelectedQuantity = useCallback(
    (symbol: string) => selectedElements.find((se) => se.element.symbol === symbol)?.quantity || 0,
    [selectedElements]
  );

  const handleElementClick = useCallback(
    (element: ChemicalElement, e: React.MouseEvent) => {
      e.stopPropagation();
      addElement(element);
      setSelectedElement(element);
      setShowInfo(true);
    },
    [addElement]
  );

  useEffect(() => {
    const handleClickOutside = () => {
      setShowInfo(false);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const filteredElements = categoryFilter
    ? elements.filter((e) => e.category === categoryFilter)
    : elements;

  // Build grid
  const grid: (ChemicalElement | null)[][] = Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => null)
  );

  filteredElements.forEach((element) => {
    const pos = elementPositions[element.atomicNumber];
    if (pos) {
      grid[pos.row - 1][pos.col - 1] = element;
    }
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Header */}
      <div className="pt-8 pb-4 px-4 sm:px-6 lg:px-8 max-w-[1600px] mx-auto">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
              Periodic Table
            </h1>
            <p className="text-gray-500 mt-2 text-base max-w-xl">
              Click any element to add it to your beaker. Combine elements in the Lab to discover compounds.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
            <Beaker className="w-4 h-4" />
            <span className="font-mono">
              {selectedElements.reduce((sum, se) => sum + se.quantity, 0)} atoms selected
            </span>
          </div>
        </div>

        {/* Category Legend */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setCategoryFilter(null)}
            className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all ${
              categoryFilter === null ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {Object.entries(elementCategories).map(([key, { label, color }]) => (
            <button
              key={key}
              onClick={() => setCategoryFilter(categoryFilter === key ? null : key)}
              className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all flex items-center gap-1.5 ${
                categoryFilter === key ? 'bg-black text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: color }} />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Periodic Table Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-32 max-w-[1600px] mx-auto">
        <div
          ref={gridRef}
          className="grid gap-[3px]"
          style={{
            gridTemplateColumns: `repeat(${COLS}, 1fr)`,
            gridTemplateRows: `repeat(${ROWS}, 1fr)`,
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((element, colIndex) => {
              if (!element) {
                return (
                  <div
                    key={`empty-${rowIndex}-${colIndex}`}
                    className="aspect-square"
                  />
                );
              }

              const selected = isSelected(element.symbol);
              const quantity = getSelectedQuantity(element.symbol);
              const catColor = elementCategories[element.category]?.color || '#999';

              return (
                <motion.div
                  key={element.atomicNumber}
                  whileHover={{ scale: 1.12, zIndex: 20 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative border rounded-sm cursor-pointer transition-colors duration-150 flex flex-col items-center justify-center p-0.5 aspect-square ${
                    selected
                      ? 'bg-black text-white border-black'
                      : 'bg-white text-black border-[#E5E5E5] hover:border-black'
                  }`}
                  onClick={(e) => handleElementClick(element, e)}
                  onMouseEnter={() => setHoveredElement(element)}
                  onMouseLeave={() => setHoveredElement(null)}
                >
                  <span
                    className={`text-[8px] font-mono leading-none absolute top-0.5 left-1 ${
                      selected ? 'text-white/60' : 'text-gray-400'
                    }`}
                  >
                    {element.atomicNumber}
                  </span>
                  <span
                    className="text-sm sm:text-base md:text-lg font-bold font-mono leading-tight"
                    style={!selected ? { color: catColor } : undefined}
                  >
                    {element.symbol}
                  </span>
                  <span
                    className={`text-[7px] sm:text-[8px] font-mono uppercase leading-none mt-0.5 text-center px-0.5 truncate w-full ${
                      selected ? 'text-white/60' : 'text-gray-500'
                    }`}
                  >
                    {element.name}
                  </span>
                  {quantity > 0 && (
                    <span
                      className={`absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] font-mono font-bold flex items-center justify-center ${
                        selected ? 'bg-white text-black' : 'bg-black text-white'
                      }`}
                    >
                      {quantity}
                    </span>
                  )}
                </motion.div>
              );
            })
          )}
        </div>

        {/* Hover Tooltip */}
        <AnimatePresence>
          {hoveredElement && !showInfo && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-4 rounded-xl shadow-2xl z-40 pointer-events-none"
            >
              <div className="flex items-center gap-4">
                <span
                  className="text-4xl font-bold font-mono"
                  style={{ color: hoveredElement.color }}
                >
                  {hoveredElement.symbol}
                </span>
                <div>
                  <p className="font-bold text-lg">{hoveredElement.name}</p>
                  <p className="font-mono text-xs text-white/60">
                    Atomic Mass: {hoveredElement.atomicMass} | Electronegativity:{' '}
                    {hoveredElement.electronegativity || 'N/A'} | Valence:{' '}
                    {hoveredElement.valenceElectrons}
                  </p>
                  <p className="font-mono text-[10px] text-white/40 mt-1">
                    {hoveredElement.electronConfiguration}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Selected Element Info Panel */}
      <AnimatePresence>
        {showInfo && selectedElement && (
          <motion.div
            initial={{ opacity: 0, x: 300 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 300 }}
            className="fixed right-4 top-20 w-80 bg-white border border-[#E5E5E5] rounded-xl shadow-2xl z-50 p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <span
                  className="text-4xl font-bold font-mono"
                  style={{ color: selectedElement.color }}
                >
                  {selectedElement.symbol}
                </span>
                <div>
                  <h3 className="font-bold text-lg">{selectedElement.name}</h3>
                  <p className="font-mono text-xs text-gray-500">
                    {elementCategories[selectedElement.category]?.label}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowInfo(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <InfoRow label="Atomic Number" value={String(selectedElement.atomicNumber)} />
              <InfoRow label="Atomic Mass" value={`${selectedElement.atomicMass} u`} />
              <InfoRow label="Electronegativity" value={String(selectedElement.electronegativity || 'N/A')} />
              <InfoRow label="Valence Electrons" value={String(selectedElement.valenceElectrons)} />
              <InfoRow label="Electron Config" value={selectedElement.electronConfiguration} />
              <InfoRow label="Group" value={String(selectedElement.group)} />
              <InfoRow label="Period" value={String(selectedElement.period)} />
            </div>

            <div className="flex gap-2 mt-5">
              <button
                onClick={() => {
                  addElement(selectedElement);
                }}
                className="flex-1 bg-black text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <Beaker className="w-4 h-4" />
                Add to Beaker
              </button>
              <button
                onClick={() => navigate(`/element/${selectedElement.symbol}`)}
                className="px-4 py-2.5 rounded-lg text-sm font-medium border border-[#E5E5E5] hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Info className="w-4 h-4" />
                Details
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-500 font-mono">{label}</span>
      <span className="text-sm font-medium font-mono">{value}</span>
    </div>
  );
}
