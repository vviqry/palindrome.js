const isPalindrome = require("./palindrome");

test('memastikan "kasurrusak" adalah palindrom (harus true)', () => {
  expect(isPalindrome("kasurrusak")).toBe(true);
});

test('memastikan "katak" adalah palindrom (harus true)', () => {
  expect(isPalindrome("katak")).toBe(true);
});

test('memastikan "harisenin" BUKAN palindrom (harus false)', () => {
  expect(isPalindrome("harisenin")).toBe(false);
});
