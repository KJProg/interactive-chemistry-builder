import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FlaskConical, Zap, Atom, Sparkles, X, BookOpen } from 'lucide-react';
import { compounds } from '@/data/compounds';
import { getElementBySymbol } from '@/data/elements';
import { useElements } from '@/contexts/ElementsContext';
import type { Compound } from '@/types';

export default function CompoundLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompound, setSelectedCompound] = useState<Compound | null>(null);
  const { addElement, clearElements } = useElements();

  const filteredCompounds = compounds.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.formula.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.elements.some((e) => e.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleLoadToLab = (compound: Compound) => {
    clearElements();
    compound.elements.forEach((symbol) => {
      const element = getElementBySymbol(symbol);
      if (element) {
        // Count occurrences in formula
        const regex = new RegExp(symbol + '(\\d*)');
        const match = compound.formula.match(regex);
        const count = match && match[1] ? parseInt(match[1]) : 1;
        for (let i = 0; i < count; i++) {
          addElement(element);
        }
      }
    });
    window.location.href = '/lab';
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="pt-8 pb-6 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-black">
              Compound Library
            </h1>
            <p className="text-gray-500 mt-2 text-base">
              Explore common chemical compounds. Load any compound into the Lab to study its properties.
            </p>
          </div>

          {/* Search */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search compounds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-[#E5E5E5] rounded-lg text-sm font-mono focus:outline-none focus:border-black transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-gray-400 hover:text-black" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Compounds Grid */}
      <div className="px-4 sm:px-6 lg:px-8 pb-32 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCompounds.map((compound, index) => (
            <motion.div
              key={compound.formula}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedCompound(compound)}
              className="bg-white border border-[#E5E5E5] rounded-xl p-5 cursor-pointer hover:border-black hover:shadow-lg transition-all duration-200 group"
            >
              {/* Formula Badge */}
              <div className="flex items-start justify-between mb-4">
                <div className="bg-black text-white px-3 py-1.5 rounded-lg font-mono font-bold text-lg group-hover:bg-gray-800 transition-colors">
                  {compound.formula}
                </div>
                <span className="text-xs text-gray-400 font-mono uppercase bg-gray-100 px-2 py-1 rounded">
                  {compound.bondType}
                </span>
              </div>

              {/* Name */}
              <h3 className="text-lg font-bold mb-2 group-hover:translate-x-1 transition-transform">
                {compound.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 line-clamp-2 mb-4">
                {compound.description}
              </p>

              {/* Element Pills */}
              <div className="flex items-center gap-2 flex-wrap">
                {compound.elements.map((symbol) => {
                  const element = getElementBySymbol(symbol);
                  return (
                    <span
                      key={symbol}
                      className="inline-flex items-center gap-1 text-xs font-mono bg-gray-100 px-2 py-1 rounded-md"
                    >
                      <span
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: element?.color || '#999' }}
                      />
                      {symbol}
                    </span>
                  );
                })}
              </div>

              {/* Molecular Weight */}
              <div className="mt-4 pt-3 border-t border-[#E5E5E5] flex items-center justify-between">
                <span className="text-xs text-gray-400 font-mono">
                  {compound.molecularWeight} u
                </span>
                <span className="text-xs text-gray-400 font-mono flex items-center gap-1">
                  <FlaskConical className="w-3 h-3" />
                  {compound.uses.length} uses
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredCompounds.length === 0 && (
          <div className="text-center py-16">
            <Search className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 font-mono">No compounds found</p>
            <p className="text-gray-300 text-sm mt-1">Try a different search term</p>
          </div>
        )}
      </div>

      {/* Compound Detail Modal */}
      <AnimatePresence>
        {selectedCompound && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setSelectedCompound(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-[#E5E5E5]">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="bg-black text-white px-4 py-2 rounded-lg font-mono font-bold text-2xl inline-block mb-3">
                      {selectedCompound.formula}
                    </div>
                    <h2 className="text-2xl font-bold">{selectedCompound.name}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedCompound(null)}
                    className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">
                {/* Description */}
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2 font-mono flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Description
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{selectedCompound.description}</p>
                </div>

                {/* Properties */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3">
                    <Zap className="w-4 h-4 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-400 font-mono">Bond Type</p>
                    <p className="text-sm font-medium">{selectedCompound.bondType}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <Atom className="w-4 h-4 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-400 font-mono">Molecular Weight</p>
                    <p className="text-sm font-medium">{selectedCompound.molecularWeight} u</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <FlaskConical className="w-4 h-4 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-400 font-mono">Structure</p>
                    <p className="text-sm font-medium capitalize">{selectedCompound.structure}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3">
                    <Sparkles className="w-4 h-4 text-gray-400 mb-2" />
                    <p className="text-xs text-gray-400 font-mono">Elements</p>
                    <p className="text-sm font-medium">{selectedCompound.elements.join(', ')}</p>
                  </div>
                </div>

                {/* Uses */}
                <div>
                  <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3 font-mono">
                    Common Uses
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCompound.uses.map((use, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 px-3 py-1.5 rounded-lg text-sm font-mono"
                      >
                        {use}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Fun Fact */}
                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Sparkles className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-medium text-cyan-700 mb-1">Did you know?</h4>
                      <p className="text-sm text-gray-600">{selectedCompound.funFact}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-[#E5E5E5]">
                <button
                  onClick={() => handleLoadToLab(selectedCompound)}
                  className="w-full bg-black text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors"
                >
                  <FlaskConical className="w-4 h-4" />
                  Load in Lab
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
