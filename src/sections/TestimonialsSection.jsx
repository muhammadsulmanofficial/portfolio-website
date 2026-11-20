import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import { VALUES } from '../data/portfolio'

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="section-wrap section-block testimonials-section">
      <SectionHeading
        eyebrow="HOW I WORK"
        title={<>What you can expect<br /><span>when we work together.</span></>}
        text="A few promises I make to every client — before, during, and after the project."
      />
      
      <div className="values-grid">
        {VALUES.map((value, index) => {
          const Icon = value.icon   
          return (
            <motion.div
              key={value.title}
              className="value-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="value-icon">
                <Icon size={20} />  
              </div>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}