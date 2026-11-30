import React, { createContext, useCallback, useContext, useState } from "react";
import QuoteDialog from "./QuoteDialog";

/**
 * Lets any section open the "Get a Quote" dialog:
 *   const { openQuote } = useQuote();
 *   openQuote({ type: "Factory", details: "30 m span, 10 T crane" });
 */
const QuoteCtx = createContext({ openQuote: () => {} });
export const useQuote = () => useContext(QuoteCtx);

export function QuoteProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState({});
  const openQuote = useCallback((data = {}) => {
    setPrefill(data);
    setOpen(true);
  }, []);
  return (
    <QuoteCtx.Provider value={{ openQuote }}>
      {children}
      <QuoteDialog open={open} onOpenChange={setOpen} prefill={prefill} />
    </QuoteCtx.Provider>
  );
}
