import { styled } from '@mui/material/styles'
import MuiButton from '@mui/material/Button'

export const StyledButton = styled(MuiButton, {
  shouldForwardProp: (prop) => prop !== 'size',
})<{ size?: 'sm' | 'md' | 'lg' }>(({ theme, size }) => ({
  padding:
    size === 'sm'
      ? '6px 12px'
      : size === 'lg'
      ? '12px 24px'
      : '8px 16px',
  borderRadius: theme.shape.borderRadius,
}))