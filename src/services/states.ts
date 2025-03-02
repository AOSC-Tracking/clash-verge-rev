import {
  createContext,
  createElement,
  use,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react'

import noop from '@/utils/noop'

type ThemeMode = 'light' | 'dark'

const ThemeModeContext = createContext<ThemeMode>('light')
const SetThemeModeContext =
  createContext<Dispatch<SetStateAction<ThemeMode>>>(noop)

export const ThemeModeProvider = ({
  initialState,
  children,
}: {
  initialState: ThemeMode
  children?: ReactNode
}) => {
  const [mode, setMode] = useState<ThemeMode>(initialState)
  return createElement(
    ThemeModeContext,
    { value: mode },
    createElement(SetThemeModeContext, { value: setMode }, children),
  )
}

export const useThemeMode = () => use(ThemeModeContext)
export const useSetThemeMode = () => use(SetThemeModeContext)
