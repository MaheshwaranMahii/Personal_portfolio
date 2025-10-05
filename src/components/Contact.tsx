import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sent'>('idle')

  const onSubmit: React.FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    const data = Object.fromEntries(form.entries())
    console.log('message', data)
    setStatus('sent')
    e.currentTarget.reset()
  }

  return (
    <section id="contact" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        Contact
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass neon-border rounded-xl p-5">
          <div className="text-sm text-slate-300">
            <div>Email: <a className="text-cyan-300" href="mailto:maheshwaranofficial31999@gmail.com">maheshwaranofficial31999@gmail.com</a></div>
            <div className="mt-2">LinkedIn: <a className="text-cyan-300" href="https://www.linkedin.com/in/mahesh-waran-a9b2252a8" target="_blank" rel="noreferrer">View Profile</a></div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="glass neon-border rounded-xl p-5 space-y-3">
          <div>
            <label className="text-sm text-slate-300">Name</label>
            <input name="name" required className="mt-1 w-full bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
          </div>
          <div>
            <label className="text-sm text-slate-300">Email</label>
            <input type="email" name="email" required className="mt-1 w-full bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
          </div>
          <div>
            <label className="text-sm text-slate-300">Message</label>
            <textarea name="message" required rows={4} className="mt-1 w-full bg-transparent border border-white/10 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
          </div>
          <button className="px-4 py-2 rounded-md bg-cyan-500/20 text-cyan-300 hover:text-background hover:bg-cyan-400/90 shadow-neon transition-colors font-medium">Send Message</button>
          {status === 'sent' && <div className="text-emerald-300 text-sm">Message sent! I'll get back to you soon.</div>}
        </form>
        
      </div>

    </section>
  )
}


