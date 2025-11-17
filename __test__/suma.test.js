const sum = require('../utils/suma');

test("verificar si la suma de 1 + 2 es 3", () => {
  expect(sum(1, 2)).toBe(3);
})

test("verificar si la suma de -1 + -2 es -3", () => {
  expect(sum(-1, -2)).toBe(-3);
})

test("verificar si la suma de 0 + 0 es 0", () => {
  expect(sum(0, 0)).toBe(0);
})