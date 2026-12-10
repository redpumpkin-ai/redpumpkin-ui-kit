import { cva, type VariantProps } from 'class-variance-authority'
export const avatarStyles = cva('shrink-0', {
  variants: {
    size: {
      xs: 'size-5 text-label-12',
      sm: 'size-6 text-label-12',
      default: 'size-8 text-label-14',
      lg: 'size-10 text-label-16',
      xl: 'size-12 text-label-20',
    },
    shape: {
      circle: 'rounded-full',
      rounded: 'rounded-[8px]',
      square: 'rounded-none',
    },
  },
  defaultVariants: { size: 'default', shape: 'circle' },
})
export type AvatarAppearance = VariantProps<typeof avatarStyles>
