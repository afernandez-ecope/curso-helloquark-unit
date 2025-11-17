const palindromo = require('../utils/palindromo');

test("verificar si la frase 'radar' es un palíndromo", () => {
  expect(palindromo("radar")).toBe("radar");
})

test("verificar si la frase 'hola' es un palíndromo", () => {
  expect(palindromo("hola")).toBe("aloh");
})

test("verificar si la frase 'Hola' es un palíndromo", () => {
  expect(palindromo("Hola")).toBe("aloH");
})

test("verificar si la frase 'Hola Mundo' es un palíndromo", () => {
  expect(palindromo("Hola Mundo")).toBe("odnuM aloH");
})

test("verificar si la frase '12321' es un palíndromo", () => {
  expect(palindromo("12321")).toBe("12321");
})

test("verificar si la frase 'Hola Mundo' es un palíndromo", () => {
  expect(palindromo("Hola Mundo")).toBe("odnuM aloH");
})

test("verificar si la frase 'Hola, Mundo' es un palíndromo", () => {
  expect(palindromo("Hola, Mundo")).toBe("odnuM ,aloH");
})