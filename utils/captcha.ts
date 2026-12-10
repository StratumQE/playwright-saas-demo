/**
 * Solves Juice Shop's feedback CAPTCHA, e.g. "4-8*8" -> -60.
 * Supports integers with + - * and normal precedence. No eval().
 */
export function solveCaptcha(expression: string): number {
  const tokens = expression.replace(/\s+/g, '').match(/\d+|[+\-*]/g);
  if (!tokens || tokens.join('') !== expression.replace(/\s+/g, '')) {
    throw new Error(`Unexpected CAPTCHA: ${expression}`);
  }
  // First pass: collapse multiplications into terms.
  const terms: number[] = [];
  const ops: string[] = [];
  let current = Number(tokens[0]);
  for (let i = 1; i < tokens.length; i += 2) {
    const op = tokens[i];
    const value = Number(tokens[i + 1]);
    if (op === '*') {
      current *= value;
    } else {
      terms.push(current);
      ops.push(op ?? '+');
      current = value;
    }
  }
  terms.push(current);
  // Second pass: left-to-right addition and subtraction.
  return terms.slice(1).reduce((acc, t, i) => (ops[i] === '-' ? acc - t : acc + t), terms[0] ?? 0);
}
