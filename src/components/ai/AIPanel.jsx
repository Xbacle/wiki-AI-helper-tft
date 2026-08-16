import { useState } from 'react'

export default function AIPanel({ open, onClose }) {
  const [question, setQuestion] = useState('')
  if (!open) return null
  return <aside className="ai-panel">
    <div className="ai-head"><b>TFT AI HELPER</b><button onClick={onClose}>×</button></div>
    <div className="ai-body"><div className="ai-placeholder">Ask about TFT...<br /><small>AI API is not connected in this version.</small></div></div>
    <form className="ai-form" onSubmit={(e) => e.preventDefault()}><input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Type message..." /><button>➤</button></form>
  </aside>
}
