import { motion } from 'framer-motion'

const certs = [
  'Google Cybersecurity',
  'Python Automation (InternLeap)',
  'AZ-500 (Ongoing)',
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        Certifications
      </motion.h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((c, i) => (
          <motion.div
            key={c}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass neon-border rounded-xl p-5"
          >
            <div className="text-cyan-300">{c}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}




