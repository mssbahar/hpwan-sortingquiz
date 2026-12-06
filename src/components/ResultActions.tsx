import { useState } from 'react'
import { Download, Link2, RotateCcw, Share2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { HOUSES, houseList } from '../data/houses.ts'
import { useI18n } from '../i18n/I18nProvider.tsx'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { line, type PersonalityProfile } from '../utils/portrait.ts'
import { downloadBlob, renderResultCard } from '../utils/resultCard.ts'

export function ResultActions({ profile }: { profile: PersonalityProfile }) {
  const { t, lang } = useI18n()
  const { retake } = useQuiz()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const [notice, setNotice] = useState('')
  const lead = profile.primary[0]
  const title = profile.primary.length > 1 ? houseList(profile.primary) : lead ? HOUSES[lead].name : ''
  const descriptor = profile.title ? line(lang, profile.title) : ''

  async function cardBlob() {
    return renderResultCard({ t, lang, profile, origin: window.location.origin })
  }

  async function saveCard() {
    downloadBlob(await cardBlob(), 'sorting-ceremony.png')
    setNotice(t.result.saved)
  }

  async function shareResult() {
    const blob = await cardBlob()
    const file = new File([blob], 'sorting-ceremony.png', { type: 'image/png' })
    const text = `${t.result.shareText(title, descriptor)} ${window.location.origin}`
    const payload = { title: t.title, text, files: [file] }
    if (navigator.canShare?.(payload)) {
      await navigator.share(payload)
      setNotice(t.result.shared)
      return
    }
    downloadBlob(blob, 'sorting-ceremony.png')
    await navigator.clipboard.writeText(text)
    setNotice(t.result.copied)
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.origin)
    setNotice(t.result.copied)
  }

  return (
    <>
      {notice ? <p className="notice" role="status">{notice}</p> : null}
      <div className="actions result-actions">
        <button className="button primary" type="button" onClick={() => void shareResult()}>
          <Share2 size={18} /> {t.result.share}
        </button>
        <button className="button" type="button" onClick={() => void saveCard()}>
          <Download size={18} /> {t.result.save}
        </button>
        <button className="button" type="button" onClick={() => void copyLink()}>
          <Link2 size={18} /> {t.result.copy}
        </button>
        <button className="button" type="button" onClick={() => setConfirming(true)}>
          <RotateCcw size={18} /> {t.result.retake}
        </button>
      </div>
      {confirming ? (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="retake-title">
          <div className="modal-card">
            <h2 id="retake-title">{t.result.confirmTitle}</h2>
            <p>{t.result.confirmBody}</p>
            <div className="actions">
              <button className="button" type="button" onClick={() => setConfirming(false)}>
                {t.result.cancel}
              </button>
              <button
                className="button primary"
                type="button"
                onClick={() => {
                  retake()
                  navigate('/')
                }}
              >
                {t.result.confirm}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
