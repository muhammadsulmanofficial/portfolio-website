import { motion } from 'framer-motion'
import { ArrowDownRight } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { SERVICES } from '../data/portfolio'

export default function ServicesSection() {
  return (
    <section id="services" className="section-wrap section-block">
      <SectionHeading eyebrow="WHAT I CAN DO" title={<>Thoughtful work.<br /><span>Real-world impact.</span></>} text="I enjoy helping turn ideas into clear, functional and engaging web experiences." />
      <div className="services-grid">
        {SERVICES.map((service, index) => {
          const Icon = service.icon
          return (
            <motion.div key={service.title} className="service-card" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}>
              <span className="service-number">0{index + 1}</span><div className="service-icon"><Icon size={22} /></div><h3>{service.title}</h3><p>{service.text}</p><span className="service-arrow"></span>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
