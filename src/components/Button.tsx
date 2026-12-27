import type { ComponentProps } from 'react'

const VARIANTS = {
  primary: 'bg-primary text-white hover:bg-primary/90',
  gray: 'bg-light-gray text-text-secondary hover:bg-divider/60',
}

const BASE =
  'inline-flex h-12 shrink-0 items-center justify-center rounded-lg text-caption transition-colors'

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof VARIANTS
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`${BASE} ${VARIANTS[variant]} ${className}`} {...props} />
}

interface LinkButtonProps extends ComponentProps<'a'> {
  variant?: keyof typeof VARIANTS
}

/** 새 탭으로 여는 버튼 모양 링크 */
export function LinkButton({ variant = 'primary', className = '', ...props }: LinkButtonProps) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${BASE} ${VARIANTS[variant]} ${className}`}
      {...props}
    />
  )
}
