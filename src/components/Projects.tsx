import { motion } from 'framer-motion'

const projects = [
  {
    title: 'ActiveDirectory & Website Hosting Management',
    img: '/assets/project-ad.svg',
    desc: 'Configured AD, managed users, GPOs, and hosted internal website with secure policies.',
    bullets: [
      'Configured ActiveDirectory Domain Controller: Setup ADDS to manage user account permissions, enhancing network security and administrative efficiency.',
      'Deployed and Optimized Website Hosting: Utilized VMware for virtualizing hosting environments, achieving a 30% increase in server performance and uptime.',
      'Implemented Backup and Recovery Solutions: Established robust backup processes, ensuring a 99.9% data recovery rate and minimizing potential data loss.'
    ]
  },
  {
    title: 'Web Raptor – Unified Cybersecurity Reconnaissance (OSINT) Platform',
    img: '/assets/project-webraptor.svg',
    desc: 'Automates domain/URL OSINT by orchestrating Sublist3r, Amass, Nmap, Wappalyzer, Dirsearch, Nuclei, VirusTotal & URLVoid in one pipeline. Deployed on Vercel & GitHub.',
    bullets: [
      'Eight modules: subdomain enum, IP/WHOIS, port & service scan, tech fingerprinting, dir brute-force, vuln detection, reputation scoring, AI report generation',
      'Integrated OpenAI GPT API to generate human-readable security reports',
      'Modular, async architecture; supports future authenticated/batch scanning & SIEM integration',
      'Achieved ~60% reduction in manual analysis time with consistent results',
      'Improved student understanding of OSINT workflows during evaluations'
    ]
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-16 sm:py-24">
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-semibold mb-6"
      >
        Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group overflow-hidden rounded-xl neon-border glass hover:shadow-neon transition-shadow"
          >
            <div className="relative aspect-video overflow-hidden">
              <img src={p.img} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />
            </div>
            <div className="p-5">
              <div className="font-medium text-cyan-300">{p.title}</div>
              <p className="mt-2 text-sm text-slate-300">{p.desc}</p>
              {Array.isArray((p as any).bullets) && (
                <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-slate-300">
                  {(p as any).bullets.map((b: string) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}




