import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { ChemicalElement, SelectedElement } from '@/types';

interface ElementsContextType {
  selectedElements: SelectedElement[];
  addElement: (element: ChemicalElement) => void;
  removeElement: (symbol: string) => void;
  clearElements: () => void;
  updateQuantity: (symbol: string, quantity: number) => void;
  beakerVisible: boolean;
  setBeakerVisible: (visible: boolean) => void;
}

const ElementsContext = createContext<ElementsContextType | undefined>(undefined);

export function ElementsProvider({ children }: { children: ReactNode }) {
  const [selectedElements, setSelectedElements] = useState<SelectedElement[]>([]);
  const [beakerVisible, setBeakerVisible] = useState(true);

  const addElement = useCallback((element: ChemicalElement) => {
    setSelectedElements(prev => {
      const existing = prev.find(se => se.element.symbol === element.symbol);
      if (existing) {
        return prev.map(se =>
          se.element.symbol === element.symbol
            ? { ...se, quantity: se.quantity + 1 }
            : se
        );
      }
      return [...prev, { element, quantity: 1 }];
    });
  }, []);

  const removeElement = useCallback((symbol: string) => {
    setSelectedElements(prev => prev.filter(se => se.element.symbol !== symbol));
  }, []);

  const clearElements = useCallback(() => {
    setSelectedElements([]);
  }, []);

  const updateQuantity = useCallback((symbol: string, quantity: number) => {
    if (quantity <= 0) {
      setSelectedElements(prev => prev.filter(se => se.element.symbol !== symbol));
      return;
    }
    setSelectedElements(prev =>
      prev.map(se =>
        se.element.symbol === symbol ? { ...se, quantity } : se
      )
    );
  }, []);

  return (
    <ElementsContext.Provider
      value={{ selectedElements, addElement, removeElement, clearElements, updateQuantity, beakerVisible, setBeakerVisible }}
    >
      {children}
    </ElementsContext.Provider>
  );
}

export function useElements() {
  const context = useContext(ElementsContext);
  if (!context) {
    throw new Error('useElements must be used within an ElementsProvider');
  }
  return context;
}
