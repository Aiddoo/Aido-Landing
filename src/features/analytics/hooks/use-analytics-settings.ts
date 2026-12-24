'use client';

import { useEffect, useEffectEvent } from 'react';

const SETTINGS_EVENT = 'aido:analytics-settings';

export function openAnalyticsSettings() {
  window.dispatchEvent(new Event(SETTINGS_EVENT));
}

export function useAnalyticsSettingsOpen(onOpen: () => void) {
  const handleOpen = useEffectEvent(onOpen);
  useEffect(() => {
    const listener = () => handleOpen();
    window.addEventListener(SETTINGS_EVENT, listener);
    return () => window.removeEventListener(SETTINGS_EVENT, listener);
  }, []);
}
