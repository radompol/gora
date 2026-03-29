"use client";

import { useEffect } from "react";

export function PwaRegistration() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) {
      return;
    }

    if (process.env.NODE_ENV !== "production") {
      void navigator.serviceWorker.getRegistrations().then((registrations) => {
        registrations.forEach((registration) => {
          void registration.unregister();
        });
      });

      void caches.keys().then((keys) => {
        keys.forEach((key) => {
          if (key.startsWith("gora-shell-")) {
            void caches.delete(key);
          }
        });
      });

      return;
    }

    void navigator.serviceWorker.register("/sw.js");
  }, []);

  return null;
}
