"use client";

import React, { createContext, useCallback, useContext, useRef, useState } from "react";
import { COUPON_CODE } from "@/lib/siteConfig";

interface ToastContextValue {
  copyText: (text: string, customMessage?: string) => void;
  showToast: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [message, setMessage] = useState(
    `Code ${COUPON_CODE} copied to clipboard!`
  );
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setMessage(msg);
    setVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setVisible(false);
    }, 2600);
  }, []);

  const fallbackCopy = useCallback(
    (text: string, msg: string) => {
      const el = document.createElement("textarea");
      el.value = text;
      el.style.position = "fixed";
      el.style.opacity = "0";
      document.body.appendChild(el);
      el.select();
      try {
        document.execCommand("copy");
        showToast(msg);
      } catch {
        showToast(`Code: ${text}`);
      }
      document.body.removeChild(el);
    },
    [showToast]
  );

  const copyText = useCallback(
    (text: string, customMessage?: string) => {
      const toastMsg =
        customMessage || `Referral code ${text} copied to clipboard!`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(text)
          .then(() => showToast(toastMsg))
          .catch(() => fallbackCopy(text, toastMsg));
      } else {
        fallbackCopy(text, toastMsg);
      }
    },
    [fallbackCopy, showToast]
  );

  return (
    <ToastContext.Provider value={{ copyText, showToast }}>
      {children}
      <div id="toast" className={visible ? "show" : ""} role="status" aria-live="polite">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#2DCA72"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <span id="toast-text">{message}</span>
      </div>
    </ToastContext.Provider>
  );
}
