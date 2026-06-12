async function sum(a, b) {
  return a + b;
}

const actual = sum(2, 3);
const expected = 5;

// Librería de Aserciones
function expect(actual) {
  return {
    toBe(expected) {
      if (actual !== expected) {
        throw new Error(`${actual} no es igual a ${expected}`);
      }
    },
    toBeLessThan(expected) {
      if (actual >= expected) {
        throw new Error(`${actual} no es menor a ${expected}`);
      }
    },
  };
}

// Librería de testing
function test(title, callback) {
  try {
    callback();
    console.log(`✔ ${title}`);
  } catch (error) {
    console.error(`x ${title}`);
    console.error(error);
  }
}

expect(sum(2, 3)).toBe(5);
expect(sum(2, 3)).toBeLessThan(5);

console.log("Testing completed successfully");

test("Función sum() suma correctamente 2 números", async () => {
  expect(await sum(2, 2)).toBe(4);
  expect(await sum(2, 3)).toBe(5);
  expect(await sum(4, 3)).toBe(7);
});
