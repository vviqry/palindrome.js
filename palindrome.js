function isPalindrome(data) {
  let l = 0;
  let r = data.length - 1;

  while (l < r) {
    if (data[l] !== data[r]) {
      return false;
    }
    l++;
    r--;
  }

  // Kalau lolos pengecekan di atas, berarti dia palindrom
  return true;
}

module.exports = isPalindrome;
