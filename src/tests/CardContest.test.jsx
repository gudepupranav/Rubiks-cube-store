describe("Cart Logic", () => {
  test("calculates total correctly", () => {
    const cart = [
      { price: 10 },
      { price: 20 },
      { price: 30 },
    ];

    const total = cart.reduce(
      (sum, item) => sum + item.price,
      0
    );

    expect(total).toBe(60);
  });
});