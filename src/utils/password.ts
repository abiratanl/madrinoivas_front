/**
 * Reusable strong-password policy shared by the forms that create or update
 * passwords (reset password, change password, first-login password change).
 * NEVER apply this rule to the login form: legacy accounts may still hold
 * passwords created before this policy existed.
 * Keep in sync with the backend policy (madrinoivas_back/src/utils/password.ts).
 */
export const STRONG_PASSWORD_MIN_LENGTH = 8;

export interface PasswordRule {
  id: 'minLength' | 'uppercase' | 'lowercase' | 'number' | 'special';
  /** pt-BR label displayed in the live checklist below the field. */
  label: string;
  test: (password: string) => boolean;
}

export const PASSWORD_RULES: PasswordRule[] = [
  {
    id: 'minLength',
    label: 'Mínimo de 8 caracteres',
    test: (password) => password.length >= STRONG_PASSWORD_MIN_LENGTH,
  },
  {
    id: 'uppercase',
    label: 'Pelo menos 1 letra maiúscula (A-Z)',
    test: (password) => /[A-Z]/.test(password),
  },
  {
    id: 'lowercase',
    label: 'Pelo menos 1 letra minúscula (a-z)',
    test: (password) => /[a-z]/.test(password),
  },
  {
    id: 'number',
    label: 'Pelo menos 1 número (0-9)',
    test: (password) => /[0-9]/.test(password),
  },
  {
    id: 'special',
    label: 'Pelo menos 1 caractere especial (ex.: !@#$%&*)',
    test: (password) => /[^A-Za-z0-9]/.test(password),
  },
];

/** pt-BR message shown when the password does not satisfy the policy. */
export const STRONG_PASSWORD_MESSAGE =
  'A senha deve ter no mínimo 8 caracteres, incluindo pelo menos 1 letra maiúscula, ' +
  '1 letra minúscula, 1 número e 1 caractere especial.';

/** Returns true when the password satisfies every rule of the policy. */
export function isStrongPassword(password: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(password));
}
