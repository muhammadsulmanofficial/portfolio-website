
import { useState } from 'react'
import toast from 'react-hot-toast'
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Send
} from 'lucide-react'
import { EMAIL } from '../data/portfolio'

const INITIAL_FORM = {
  name: '',
  email: '',
  message: ''
}

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [sending, setSending] = useState(false)

  const updateField = ({ target: { name, value } }) => { //Nested Destructuring: target object ke andar name aur value ko directly extract kar raha hai 
    setForm(current => ({
      ...current,
      [name]: value // isko Dynamic ojbect key ya Computed property name kehte hain, jo ke object ke key ko variable ke value se set karta hai. Yahan pe name variable ka value form ke field ka name hoga (name, email, ya message) aur uske corresponding value ko set karega.
    }))
  }

  const submitContact = async (event) => {
    event.preventDefault()

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.message.trim()
    ) {
      toast.error('Please complete all fields.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailRegex.test(form.email.trim())) {
      toast.error('Please enter a valid email address.')
      return
    }

    setSending(true)

    try {
      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: ACCESS_KEY,
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            subject: `Portfolio enquiry from ${form.name.trim()}`
          })
        }
      )

      const result = await response.json()

      if (result.success) {
        toast.success('Message sent successfully!')
        setForm(INITIAL_FORM)
      } else {
        toast.error(result.message || 'Failed to send message.')
      }
    } catch (error) {
      toast.error('Something went wrong. Please try again.')
      console.error('Contact form error:', error)
    } finally {
      setSending(false)
    }
  }

  return (
    <section
      id="contact"
      className="section-wrap section-block contact-section"
    >
      <div className="contact-panel">

        <div className="contact-copy">
          <span className="eyebrow">
            <span /> HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let's make
            <br />
            <em>something great.</em>
          </h2>

          <p>
            Have an idea, a project or just want to say hello?
            My inbox is always open.
          </p>

          <a
            className="contact-email"
            href="mailto:${EMAIL}"
          >
            <Mail size={17} />
            muhammadsulmanofficial99@gmail.com
            <ArrowUpRight size={16} />
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/muhammadsulmanofficial"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-sulman-9b27983b2"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={submitContact}>
          <div className="form-heading">
            <span>01 — SEND A MESSAGE</span>
            <Send size={17} />
          </div>

          <label>
            Your name
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={updateField}
              placeholder="Your full name"
              autoComplete="name"
              required
            />
          </label>

          <label>
            Email address
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={updateField}
              placeholder="you@yourcompany.com"
              autoComplete="email"
              required
            />
          </label>

          <label>
            Your message
            <textarea
              name="message"
              value={form.message}
              onChange={updateField}
              placeholder="Tell me about your project, timeline, and budget..."
              rows={4}
              required
            />
          </label>

          <button
            className="button-primary form-submit"
            type="submit"
            disabled={sending}
          >
            {sending ? 'Sending...' : 'Send Message'}
            <ArrowUpRight size={17} />
          </button>

          <p className="form-disclaimer">
            Your message will be delivered securely through Web3Forms.
          </p>
</form>

      </div>
    </section>
  )
}
