import React from "react";
import ReactDOM from "react-dom/client";
import { CartProvider } from "./state/cart";
import { ToastProvider } from "./state/toast";
import { App } from "./App";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ToastProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </ToastProvider>
  </React.StrictMode>
);
