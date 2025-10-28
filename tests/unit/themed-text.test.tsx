// Simple test without external dependencies first
describe("Basic Tests", () => {
  test("should pass basic test", () => {
    expect(1 + 1).toBe(2);
  });

  test("should handle string operations", () => {
    const greeting = "Hello";
    const name = "World";
    expect(`${greeting} ${name}`).toBe("Hello World");
  });
});
