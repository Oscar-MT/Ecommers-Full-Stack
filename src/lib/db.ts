export function getUser(id: number) {
  // Simulate fetching a user from a database
  return { name: `Person ${id}` };
}

export function getProduct(id: number) {
  // Simulate fetching a product from a database
  return { name: `Product ${id}`, priceInCents: id * 1000 };
}
