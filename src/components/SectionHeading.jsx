import { motion } from 'framer-motion'
import { REVEAL } from '../data/portfolio'

export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div
      variants={REVEAL}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      className="section-heading"
    >
      <span className="eyebrow"><span />{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}
