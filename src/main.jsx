import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import DualChatbot from './DualChatbot.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DualChatbot />
  </StrictMode>,
)
