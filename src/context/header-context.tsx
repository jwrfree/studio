
'use client';

import { createContext, useContext, useState, ReactNode, useMemo } from 'react';

// 1. Define the Context Shape
interface HeaderAction {
    isVisible: boolean;
    onClick: () => void;
}

interface HeaderContextType {
  action: HeaderAction;
  setHeaderAction: (action: HeaderAction) => void;
}

// 2. Create the Context with a default value
const HeaderContext = createContext<HeaderContextType | undefined>(undefined);

// 3. Create the Provider Component
export function HeaderProvider({ children }: { children: ReactNode }) {
  const [action, setAction] = useState<HeaderAction>({
    isVisible: false,
    onClick: () => {},
  });

  const setHeaderAction = (newAction: HeaderAction) => {
    setAction(newAction);
  };

  const value = useMemo(() => ({
    action,
    setHeaderAction,
  }), [action]);

  return (
    <HeaderContext.Provider value={value}>
      {children}
    </HeaderContext.Provider>
  );
}

// 4. Create a custom hook for easy consumption
export function useHeader() {
  const context = useContext(HeaderContext);
  if (context === undefined) {
    throw new Error('useHeader must be used within a HeaderProvider');
  }
  return context;
}
