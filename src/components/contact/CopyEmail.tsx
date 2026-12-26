'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const LABELS = {
  idle: 'Copy email',
  copied: 'Copied',
  failed: 'Select the address to copy it',
};

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<keyof typeof LABELS>('idle');

  useEffect(() => {
    if (state === 'idle') return;
    const id = setTimeout(() => setState('idle'), 2500);
    return () => clearTimeout(id);
  }, [state]);

  const copy = () =>
    navigator.clipboard.writeText(email).then(
      () => setState('copied'),
      () => setState('failed'),
    );

  return (
    <Button size="lg" variant="outline" onClick={copy}>
      <span aria-live="polite">{LABELS[state]}</span>
    </Button>
  );
}
