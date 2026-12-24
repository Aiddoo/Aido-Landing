import type { ReactNode } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { cn } from '@/lib/utils';

export interface LegalMarkdownProps {
  /** 표를 읽을 때 쓰는 이름. 표가 든 조항의 제목이다. */
  label: string;
  className?: string;
  children: string;
}

/** Git에서 관리하는 약관 문서를 서버에서 그린다. 원문의 HTML은 쓰지 않는다. */
export function LegalMarkdown({ label, className, children }: LegalMarkdownProps) {
  return (
    <div className={cn('flex flex-col gap-3.5', className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ ...elements, table: (props) => <LegalTable label={label} {...props} /> }}
        skipHtml
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

const elements: Components = {
  h3: ({ children }) => <h3 className="pt-3 text-label font-bold">{children}</h3>,
  h4: ({ children }) => <h4 className="pt-2 text-label font-bold">{children}</h4>,
  ul: ({ children }) => (
    <ul className="ml-5 list-disc space-y-1.5 marker:text-brand-deep">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="ml-5 list-decimal space-y-1.5 marker:font-semibold">{children}</ol>
  ),
  a: ({ children, href = '' }) => (
    <a
      href={href}
      {...(href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
      className="font-semibold break-all text-brand-deep underline underline-offset-4"
    >
      {children}
    </a>
  ),
  thead: ({ children }) => <TableHeader>{children}</TableHeader>,
  tbody: ({ children }) => <TableBody>{children}</TableBody>,
  tr: ({ children }) => <TableRow>{children}</TableRow>,
  th: ({ children }) => (
    <TableHead scope="col" className="border-b-2 border-rule">
      {children}
    </TableHead>
  ),
  td: ({ children }) => <TableCell className="border-b">{children}</TableCell>,
  blockquote: ({ children }) => (
    <blockquote className="rounded-lg bg-secondary px-5 py-4">{children}</blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded-sm bg-secondary px-1.5 py-0.5 text-[0.92em]">{children}</code>
  ),
};

function LegalTable({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <Table aria-label={label} className="min-w-120 table-auto text-caption">
      {children}
    </Table>
  );
}
