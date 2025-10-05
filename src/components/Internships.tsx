import { motion } from 'framer-motion'

const internships = [
  {
    role: 'VA/PT Intern',
    company: 'Vdart Software Services',
    period: 'July 2025 – Present',
    desc: 'Working on web application security testing, reporting, and remediation assistance.'
  },
  {
    role: 'Research Intern',
    company: 'DeltaWare Solutions',
    period: 'Mar 2025 – May 2025',
    desc: 'Researched security frameworks and contributed to detection use-cases in SIEM.'
  },
]

export default function Internships() {
  return (
    <section id="internships" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        Internships
      </motion.h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {internships.map((it, i) => (
          <motion.div
            key={it.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="relative overflow-hidden rounded-xl neon-border glass p-5 hover:shadow-neon transition-shadow"
          >
            <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-cyan-400/10 blur-2xl" />
            <div className="font-medium text-foreground">{it.role} @ {it.company}</div>
            <div className="text-sm text-slate-400">{it.period}</div>
            <p className="mt-3 text-slate-300">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}





