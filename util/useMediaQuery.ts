"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Medya sorgusunu React'in dış-kaynak API'siyle okur. `useEffect` + `setState`
 * yerine `useSyncExternalStore` kullanmak iki şeyi çözüyor: ilk boyamada fazla
 * render olmuyor ve sunucu anlık görüntüsü her zaman `false` — yani hidrasyon
 * uyuşmazlığı çıkmıyor.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** Kamera hareketi gibi yalnızca geniş ekranda anlamlı sahneler için. */
export function useIsWide(query = "(min-width: 62rem)") {
  return useMediaQuery(query);
}

/** İmleç gerçekten hover edebiliyor mu — dokunmatikte 3B eğim kapatılır. */
export function useCanHover() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
