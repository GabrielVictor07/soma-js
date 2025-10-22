const somar = require('./soma');

describe('Testes para a função somar', () => {

  test('deve somar dois números positivos corretamente', () => {
    const resultado = somar(1, 2);
    expect(resultado).toBe(3);
  });

  test('deve retornar o próprio número ao somar com zero', () => {
    const resultado = somar(5, 0);
    expect(resultado).toBe(5);
  });

  test('deve somar corretamente um número positivo com um número negativo', () => {
    const resultado = somar(10, -5);
    expect(resultado).toBe(5);
  });

  test('deve somar corretamente números decimais', () => {
    const resultado = somar(0.1, 0.2);

    expect(resultado).toBeCloseTo(0.3, 5);
  });

});