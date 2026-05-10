export interface ChemicalElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  atomicMass: number;
  category: ElementCategory;
  electronConfiguration: string;
  electronegativity: number | null;
  group: number;
  period: number;
  valenceElectrons: number;
  color: string;
}

export type ElementCategory =
  | 'nonmetal'
  | 'noble-gas'
  | 'alkali-metal'
  | 'alkaline-earth-metal'
  | 'metalloid'
  | 'halogen'
  | 'metal'
  | 'transition-metal'
  | 'lanthanide'
  | 'actinide';

export interface Compound {
  formula: string;
  name: string;
  description: string;
  elements: string[];
  bondType: string;
  molecularWeight: number;
  uses: string[];
  funFact: string;
  structure: 'linear' | 'bent' | 'tetrahedral' | 'trigonal-planar' | 'octahedral' | 'other';
}

export interface SelectedElement {
  element: ChemicalElement;
  quantity: number;
}
