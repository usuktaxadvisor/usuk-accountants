'use client';

import { useFormStatus } from 'react-dom';

/**
 * A submit button that disables itself while the form is sending, so a double click cannot submit twice.
 * With `confirm`, the browser asks first (used for anything that emails a client).
 */
export default function SubmitButton({ children, className, name, value, confirm, pendingText, disabled }: {
  children: React.ReactNode; className: string; name?: string; value?: string; confirm?: string; pendingText?: string; disabled?: boolean;
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" name={name} value={value} className={className} disabled={pending || disabled} aria-disabled={pending || disabled}
      onClick={e => { if (confirm && !window.confirm(confirm)) e.preventDefault(); }}>
      {pending ? (pendingText ?? 'Working…') : children}
    </button>
  );
}
