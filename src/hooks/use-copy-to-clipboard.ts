'use client';

import { useEffect, useRef, useState } from 'react';

export type CopyStatus = 'idle' | 'copied' | 'manual';

const RESET_MS = 2_500;

/** `manual`은 브라우저가 복사를 막아 직접 선택해야 하는 상태다. */
export function useCopyToClipboard() {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy(text: string) {
    const isCopied = (await writeClipboard(text)) || copyWithSelection(text);
    clearTimeout(timer.current);
    setStatus(isCopied ? 'copied' : 'manual');
    if (isCopied) timer.current = setTimeout(() => setStatus('idle'), RESET_MS);
    return isCopied;
  }

  return [status, copy] as const;
}

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/** 앱 안 브라우저처럼 Clipboard API가 막힌 곳에서 선택 영역 복사를 한 번 더 시도한다. */
function copyWithSelection(text: string) {
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.cssText = 'position:fixed;inset-block-start:0;opacity:0';
  document.body.append(field);
  try {
    field.select();
    field.setSelectionRange(0, text.length);
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
}
