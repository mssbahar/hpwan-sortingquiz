import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, type Dictionary } from './en.ts'
import { ms } from './ms.ts'
import { loadLanguage, saveLanguage } from '../utils/storage.ts'
import type { Lang } from '../types.ts'

const dictionaries: Record<Lang, Dictionary> = { en, ms }

interface I18nValue {
  lang: Lang
  t: Dictionary
  setLang: (lang: Lang) => void
}

const I18nContext = createContext<I18nValue | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => loadLanguage())

  useEffect(() => {
    saveLanguage(lang)
    document.documentElement.lang = lang === 'ms' ? 'ms' : 'en'
    document.title = dictionaries[lang].title
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      t: dictionaries[lang],
      setLang: setLangState,
    }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext)
  if (!value) throw new Error('useI18n must be used within I18nProvider')
  return value
}
