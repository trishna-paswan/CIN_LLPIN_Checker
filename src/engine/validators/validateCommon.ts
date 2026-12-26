const ASCII_ALPHANUMERIC_REGEX = /^[A-Z0-9]+$/;
const ASCII_ALPHA_REGEX = /^[A-Z]+$/;
const ASCII_DIGITS_REGEX = /^[0-9]+$/;
const NON_ASCII_REGEX = /[^\x20-\x7E]/;

export function isAsciiAlphanumeric(value: string): boolean {
  return ASCII_ALPHANUMERIC_REGEX.test(value);
}

export function isAsciiAlpha(value: string): boolean {
  return ASCII_ALPHA_REGEX.test(value);
}

export function isAsciiDigits(value: string): boolean {
  return ASCII_DIGITS_REGEX.test(value);
}

export function hasNonAsciiCharacters(value: string): boolean {
  return NON_ASCII_REGEX.test(value);
}

export function findInvalidCharPositions(
  value: string,
  allowedPattern: RegExp
): { start: number; end: number; chars: string } | null {
  let first = -1;
  let last = -1;
  const badChars: string[] = [];

  for (let i = 0; i < value.length; i += 1) {
    if (!allowedPattern.test(value[i])) {
      if (first === -1) first = i;
      last = i;
      if (badChars.length < 5) badChars.push(value[i]);
    }
  }

  if (first === -1) return null;

  return {
    start: first + 1,
    end: last + 1,
    chars: badChars.join(", "),
  };
}
