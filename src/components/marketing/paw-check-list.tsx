import { Doodle } from '@/components/sketch/doodle';
import { Centered, HStack, VStack, type VStackProps } from '@/components/ui/layout';

export type PawCheckListProps = Omit<VStackProps, 'children' | 'render'> & {
  items: readonly string[];
};

/** 앱의 완료 체크처럼 발자국을 찍은 목록 */
export function PawCheckList({ items, ...props }: PawCheckListProps) {
  return (
    <VStack render={<ul />} gap={3} {...props}>
      {items.map((item) => (
        <HStack key={item} render={<li />} align="start" gap={3}>
          <PawCheck />
          <span className="min-w-0">{item}</span>
        </HStack>
      ))}
    </VStack>
  );
}

export function PawCheck() {
  return (
    <Centered
      render={<span />}
      aria-hidden="true"
      className="mt-0.5 size-6 shrink-0 -rotate-3 rounded-[0.5rem] bg-brand text-white"
    >
      <Doodle name="paw" className="size-4" />
    </Centered>
  );
}
