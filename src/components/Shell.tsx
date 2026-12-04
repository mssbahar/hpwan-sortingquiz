import type { CSSProperties, ReactNode } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { Candles, Particles } from './Atmosphere.tsx'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useAmbience } from '../hooks/useAmbience.tsx'
import type { Lang } from '../types.ts'

export type SceneName =
  | 'invitation'
  | 'hall'
  | 'entrance'
  | 'corridor'
  | 'library'
  | 'courtyard'
  | 'observatory'
  | 'moonlight'
  | 'greathall'
  | 'mirror'
  | 'ceremony'
  | 'house'
  | 'joint'

const SCENE_IMAGES: Partial<Record<SceneName, string>> = {
  invitation: '/art/hall.jpg',
  hall: '/art/hall.jpg',
  entrance: '/art/entrance.jpg',
  corridor: '/art/corridor.jpg',
  library: '/art/library.jpg',
  courtyard: '/art/moonlight.jpg',
  observatory: '/art/library.jpg',
  moonlight: '/art/moonlight.jpg',
  greathall: '/art/hall.jpg',
  mirror: '/art/library.jpg',
  ceremony: '/art/hall.jpg',
}

export function Shell({
  scene,
  className = '',
  style,
  children,
}: {
  scene: SceneName
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  const { t } = useI18n()
  const sceneImage = SCENE_IMAGES[scene]
  const frameStyle = {
    ...style,
    ...(sceneImage ? { '--scene-image': `url(${sceneImage})` } : {}),
  } as CSSProperties
  return (
    <div className={`shell scene-${scene} ${className}`} style={frameStyle}>
      <div className="atmosphere" aria-hidden="true">
        <div className="stone" />
        <div className="wash" />
        <div className="arch" />
        <div className="moon" />
        <div className="shelves" />
        <div className="embers" />
        <div className="stars" />
        <div className="sunshaft" />
        <div className="mist" />
        <Candles />
        <Particles />
      </div>
      <header className="topbar">
        <LanguageSwitcher />
        <SoundToggle />
      </header>
      <main className="stage">{children}</main>
      <footer className="site-footer">
        <p className="credit">{t.credit}</p>
      </footer>
    </div>
  )
}

function LanguageSwitcher() {
  const { lang, setLang, t } = useI18n()
  const options: Lang[] = ['en', 'ms']
  return (
    <div className="switch" role="group" aria-label="Language">
      {options.map((option) => (
        <button key={option} type="button" aria-pressed={lang === option} onClick={() => setLang(option)}>
          {t.language[option]}
        </button>
      ))}
    </div>
  )
}

function SoundToggle() {
  const { muted, toggle } = useAmbience()
  const { t } = useI18n()
  const label = muted ? t.sound.off : t.sound.on
  return (
    <button className="icon-button" type="button" onClick={toggle} aria-pressed={!muted} aria-label={label} title={label}>
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </button>
  )
}
