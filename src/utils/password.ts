export interface PasswordValidationResult {
  isValid: boolean;
  minLength: boolean;
  hasUpper: boolean;
  hasLower: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  score: number; // 0 to 5
  strengthLabel: 'Chưa đạt' | 'Yếu' | 'Trung bình' | 'Mạnh' | 'Rất mạnh';
  errorMessage: string | null;
}

export function validateStrongPassword(password: string): PasswordValidationResult {
  const minLength = password.length >= 6;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9\s]/.test(password);

  const checks = [minLength, hasUpper, hasLower, hasNumber, hasSpecial];
  const score = checks.filter(Boolean).length;
  const isValid = minLength && hasUpper && hasLower && hasNumber && hasSpecial;

  let strengthLabel: PasswordValidationResult['strengthLabel'] = 'Chưa đạt';
  if (isValid && password.length >= 10) {
    strengthLabel = 'Rất mạnh';
  } else if (isValid) {
    strengthLabel = 'Mạnh';
  } else if (score >= 3) {
    strengthLabel = 'Trung bình';
  } else if (password.length > 0) {
    strengthLabel = 'Yếu';
  }

  let errorMessage: string | null = null;
  if (!isValid) {
    const missing: string[] = [];
    if (!minLength) missing.push('tối thiểu 6 ký tự');
    if (!hasUpper) missing.push('chữ viết hoa (A-Z)');
    if (!hasLower) missing.push('chữ viết thường (a-z)');
    if (!hasNumber) missing.push('chữ số (0-9)');
    if (!hasSpecial) missing.push('ký tự đặc biệt (!@#$%^&*)');
    errorMessage = `Mật khẩu cần có: ${missing.join(', ')}.`;
  }

  return {
    isValid,
    minLength,
    hasUpper,
    hasLower,
    hasNumber,
    hasSpecial,
    score,
    strengthLabel,
    errorMessage
  };
}

const UPPER_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
const LOWER_CHARS = 'abcdefghijkmnopqrstuvwxyz';
const NUMBER_CHARS = '23456789';
const SPECIAL_CHARS = '!@#$%&*?';

const pickRandom = (chars: string) => chars[Math.floor(Math.random() * chars.length)];

export function generateStrongPassword(length = 10): string {
  const finalLen = Math.max(8, length);
  const chars: string[] = [
    pickRandom(UPPER_CHARS),
    pickRandom(UPPER_CHARS),
    pickRandom(LOWER_CHARS),
    pickRandom(LOWER_CHARS),
    pickRandom(NUMBER_CHARS),
    pickRandom(NUMBER_CHARS),
    pickRandom(SPECIAL_CHARS),
    pickRandom(SPECIAL_CHARS)
  ];

  const allPool = UPPER_CHARS + LOWER_CHARS + NUMBER_CHARS + SPECIAL_CHARS;
  while (chars.length < finalLen) {
    chars.push(pickRandom(allPool));
  }

  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }

  return chars.join('');
}
