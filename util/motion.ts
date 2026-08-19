import type { Transition } from "framer-motion";

/** Tek bir yumuşama eğrisi — tüm sahneler aynı ritimde açılsın. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1];

export const springSoft: Transition = { type: "spring", stiffness: 120, damping: 20, mass: 0.6 };
export const springSnappy: Transition = { type: "spring", stiffness: 260, damping: 26, mass: 0.5 };
