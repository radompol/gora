"use client";

import { useEffect } from "react";

export function LocationPermissionMain() {
  useEffect(() => {
    if (!navigator.geolocation) {
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => undefined,
      () => undefined
    );
  }, []);

  return null;
}

export default LocationPermissionMain;
