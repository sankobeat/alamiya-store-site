import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  initialProducts,
  initialOrders,
  initialMessages,
} from "../data/catalog";

const KEY = "alamiya-store-v2";
const StoreContext = createContext(null);

function loadState() {
  if (typeof window === "undefined") {
    return {
      products: initialProducts,
      orders: initialOrders,
      messages: initialMessages,
      cart: [],
      settings: null,
    };
  }
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        products: parsed.products ?? initialProducts,
        orders: parsed.orders ?? initialOrders,
        messages: parsed.messages ?? initialMessages,
        cart: parsed.cart ?? [],
        settings: parsed.settings ?? null,
      };
    }
  } catch {
    /* ignore corrupt storage */
  }
  return {
    products: initialProducts,
    orders: initialOrders,
    messages: initialMessages,
    cart: [],
    settings: null,
  };
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full — noop */
    }
  }, [state]);

  /* ---------- Cart ---------- */
  const addToCart = useCallback((product, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((c) => c.id === product.id);
      let cart;
      if (existing) {
        cart = s.cart.map((c) =>
          c.id === product.id ? { ...c, qty: Math.min(c.qty + qty, product.stock || 99) } : c
        );
      } else {
        cart = [...s.cart, { id: product.id, qty }];
      }
      return { ...s, cart };
    });
  }, []);

  const removeFromCart = useCallback((id) => {
    setState((s) => ({ ...s, cart: s.cart.filter((c) => c.id !== id) }));
  }, []);

  const setCartQty = useCallback((id, qty) => {
    setState((s) => ({
      ...s,
      cart: qty <= 0 ? s.cart.filter((c) => c.id !== id) : s.cart.map((c) => (c.id === id ? { ...c, qty } : c)),
    }));
  }, []);

  const clearCart = useCallback(() => setState((s) => ({ ...s, cart: [] })), []);

  /* ---------- Products CRUD ---------- */
  const saveProduct = useCallback((product) => {
    setState((s) => {
      if (product.id) {
        return {
          ...s,
          products: s.products.map((p) => (p.id === product.id ? { ...p, ...product } : p)),
        };
      }
      const nextId = Math.max(0, ...s.products.map((p) => p.id)) + 1;
      const slug =
        product.slug ||
        (product.name?.fr || product.name?.ar || "produit")
          .toLowerCase()
          .replace(/[^a-z0-9\u0600-\u06FF]+/gi, "-")
          .replace(/^-+|-+$/g, "") + "-" + nextId;
      return {
        ...s,
        products: [
          { ...product, id: nextId, slug, image: product.image || "/products/_placeholder.svg" },
          ...s.products,
        ],
      };
    });
  }, []);

  const deleteProduct = useCallback((id) => {
    setState((s) => ({ ...s, products: s.products.filter((p) => p.id !== id) }));
  }, []);

  /* ---------- Messages ---------- */
  const addMessage = useCallback((msg) => {
    setState((s) => {
      const nextId = Math.max(0, ...s.messages.map((m) => m.id)) + 1;
      return {
        ...s,
        messages: [
          {
            id: nextId,
            date: new Date().toISOString().slice(0, 16).replace("T", " "),
            status: "unread",
            replies: [],
            ...msg,
          },
          ...s.messages,
        ],
      };
    });
  }, []);

  const setMessageStatus = useCallback((id, status) => {
    setState((s) => ({
      ...s,
      messages: s.messages.map((m) => (m.id === id ? { ...m, status } : m)),
    }));
  }, []);

  const replyToMessage = useCallback((id, text) => {
    setState((s) => ({
      ...s,
      messages: s.messages.map((m) =>
        m.id === id
          ? {
              ...m,
              status: "replied",
              replies: [
                ...(m.replies || []),
                {
                  date: new Date().toISOString().slice(0, 16).replace("T", " "),
                  text,
                },
              ],
            }
          : m
      ),
    }));
  }, []);

  const deleteMessage = useCallback((id) => {
    setState((s) => ({ ...s, messages: s.messages.filter((m) => m.id !== id) }));
  }, []);

  /* ---------- Orders ---------- */
  const createOrder = useCallback((order) => {
    setState((s) => {
      const nextNum =
        Math.max(1040, ...s.orders.map((o) => parseInt(o.id.split("-")[1] || 0, 10))) + 1;
      const id = "ORD-" + nextNum;
      return {
        ...s,
        orders: [
          {
            id,
            date: new Date().toISOString().slice(0, 10),
            status: "pending",
            ...order,
          },
          ...s.orders,
        ],
      };
    });
  }, []);

  const setOrderStatus = useCallback((id, status) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
  }, []);

  const deleteOrder = useCallback((id) => {
    setState((s) => ({ ...s, orders: s.orders.filter((o) => o.id !== id) }));
  }, []);

  /* ---------- Settings ---------- */
  const saveSettings = useCallback((settings) => {
    setState((s) => ({ ...s, settings }));
  }, []);

  const resetDemo = useCallback(() => {
    setState({
      products: initialProducts,
      orders: initialOrders,
      messages: initialMessages,
      cart: [],
      settings: null,
    });
  }, []);

  /* ---------- Derived cart data ---------- */
  const cartDetails = useMemo(() => {
    const lines = state.cart
      .map((c) => {
        const product = state.products.find((p) => p.id === c.id);
        if (!product) return null;
        return { ...c, product, lineTotal: product.price * c.qty };
      })
      .filter(Boolean);
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    return { lines, subtotal, count };
  }, [state.cart, state.products]);

  const value = useMemo(
    () => ({
      ...state,
      ...cartDetails,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      saveProduct,
      deleteProduct,
      addMessage,
      setMessageStatus,
      replyToMessage,
      deleteMessage,
      createOrder,
      setOrderStatus,
      deleteOrder,
      saveSettings,
      resetDemo,
    }),
    [
      state,
      cartDetails,
      addToCart,
      removeFromCart,
      setCartQty,
      clearCart,
      saveProduct,
      deleteProduct,
      addMessage,
      setMessageStatus,
      replyToMessage,
      deleteMessage,
      createOrder,
      setOrderStatus,
      deleteOrder,
      saveSettings,
      resetDemo,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
