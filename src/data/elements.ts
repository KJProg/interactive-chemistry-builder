import type { ChemicalElement } from '@/types';

export const elements: ChemicalElement[] = [
  { atomicNumber: 1, symbol: 'H', name: 'Hydrogen', atomicMass: 1.008, category: 'nonmetal', electronConfiguration: '1s1', electronegativity: 2.2, group: 1, period: 1, valenceElectrons: 1, color: '#FF3D00' },
  { atomicNumber: 2, symbol: 'He', name: 'Helium', atomicMass: 4.003, category: 'noble-gas', electronConfiguration: '1s2', electronegativity: null, group: 18, period: 1, valenceElectrons: 2, color: '#FFD600' },
  { atomicNumber: 3, symbol: 'Li', name: 'Lithium', atomicMass: 6.941, category: 'alkali-metal', electronConfiguration: '[He] 2s1', electronegativity: 0.98, group: 1, period: 2, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 4, symbol: 'Be', name: 'Beryllium', atomicMass: 9.012, category: 'alkaline-earth-metal', electronConfiguration: '[He] 2s2', electronegativity: 1.57, group: 2, period: 2, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 5, symbol: 'B', name: 'Boron', atomicMass: 10.811, category: 'metalloid', electronConfiguration: '[He] 2s2 2p1', electronegativity: 2.04, group: 13, period: 2, valenceElectrons: 3, color: '#9E9E9E' },
  { atomicNumber: 6, symbol: 'C', name: 'Carbon', atomicMass: 12.011, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p2', electronegativity: 2.55, group: 14, period: 2, valenceElectrons: 4, color: '#FF3D00' },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrogen', atomicMass: 14.007, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p3', electronegativity: 3.04, group: 15, period: 2, valenceElectrons: 5, color: '#FF3D00' },
  { atomicNumber: 8, symbol: 'O', name: 'Oxygen', atomicMass: 15.999, category: 'nonmetal', electronConfiguration: '[He] 2s2 2p4', electronegativity: 3.44, group: 16, period: 2, valenceElectrons: 6, color: '#FF3D00' },
  { atomicNumber: 9, symbol: 'F', name: 'Fluorine', atomicMass: 18.998, category: 'halogen', electronConfiguration: '[He] 2s2 2p5', electronegativity: 3.98, group: 17, period: 2, valenceElectrons: 7, color: '#FF3D00' },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neon', atomicMass: 20.180, category: 'noble-gas', electronConfiguration: '[He] 2s2 2p6', electronegativity: null, group: 18, period: 2, valenceElectrons: 8, color: '#FFD600' },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodium', atomicMass: 22.990, category: 'alkali-metal', electronConfiguration: '[Ne] 3s1', electronegativity: 0.93, group: 1, period: 3, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesium', atomicMass: 24.305, category: 'alkaline-earth-metal', electronConfiguration: '[Ne] 3s2', electronegativity: 1.31, group: 2, period: 3, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminum', atomicMass: 26.982, category: 'metal', electronConfiguration: '[Ne] 3s2 3p1', electronegativity: 1.61, group: 13, period: 3, valenceElectrons: 3, color: '#00B8D4' },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicon', atomicMass: 28.086, category: 'metalloid', electronConfiguration: '[Ne] 3s2 3p2', electronegativity: 1.90, group: 14, period: 3, valenceElectrons: 4, color: '#9E9E9E' },
  { atomicNumber: 15, symbol: 'P', name: 'Phosphorus', atomicMass: 30.974, category: 'nonmetal', electronConfiguration: '[Ne] 3s2 3p3', electronegativity: 2.19, group: 15, period: 3, valenceElectrons: 5, color: '#FF3D00' },
  { atomicNumber: 16, symbol: 'S', name: 'Sulfur', atomicMass: 32.065, category: 'nonmetal', electronConfiguration: '[Ne] 3s2 3p4', electronegativity: 2.58, group: 16, period: 3, valenceElectrons: 6, color: '#FF3D00' },
  { atomicNumber: 17, symbol: 'Cl', name: 'Chlorine', atomicMass: 35.453, category: 'halogen', electronConfiguration: '[Ne] 3s2 3p5', electronegativity: 3.16, group: 17, period: 3, valenceElectrons: 7, color: '#FF3D00' },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argon', atomicMass: 39.948, category: 'noble-gas', electronConfiguration: '[Ne] 3s2 3p6', electronegativity: null, group: 18, period: 3, valenceElectrons: 8, color: '#FFD600' },
  { atomicNumber: 19, symbol: 'K', name: 'Potassium', atomicMass: 39.098, category: 'alkali-metal', electronConfiguration: '[Ar] 4s1', electronegativity: 0.82, group: 1, period: 4, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcium', atomicMass: 40.078, category: 'alkaline-earth-metal', electronConfiguration: '[Ar] 4s2', electronegativity: 1.00, group: 2, period: 4, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 21, symbol: 'Sc', name: 'Scandium', atomicMass: 44.956, category: 'transition-metal', electronConfiguration: '[Ar] 3d1 4s2', electronegativity: 1.36, group: 3, period: 4, valenceElectrons: 3, color: '#00B8D4' },
  { atomicNumber: 22, symbol: 'Ti', name: 'Titanium', atomicMass: 47.867, category: 'transition-metal', electronConfiguration: '[Ar] 3d2 4s2', electronegativity: 1.54, group: 4, period: 4, valenceElectrons: 4, color: '#00B8D4' },
  { atomicNumber: 23, symbol: 'V', name: 'Vanadium', atomicMass: 50.942, category: 'transition-metal', electronConfiguration: '[Ar] 3d3 4s2', electronegativity: 1.63, group: 5, period: 4, valenceElectrons: 5, color: '#00B8D4' },
  { atomicNumber: 24, symbol: 'Cr', name: 'Chromium', atomicMass: 51.996, category: 'transition-metal', electronConfiguration: '[Ar] 3d5 4s1', electronegativity: 1.66, group: 6, period: 4, valenceElectrons: 6, color: '#00B8D4' },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganese', atomicMass: 54.938, category: 'transition-metal', electronConfiguration: '[Ar] 3d5 4s2', electronegativity: 1.55, group: 7, period: 4, valenceElectrons: 7, color: '#00B8D4' },
  { atomicNumber: 26, symbol: 'Fe', name: 'Iron', atomicMass: 55.845, category: 'transition-metal', electronConfiguration: '[Ar] 3d6 4s2', electronegativity: 1.83, group: 8, period: 4, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 27, symbol: 'Co', name: 'Cobalt', atomicMass: 58.933, category: 'transition-metal', electronConfiguration: '[Ar] 3d7 4s2', electronegativity: 1.88, group: 9, period: 4, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 28, symbol: 'Ni', name: 'Nickel', atomicMass: 58.693, category: 'transition-metal', electronConfiguration: '[Ar] 3d8 4s2', electronegativity: 1.91, group: 10, period: 4, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 29, symbol: 'Cu', name: 'Copper', atomicMass: 63.546, category: 'transition-metal', electronConfiguration: '[Ar] 3d10 4s1', electronegativity: 1.90, group: 11, period: 4, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', atomicMass: 65.380, category: 'transition-metal', electronConfiguration: '[Ar] 3d10 4s2', electronegativity: 1.65, group: 12, period: 4, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 31, symbol: 'Ga', name: 'Gallium', atomicMass: 69.723, category: 'metal', electronConfiguration: '[Ar] 3d10 4s2 4p1', electronegativity: 1.81, group: 13, period: 4, valenceElectrons: 3, color: '#00B8D4' },
  { atomicNumber: 32, symbol: 'Ge', name: 'Germanium', atomicMass: 72.640, category: 'metalloid', electronConfiguration: '[Ar] 3d10 4s2 4p2', electronegativity: 2.01, group: 14, period: 4, valenceElectrons: 4, color: '#9E9E9E' },
  { atomicNumber: 33, symbol: 'As', name: 'Arsenic', atomicMass: 74.922, category: 'metalloid', electronConfiguration: '[Ar] 3d10 4s2 4p3', electronegativity: 2.18, group: 15, period: 4, valenceElectrons: 5, color: '#9E9E9E' },
  { atomicNumber: 34, symbol: 'Se', name: 'Selenium', atomicMass: 78.960, category: 'nonmetal', electronConfiguration: '[Ar] 3d10 4s2 4p4', electronegativity: 2.55, group: 16, period: 4, valenceElectrons: 6, color: '#FF3D00' },
  { atomicNumber: 35, symbol: 'Br', name: 'Bromine', atomicMass: 79.904, category: 'halogen', electronConfiguration: '[Ar] 3d10 4s2 4p5', electronegativity: 2.96, group: 17, period: 4, valenceElectrons: 7, color: '#FF3D00' },
  { atomicNumber: 36, symbol: 'Kr', name: 'Krypton', atomicMass: 83.798, category: 'noble-gas', electronConfiguration: '[Ar] 3d10 4s2 4p6', electronegativity: 3.00, group: 18, period: 4, valenceElectrons: 8, color: '#FFD600' },
  { atomicNumber: 37, symbol: 'Rb', name: 'Rubidium', atomicMass: 85.468, category: 'alkali-metal', electronConfiguration: '[Kr] 5s1', electronegativity: 0.82, group: 1, period: 5, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 38, symbol: 'Sr', name: 'Strontium', atomicMass: 87.620, category: 'alkaline-earth-metal', electronConfiguration: '[Kr] 5s2', electronegativity: 0.95, group: 2, period: 5, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 39, symbol: 'Y', name: 'Yttrium', atomicMass: 88.906, category: 'transition-metal', electronConfiguration: '[Kr] 4d1 5s2', electronegativity: 1.22, group: 3, period: 5, valenceElectrons: 3, color: '#00B8D4' },
  { atomicNumber: 40, symbol: 'Zr', name: 'Zirconium', atomicMass: 91.224, category: 'transition-metal', electronConfiguration: '[Kr] 4d2 5s2', electronegativity: 1.33, group: 4, period: 5, valenceElectrons: 4, color: '#00B8D4' },
  { atomicNumber: 41, symbol: 'Nb', name: 'Niobium', atomicMass: 92.906, category: 'transition-metal', electronConfiguration: '[Kr] 4d4 5s1', electronegativity: 1.60, group: 5, period: 5, valenceElectrons: 5, color: '#00B8D4' },
  { atomicNumber: 42, symbol: 'Mo', name: 'Molybdenum', atomicMass: 95.960, category: 'transition-metal', electronConfiguration: '[Kr] 4d5 5s1', electronegativity: 2.16, group: 6, period: 5, valenceElectrons: 6, color: '#00B8D4' },
  { atomicNumber: 43, symbol: 'Tc', name: 'Technetium', atomicMass: 98.000, category: 'transition-metal', electronConfiguration: '[Kr] 4d5 5s2', electronegativity: 1.90, group: 7, period: 5, valenceElectrons: 7, color: '#00B8D4' },
  { atomicNumber: 44, symbol: 'Ru', name: 'Ruthenium', atomicMass: 101.070, category: 'transition-metal', electronConfiguration: '[Kr] 4d7 5s1', electronegativity: 2.20, group: 8, period: 5, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 45, symbol: 'Rh', name: 'Rhodium', atomicMass: 102.906, category: 'transition-metal', electronConfiguration: '[Kr] 4d8 5s1', electronegativity: 2.28, group: 9, period: 5, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 46, symbol: 'Pd', name: 'Palladium', atomicMass: 106.420, category: 'transition-metal', electronConfiguration: '[Kr] 4d10', electronegativity: 2.20, group: 10, period: 5, valenceElectrons: 0, color: '#00B8D4' },
  { atomicNumber: 47, symbol: 'Ag', name: 'Silver', atomicMass: 107.868, category: 'transition-metal', electronConfiguration: '[Kr] 4d10 5s1', electronegativity: 1.93, group: 11, period: 5, valenceElectrons: 1, color: '#00B8D4' },
  { atomicNumber: 48, symbol: 'Cd', name: 'Cadmium', atomicMass: 112.411, category: 'transition-metal', electronConfiguration: '[Kr] 4d10 5s2', electronegativity: 1.69, group: 12, period: 5, valenceElectrons: 2, color: '#00B8D4' },
  { atomicNumber: 49, symbol: 'In', name: 'Indium', atomicMass: 114.818, category: 'metal', electronConfiguration: '[Kr] 4d10 5s2 5p1', electronegativity: 1.78, group: 13, period: 5, valenceElectrons: 3, color: '#00B8D4' },
  { atomicNumber: 50, symbol: 'Sn', name: 'Tin', atomicMass: 118.710, category: 'metal', electronConfiguration: '[Kr] 4d10 5s2 5p2', electronegativity: 1.96, group: 14, period: 5, valenceElectrons: 4, color: '#00B8D4' },
  { atomicNumber: 51, symbol: 'Sb', name: 'Antimony', atomicMass: 121.760, category: 'metalloid', electronConfiguration: '[Kr] 4d10 5s2 5p3', electronegativity: 2.05, group: 15, period: 5, valenceElectrons: 5, color: '#9E9E9E' },
  { atomicNumber: 52, symbol: 'Te', name: 'Tellurium', atomicMass: 127.600, category: 'metalloid', electronConfiguration: '[Kr] 4d10 5s2 5p4', electronegativity: 2.10, group: 16, period: 5, valenceElectrons: 6, color: '#9E9E9E' },
  { atomicNumber: 53, symbol: 'I', name: 'Iodine', atomicMass: 126.904, category: 'halogen', electronConfiguration: '[Kr] 4d10 5s2 5p5', electronegativity: 2.66, group: 17, period: 5, valenceElectrons: 7, color: '#FF3D00' },
  { atomicNumber: 54, symbol: 'Xe', name: 'Xenon', atomicMass: 131.293, category: 'noble-gas', electronConfiguration: '[Kr] 4d10 5s2 5p6', electronegativity: 2.60, group: 18, period: 5, valenceElectrons: 8, color: '#FFD600' },
];

export const elementCategories: Record<string, { label: string; color: string }> = {
  'nonmetal': { label: 'Nonmetal', color: '#FF3D00' },
  'noble-gas': { label: 'Noble Gas', color: '#FFD600' },
  'alkali-metal': { label: 'Alkali Metal', color: '#00B8D4' },
  'alkaline-earth-metal': { label: 'Alkaline Earth', color: '#00B8D4' },
  'metalloid': { label: 'Metalloid', color: '#9E9E9E' },
  'halogen': { label: 'Halogen', color: '#FF3D00' },
  'metal': { label: 'Metal', color: '#00B8D4' },
  'transition-metal': { label: 'Transition Metal', color: '#00B8D4' },
};

export const getElementBySymbol = (symbol: string): ChemicalElement | undefined => {
  return elements.find(e => e.symbol === symbol);
};

export const getElementByNumber = (num: number): ChemicalElement | undefined => {
  return elements.find(e => e.atomicNumber === num);
};
