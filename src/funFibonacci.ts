export function generar_secuencia_fibonacci(n: number): string {
  if (n <= 0) return "";

  const limite = Math.min(n, 50);
  const secuencia: number[] = [0, 1];

  for (let i = 2; i < limite; i++) {
    secuencia.push(secuencia[i - 1] + secuencia[i - 2]);
  }

  return secuencia.slice(0, limite).join("");
}
