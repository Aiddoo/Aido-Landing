import { Centered, type CenteredProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

/** 순서를 적은 손그림 동그라미 */
export function StepNumber({ className, children, ...props }: CenteredProps) {
  return (
    <Centered
      render={<span />}
      className={cn(
        'relative size-13 shrink-0 font-display text-[1.75rem] leading-none font-bold text-stamp',
        className,
      )}
      {...props}
    >
      <span aria-hidden="true" className="absolute inset-0 sketch-ring" />
      {children}
    </Centered>
  );
}
