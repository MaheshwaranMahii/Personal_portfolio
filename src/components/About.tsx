import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        About Me
      </motion.h2>
      <div className="grid md:grid-cols-3 gap-6">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="md:col-span-2 text-slate-300 leading-relaxed"
        >
          Final Year B.E CSE (Cybersecurity) – Dhanalakshmi Srinivasan College of Engineering, Coimbatore.
          Passionate about offensive and defensive security, with hands-on experience in VAPT, network
          monitoring, and security policy implementation. I enjoy building tools and automations that make
          security operations efficient.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass neon-border rounded-xl p-4"
        >
          <div className="text-sm text-slate-300">
            <div className="font-medium text-foreground">Focus Areas</div>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Web application security and API testing</li>
              <li>Active Directory hardening and access control</li>
              <li>SIEM log analysis and detection engineering</li>
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}





