import { useState, type FormEvent } from 'react'
import { clinic, whatsappLink } from '../data/clinic'

type Props = {
  compact?: boolean
}

export function AppointmentForm({ compact = false }: Props) {
  const [sent, setSent] = useState(false)

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const mode = String(data.get('mode') || '')
    const concern = String(data.get('concern') || '').trim()
    const preferred = String(data.get('preferred') || '').trim()

    const message = [
      'Appointment request – Prakriti Homoeopathic Clinic',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Consultation type: ${mode}`,
      preferred ? `Preferred time: ${preferred}` : '',
      concern ? `Concern: ${concern}` : '',
    ]
      .filter(Boolean)
      .join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
    setSent(true)
    e.currentTarget.reset()
  }

  return (
    <form className="form-grid" onSubmit={onSubmit}>
      {sent && (
        <div className="success-banner">
          WhatsApp is opening with your appointment request. If it does not open, call{' '}
          {clinic.phoneDisplay}.
        </div>
      )}

      <div className="form-row">
        <label>
          Full name
          <input name="name" required placeholder="Your name" autoComplete="name" />
        </label>
        <label>
          Phone / WhatsApp
          <input
            name="phone"
            required
            placeholder="10-digit mobile number"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
      </div>

      <div className="form-row">
        <label>
          Consultation type
          <select name="mode" required defaultValue="In-clinic">
            <option>In-clinic</option>
            <option>Online</option>
          </select>
        </label>
        <label>
          Preferred time
          <input name="preferred" placeholder="e.g. Weekday evening" />
        </label>
      </div>

      {!compact && (
        <label>
          Health concern (optional)
          <textarea name="concern" placeholder="Briefly share what you would like to discuss" />
        </label>
      )}

      <p className="form-note">
        Submitting opens WhatsApp with your details so the clinic can confirm availability. Prior
        appointment is required.
      </p>

      <button type="submit" className="btn btn-gold">
        Book via WhatsApp
      </button>
    </form>
  )
}
