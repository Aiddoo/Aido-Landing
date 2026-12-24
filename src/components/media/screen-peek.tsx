import { HStack, type HStackProps } from '@/components/ui/layout';
import { cn } from '@/lib/utils';

/** 카드 아래에서 고개를 내민 앱 화면들. 높이를 정하면 넘치는 아래쪽이 카드 끝에서 잘린다. */
export function ScreenPeek({ className, ...props }: HStackProps) {
  return (
    <HStack
      justify="center"
      align="start"
      className={cn('gap-4 overflow-hidden px-5 pt-8 sm:gap-7 md:pt-11', className)}
      {...props}
    />
  );
}
