import styled from 'styled-components'
import { color, fontSize, space, textAlign } from 'styled-system'
import { TextProps } from './TextProps'

const H2 = styled.h2<TextProps>`
  ${space};
  ${color};
  ${fontSize};
  ${textAlign};
