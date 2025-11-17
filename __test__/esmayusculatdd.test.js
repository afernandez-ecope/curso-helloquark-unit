const isUpperCase = require('../utils/esmayuscula');

describe('isUpperCase', () => {
  test.each`
    sentence        | expectedResult
    ${'HOLA'}       | ${true}
    ${'hola'}       | ${false}
    ${'Hola'}       | ${false}
    ${'Hola Mundo'} | ${false}
    ${'HOLA MUNDO'} | ${true}
    ${' '}          | ${true}
  `('$sentence should return $expectedResult', ({ sentence, expectedResult }) => {
    expect(isUpperCase(sentence)).toBe(expectedResult);
  });
});