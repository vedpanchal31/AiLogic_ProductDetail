"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { store } from "./store";
import { hydrateCart } from "./cartSlice";

const STORAGE_KEY = "cart_items";

export default function ReduxProvider({ children }) {
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        store.dispatch(hydrateCart(JSON.parse(saved)));
      }
    } catch {
      // Ignore storage read errors
    }

    const unsubscribe = store.subscribe(() => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(store.getState().cart.items)
        );
      } catch {
        // Ignore storage write errors
      }
    });

    return unsubscribe;
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
