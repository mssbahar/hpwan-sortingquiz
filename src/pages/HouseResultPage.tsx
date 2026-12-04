import { Navigate } from 'react-router-dom'
import { useQuiz } from '../hooks/useQuiz.tsx'
import { isComplete } from '../utils/storage.ts'

export function HouseResultPage() {
  const { attempt } = useQuiz()
  if (!attempt) return <Navigate to="/" replace />
  if (!isComplete(attempt)) return <Navigate to="/quiz" replace />
  if (!attempt.ceremonySeen) return <Navigate to="/sorting" replace />
  return <Navigate to="/result" replace />
}
