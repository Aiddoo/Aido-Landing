import { cva, type VariantProps } from 'class-variance-authority';

/** 버튼과 버튼 모양 링크가 함께 쓰는 스타일. 서버 컴포넌트에서도 부를 수 있게 button.tsx와 나눈다. */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-bold whitespace-nowrap transition-[rotate,scale,background-color] duration-150 select-none active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:not-data-hydrating:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        primary:
          'sketch-button bg-primary text-primary-foreground hover:-rotate-1 hover:bg-[color-mix(in_oklab,var(--primary),white_14%)]',
        ink: 'rounded-lg bg-foreground text-background hover:-rotate-1',
        outline:
          'sketch-button bg-card text-card-foreground hover:-rotate-1 hover:bg-accent hover:text-accent-foreground',
        accent: 'sketch-button bg-accent text-accent-foreground hover:-rotate-1',
        ghost: 'rounded-md text-foreground hover:bg-muted aria-expanded:bg-muted',
        chip: 'rounded-md text-muted-foreground hover:text-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground',
        link: 'text-foreground underline-offset-4 hover:underline',
      },
      size: {
        default: 'min-h-12 px-5 text-label',
        sm: 'min-h-11 px-3.5 text-label font-semibold',
        lg: 'min-h-14.5 px-6 text-body-lg',
        icon: 'size-11 p-0',
        inline: 'min-h-11 px-0 text-label font-semibold',
      },
    },
    defaultVariants: { variant: 'primary', size: 'default' },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
