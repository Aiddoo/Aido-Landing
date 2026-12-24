/** 종이 위쪽을 붙여 둔 마스킹 테이프. 부모는 relative여야 한다. */
export function Tape() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -top-3 left-1/2 z-3 h-6.5 w-26 -translate-x-1/2 -rotate-3 bg-brand/75 crayon-texture [clip-path:polygon(0_0,100%_0,calc(100%-5px)_17%,100%_33%,calc(100%-5px)_50%,100%_67%,calc(100%-5px)_83%,100%_100%,0_100%,5px_83%,0_67%,5px_50%,0_33%,5px_17%)]"
    />
  );
}
