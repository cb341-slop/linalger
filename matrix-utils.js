export const generateRandomSize = () => Math.floor(Math.random() * 4) + 1;

export function generateRandomMatrix(rows, cols) {
  return Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Math.floor(Math.random() * 10))
  );
}

export function multiplyMatrices(a, b) {
  const aRows = a.length;
  const aCols = a[0].length;
  const bCols = b[0].length;

  const result = Array.from({ length: aRows }, () => Array(bCols).fill(0));

  for (let i = 0; i < aRows; i++) {
    for (let j = 0; j < bCols; j++) {
      for (let k = 0; k < aCols; k++) {
        result[i][j] += a[i][k] * b[k][j];
      }
    }
  }
  return result;
}

export function matrixToLatex(matrix) {
  const body = matrix
    .map(row => row.join(' & '))
    .join(' \\\\ ');
  return `$$\\begin{bmatrix}${body}\\end{bmatrix}$$`;
}