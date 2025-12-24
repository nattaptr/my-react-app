import { ButtonProps } from './Button.types'
import { StyledButton } from './Button.styles'

export const Button = ({
  variant = 'contained',
  color = 'primary',
  size = 'md',
  children,
  ...rest
}: ButtonProps) => {
  return (
    <StyledButton variant={variant} color={color} size={size} {...rest}>
      {children}
    </StyledButton>
  )
}