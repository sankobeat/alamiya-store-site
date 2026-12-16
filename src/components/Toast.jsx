import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { IconCheck, IconClose } from "./Icons";

const ToastContext = createContext(null);

const STYLES = {
  success: "border-green-200 bg-green-50 text-green-800",
  error: "border-red-200 bg-red-50 text-red-800",
  info: "border-brand-200 bg-brand-50 text-brand-800",
};

const ICONS = {
  success: "bg-green-600",
  error: "bg-red-600",
  info: "bg-brand-600",
};

function Toaster({ items, onClose }) {
  if (items.length === 0) return null;
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-[90] flex flex-col items-center gap-2 px-4">
      {items.map((t) => (
        <div
          key={t.id}
          role="status"
          className={
            "pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border p-4 shadow-lift animate-fade-up " +
            (STYLES[t.type] ?? STYLES.info)
          }
        >
          <span
            className={
              "grid h-7 w-7 shrink-0 place-items-center rounded-full text-white " +
              (ICONS[t.type] ?? ICONS.info)
            }
            aria-hidden="true"
          >
            <IconCheck className="h-4 w-4" />
          </span>
          <p className="flex-1 text-sm font-semibold leading-relaxed">{t.message}</p>
          <button
            type="button"
            onClick={() => onClose(t.id)}
            className="grid h-6 w-6 shrink-0 place-items-center rounded-lg opacity-60 hover:opacity-100"
            aria-label="close"
          >
            <IconClose className="h-3.5 w-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}

export function ToastProvider({ children }) {
  const [items, setItems] = useState([]);

  const close = useCallback((id) => {
    setItems((list) => list.filter((x) => x.id !== id));
  }, []);

  const push = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setItems((list) => [...list, { id, message, type }]);
    setTimeout(() => {
      setItems((list) => list.filter((x) => x.id !== id));
    }, 3400);
  }, []);

  const value = useMemo(
    () => ({
      push,
      success: (m) => push(m, "success"),
      error: (m) => push(m, "error"),
      info: (m) => push(m, "info"),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <Toaster items={items} onClose={close} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}