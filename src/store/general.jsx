"use client";

import React, { useState } from "react";

const GeneralContext = React.createContext({});

export function GeneralContextProvider({ children }) {
  const [loading, setLoading] = useState(false);

  const context = {
    loading,
    setLoading,
  };

  return (
    <GeneralContext.Provider value={context}>
      {children}
    </GeneralContext.Provider>
  );
}
