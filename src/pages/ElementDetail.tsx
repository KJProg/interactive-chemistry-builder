import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Beaker, Atom, Zap, Hash, Layers, CircleDot, Info } from 'lucide-react';
import { getElementBySymbol, elementCategories } from '@/data/elements';
import { useElements } from '@/contexts/ElementsContext';

export default function ElementDetail() {
  const { symbol } = useParams<{ symbol: string }>();
  const navigate = useNavigate();
  const { addElement } = useElements();
  const element = symbol ? getElementBySymbol(symbol) : undefined;

  if (!element) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 font-mono">Element not found</p>
          <button
            onClick={() => navigate('/')}
            className="mt-4 text-sm text-black underline"
          >
            Back to Periodic Table
          </button>
        </div>
      </div>
    );
  }

  const category = elementCategories[element.category];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-32">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-black transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Periodic Table
        </button>

        {/* Hero Section */}
        <div className="flex flex-col md:flex-row items-start gap-8 mb-10">
          {/* Symbol Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-40 h-40 rounded-2xl flex flex-col items-center justify-center border-2 flex-shrink-0"
            style={{
              borderColor: element.color,
              backgroundColor: `${element.color}08`,
            }}
          >
            <span className="text-[10px] font-mono text-gray-400">{element.atomicNumber}</span>
            <span
              className="text-6xl font-bold font-mono"
              style={{ color: element.color }}
            >
              {element.symbol}
            </span>
            <span className="text-xs font-mono uppercase text-gray-500 mt-1">{element.name}</span>
          </motion.div>

          {/* Info */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: `${category?.color}15`,
                    color: category?.color,
                  }}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: category?.color }}
                  />
                  {category?.label}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">{element.name}</h1>
              <p className="text-gray-500 mt-2 font-mono">Atomic Number: {element.atomicNumber}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 flex gap-3"
            >
              <button
                onClick={() => addElement(element)}
                className="bg-black text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors flex items-center gap-2"
              >
                <Beaker className="w-4 h-4" />
                Add to Beaker
              </button>
              <button
                onClick={() => navigate('/lab')}
                className="border border-[#E5E5E5] px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                Go to Lab
              </button>
            </motion.div>
          </div>
        </div>

        {/* Properties Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3"
        >
          <PropertyCard
            icon={Hash}
            label="Atomic Mass"
            value={`${element.atomicMass} u`}
            color={element.color}
          />
          <PropertyCard
            icon={Zap}
            label="Electronegativity"
            value={element.electronegativity?.toString() || 'N/A'}
            color={element.color}
          />
          <PropertyCard
            icon={CircleDot}
            label="Valence Electrons"
            value={String(element.valenceElectrons)}
            color={element.color}
          />
          <PropertyCard
            icon={Layers}
            label="Group"
            value={String(element.group)}
            color={element.color}
          />
          <PropertyCard
            icon={Atom}
            label="Period"
            value={String(element.period)}
            color={element.color}
          />
          <PropertyCard
            icon={Info}
            label="Category"
            value={category?.label || element.category}
            color={element.color}
          />
        </motion.div>

        {/* Electron Configuration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-gray-50 rounded-xl p-6"
        >
          <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-4 font-mono flex items-center gap-2">
            <Atom className="w-4 h-4" />
            Electron Configuration
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            {element.electronConfiguration.split(' ').map((part, i) => (
              <span
                key={i}
                className="bg-white px-3 py-1.5 rounded-lg font-mono text-sm border border-[#E5E5E5]"
              >
                {part}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Quick Facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h3 className="text-lg font-bold mb-4">Quick Facts</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FactCard
              title="Position in Periodic Table"
              description={`Located in Period ${element.period}, Group ${element.group}. Elements in the same group share similar chemical properties due to having the same number of valence electrons.`}
              color={element.color}
            />
            <FactCard
              title="Chemical Behavior"
              description={`With ${element.valenceElectrons} valence electron${element.valenceElectrons !== 1 ? 's' : ''}, ${element.name} tends to ${element.valenceElectrons < 4 ? 'donate' : 'accept or share'} electrons in chemical reactions.`}
              color={element.color}
            />
            <FactCard
              title="Bonding Tendency"
              description={`${element.name} typically forms ${element.category.includes('metal') ? 'ionic bonds by losing electrons' : element.category === 'nonmetal' ? 'covalent bonds by sharing electrons' : 'various bond types depending on the partner element'}.`}
              color={element.color}
            />
            <FactCard
              title="Electronegativity"
              description={element.electronegativity
                ? `With an electronegativity of ${element.electronegativity}, ${element.name} has a ${element.electronegativity > 2 ? 'strong' : 'moderate'} attraction for electrons in a chemical bond.`
                : `${element.name} is a noble gas with a complete electron shell, making it chemically inert under standard conditions.`
              }
              color={element.color}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function PropertyCard({
  icon: Icon,
  label,
  value,
  color,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  return (
    <div
      className="bg-gray-50 rounded-xl p-4 border border-transparent hover:border-gray-200 transition-colors"
      style={{ borderLeftColor: color, borderLeftWidth: '3px' }}
    >
      <Icon className="w-4 h-4 text-gray-400 mb-2" />
      <p className="text-xs text-gray-400 font-mono uppercase">{label}</p>
      <p className="text-lg font-bold font-mono mt-0.5">{value}</p>
    </div>
  );
}

function FactCard({
  title,
  description,
  color,
}: {
  title: string;
  description: string;
  color: string;
}) {
  return (
    <div className="bg-white border border-[#E5E5E5] rounded-xl p-5 hover:border-gray-300 transition-colors">
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-2 h-2 rounded-full"
          style={{ backgroundColor: color }}
        />
        <h4 className="font-medium text-sm">{title}</h4>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
    </div>
  );
}
