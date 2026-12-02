import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AmbienceProvider } from './hooks/useAmbience.tsx'
import { QuizProvider } from './hooks/useQuiz.tsx'
import { I18nProvider } from './i18n/I18nProvider.tsx'
import { InstructionsPage } from './pages/InstructionsPage.tsx'
import { LandingPage } from './pages/LandingPage.tsx'
import { QuizPage } from './pages/QuizPage.tsx'
import { ResultPage } from './pages/ResultPage.tsx'

function AnimatedRoutes() {
  const location = useLocation()
  const reduce = useReducedMotion()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduce ? undefined : { opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      >
        <Routes location={location}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/instructions" element={<InstructionsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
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
