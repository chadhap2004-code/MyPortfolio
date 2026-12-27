import { useState } from 'react'
import { links } from '../data/content.js'

export default function Contact() {
  const [status, setStatus] = useState('')

  async function copy() {
    try {
      await navigator.clipboard.writeText(links.email)
      setStatus('Copied')
    } catch {
      setStatus('Couldn’t copy. Select the address instead.')
    }
  }

  return (
    <div className="page">
      <h2 className="title">Contact</h2>
      <p className="lead">Email is the best way to reach me.</p>
      <p className="email"><a href={`mailto:${links.email}`}>{links.email}</a></p>
      <div className="choices">
        <button onClick={copy}>Copy address</button>
        <span role="status">{status}</span>
      </div>
      <p className="elsewhere">
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.github}>GitHub</a>
        <a href={links.instagram}>Instagram</a>
        <a href={links.resume}>Resume (PDF)</a>
      </p>
    </div>
  )
}
