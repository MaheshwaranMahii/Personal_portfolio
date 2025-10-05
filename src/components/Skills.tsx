import { motion } from 'framer-motion'

const groups = [
  {
    title: 'Technical Skills',
    items: ['VAPT', 'Network Security', 'TCP/IP', 'Event Log Analysis', 'Active Directory'],
  },
  {
    title: 'Frameworks',
    items: ['NIST', 'ISO27001', 'PCI-DSS', 'ITIL', 'OWASP Top 10'],
  },
  {
    title: 'Tools',
    items: ['Burp Suite', 'SIEM tools', 'Nessus'],
  },
  {
    title: 'Platforms',
    items: ['VMware', 'VirtualBox', 'Linux'],
  },
  {
    title: 'Languages',
    items: ['Java', 'Python', 'Bash'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        Skills
      </motion.h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, i) => (
          <motion.div
            key={g.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass neon-border rounded-xl p-5 hover:shadow-neon transition-shadow"
          >
            <div className="font-medium text-cyan-300 mb-3">{g.title}</div>
            <div className="flex flex-wrap gap-2">
              {g.items.map(item => (
                <span key={item} className="text-sm px-3 py-1 rounded-md bg-white/5 border border-white/10">
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}





