const isUpperCase = require('../utils/esmayuscula');

test("verificar si la frase 'HOLA' es mayúscula", () => {
  expect(isUpperCase("HOLA")).toBe(true);
})

test("verificar si la frase 'hola' es mayúscula", () => {
  expect(isUpperCase("hola")).toBe(false);
})

test("verificar si la frase 'Hola' es mayúscula", () => {
  expect(isUpperCase("Hola")).toBe(false);
})