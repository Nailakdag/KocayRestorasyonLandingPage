/** Koşullu sınıf birleştirme — clsx için ayrı bir bağımlılığa gerek yok. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
