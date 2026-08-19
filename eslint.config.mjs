import next from "eslint-config-next";

/**
 * eslint-config-next 16 doğrudan flat config dizisi ihraç ediyor; FlatCompat'a
 * gerek yok (ve eslintrc köprüsü react eklentisinin döngüsel referansında
 * patlıyor).
 */
const config = [
  ...next,
  {
    ignores: [".next/**", "node_modules/**", "next-env.d.ts"],
  },
];

export default config;
