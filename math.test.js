import { divide } from './math';

describe('Функция divide', () => {
  
  test('Проверка деления 6 на 2 (должно вернуть 3)', () => {

    const a = 6;
    const b = 2;
    const expected = 3;


    const result = divide(a, b);


    expect(result).toBe(expected);
  });

  test('Проверка деления на ноль (должно выбросить ошибку)', () => {

    const a = 10;
    const b = 0;

    expect(() => divide(a, b)).toThrow('Division by zero');
  });

  test('Проверка деления отрицательного числа (должно вернуть -3)', () => {
    const a = -6;
    const b = 2;
    const expected = -3;

    const result = divide(a, b);

    expect(result).toBe(expected);
  });

});