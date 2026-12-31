function isKeyMatch(A, B) {
  if (!Array.isArray(A) || !Array.isArray(B)) {
    return false;
  }

  if (A.length !== B.length) {
    return false;
  }

  for (let i = 0; i < A.length; i++) {
    if (A[i] !== B[i]) {
      return false;
    }
  }

  return true;
}