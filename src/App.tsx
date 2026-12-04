import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AmbienceProvider } from './hooks/useAmbience.tsx'
import { QuizProvider } from './hooks/useQuiz.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { CombinedResultPage } from './pages/CombinedResultPage.tsx'
import { ExamplesPage } from './pages/ExamplesPage.tsx'
import { HouseResultPage } from './pages/HouseResultPage.tsx'
import { HouseRevealPage } from './pages/HouseRevealPage.tsx'
import { InstructionsPage } from './pages/InstructionsPage.tsx'
import { LandingPage } from './pages/LandingPage.tsx'
import { MbtiRevealPage } from './pages/MbtiRevealPage.tsx'
import { QuizPage } from './pages/QuizPage.tsx'

function AnimatedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/instructions" element={<InstructionsPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/sorting" element={<HouseRevealPage />} />
      <Route path="/house" element={<HouseResultPage />} />
      <Route path="/mirror" element={<MbtiRevealPage />} />
      <Route path="/examples" element={<ExamplesPage />} />
      <Route path="/result" element={<CombinedResultPage />} />
    </Routes>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AmbienceProvider>
        <QuizProvider>
          <BrowserRouter>
            <AnimatedRoutes />
          </BrowserRouter>
        </QuizProvider>
      </AmbienceProvider>
    </I18nProvider>
  )
}
