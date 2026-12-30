import { MotionConfig } from 'framer-motion'
import { InvitationLayout } from './components/InvitationLayout'
import './styles/cover.css'
import './App.css'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <InvitationLayout />
    </MotionConfig>
  )
}
