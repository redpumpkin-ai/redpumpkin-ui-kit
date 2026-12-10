import { createContext } from 'react'

export type ButtonGroupSize = 'sm' | 'default' | 'lg'

export const ButtonGroupContext = createContext<{
  orientation: 'horizontal' | 'vertical'
  size?: ButtonGroupSize
}>({ orientation: 'horizontal' })
