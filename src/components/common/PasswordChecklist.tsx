import { Check, X } from 'lucide-react';
import { PASSWORD_RULES } from '@/utils/password';
import { cn } from '@/utils/cn';

interface PasswordChecklistProps {
  /** Current value of the password being typed. */
  password: string;
  className?: string;
}

/**
 * Live checklist rendered below a password field: each of the strong-password
 * criteria lights up as soon as the typed value satisfies it.
 */
export function PasswordChecklist({ password, className }: PasswordChecklistProps) {
  return (
    <ul className={cn('mt-2 space-y-1', className)}>
      {PASSWORD_RULES.map((rule) => {
        const satisfied = rule.test(password);
        return (
          <li
            key={rule.id}
            className={cn(
              'flex items-center gap-2 text-xs transition-colors',
              satisfied ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400',
            )}
          >
            {satisfied ? (
              <Check className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <X className="w-3.5 h-3.5 shrink-0" />
            )}
            {rule.label}
          </li>
        );
      })}
    </ul>
  );
}

export default PasswordChecklist;
