import { cva, type VariantProps } from 'class-variance-authority';

/** 색연필로 칠한 바탕. 다크 모드에서는 같은 색을 어둡게 가라앉힌다. */
export const crayonToneVariants = cva('', {
  variants: {
    tone: {
      paper: 'bg-card text-card-foreground',
      lavender: 'bg-secondary text-secondary-foreground',
      yellow: 'bg-crayon-yellow crayon-texture',
      blue: 'bg-crayon-blue crayon-texture',
      pink: 'bg-crayon-pink crayon-texture',
      purple: 'bg-crayon-purple crayon-texture',
      mint: 'bg-crayon-mint crayon-texture',
      // 어두운 바탕에서는 강조 글자색도 다크 모드 값을 쓴다.
      night: 'bg-night crayon-texture text-night-foreground [--brand-deep:#ff9d7d]',
    },
  },
  defaultVariants: { tone: 'paper' },
});

export type CrayonTone = NonNullable<VariantProps<typeof crayonToneVariants>['tone']>;
