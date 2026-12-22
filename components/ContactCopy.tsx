'use client';

import { useCallback } from 'react';
import { Icon } from './Icons';
import { useToast } from './Toast';

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fall back below.
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

export function ContactCopy({ email }: { email: string }) {
  const { showToast } = useToast();

  const onCopy = useCallback(async () => {
    const ok = await copyText(email);
    showToast(ok ? 'Email copied to clipboard' : 'Could not copy. The email is shown on this card.');
  }, [email, showToast]);

  return (
    <button type="button" className="copy-chip" onClick={onCopy} aria-label="Copy email address">
      <Icon name="copy" size={14} />
      Copy email
    </button>
  );
}
