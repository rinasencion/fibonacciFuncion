import { generar_secuencia_fibonacci } from "../src/funFibonacci";

describe("generar_secuencia_fibonacci", () => {
  test("Debe retornar vacío si n = 0", () => {
    expect(generar_secuencia_fibonacci(0)).toBe("");
  });

  test("Debe retornar '0' si n = 1", () => {
    expect(generar_secuencia_fibonacci(1)).toBe("0");
  });

  test("Debe retornar '01' si n = 2", () => {
    expect(generar_secuencia_fibonacci(2)).toBe("01");
  });

  test("Debe retornar '0112' si n = 4", () => {
    expect(generar_secuencia_fibonacci(4)).toBe("0112");
  });

  test("Debe generar 10 elementos concatenados", () => {
    expect(generar_secuencia_fibonacci(10)).toBe("0112358132134");
  });

  test("Si n > 50, debe limitarse a 50", () => {
    const result = generar_secuencia_fibonacci(60);
    expect(result.endsWith("7778742049")).toBe(true);
  });
});
