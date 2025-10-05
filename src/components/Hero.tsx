import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section id="home" className="pt-20 sm:pt-28 pb-16 sm:pb-24">
      <div className="grid md:grid-cols-2 items-center gap-10">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
          >
            Hi, I'm <span className="text-neon-green">Maheshwaran S</span>
            <br />
            <span className="text-lg sm:text-xl font-medium text-slate-300">Final Year Cybersecurity Student</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-5 text-slate-300 max-w-xl"
          >
            Skilled in VAPT, Network Security, Event Log Analysis & Security Frameworks.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-8 flex gap-4"
          >
            <a
              href="https://drive.google.com/file/d/1la-LWybL8OFCOnef2qXiLTvqXalvOpS5/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-md bg-cyan-500/20 text-cyan-300 hover:text-background hover:bg-cyan-400/90 shadow-neon transition-colors font-medium"
            >
              Download Resume
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-2xl blur-2xl bg-gradient-to-tr from-cyan-400/30 via-purple-400/20 to-emerald-400/20" />
          <div className="relative aspect-square w-64 sm:w-72 md:w-80 mx-auto rounded-2xl neon-border glass flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl">🛡️</div>
              <div className="mt-2 text-sm text-slate-300">Cybersecurity Enthusiast</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


