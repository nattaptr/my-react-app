import { ButtonProps as MuiButtonProps } from '@mui/material/Button'

export interface ButtonProps extends MuiButtonProps {
  size?: 'sm' | 'md' | 'lg'
}