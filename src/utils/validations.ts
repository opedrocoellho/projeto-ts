export function isValidEmail(email: string): boolean {
  // Validação simples, suficiente para testes
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function isNonEmpty(text: string): boolean {
  return typeof text === "string" && text.trim().length > 0;
}

export function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}
