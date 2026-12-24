export const CONTENT_ID = 'content';

/** 키보드로 처음 누르면 나타나 머리글을 건너뛴다. */
export function SkipLink({ children }: { children: string }) {
  return (
    <a
      href={`#${CONTENT_ID}`}
      className="fixed top-2 left-2 z-60 -translate-y-24 rounded-md bg-foreground px-5 py-3 font-semibold text-background focus:translate-y-0"
    >
      {children}
    </a>
  );
}
