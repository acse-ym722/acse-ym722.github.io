import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AgentMemoryCase from './cases/agents/AgentMemoryCase'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AgentMemoryCase />
  </StrictMode>,
)
