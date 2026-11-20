import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiRedux,
  SiTailwindcss, SiPhp, SiMysql, SiPython,
  SiPostgresql, SiDjango, SiGit, SiGithub
} from 'react-icons/si'
import { Layers3, Monitor, Smartphone, MessageSquare, Clock, Shield, CheckCircle2 } from 'lucide-react'

export const EMAIL = 'muhammadsulmanofficial99@gmail.com'

export const NAV_ITEMS = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Services', 'services'],
  ['Testimonials', 'testimonials'],
  ['Contact', 'contact'],
]

export const SKILLS = [
  { name: 'HTML5', type: 'Frontend', icon: SiHtml5, color: '#e34f26' },
  { name: 'CSS3', type: 'Frontend', icon: SiCss, color: '#1572b6' },
  { name: 'JavaScript', type: 'Frontend', icon: SiJavascript, color: '#f7df1e' },
  { name: 'React', type: 'Frontend', icon: SiReact, color: '#61dafb' },
  { name: 'Redux Toolkit', type: 'Frontend', icon: SiRedux, color: '#764abc' },
  { name: 'Tailwind CSS', type: 'Frontend', icon: SiTailwindcss, color: '#06b6d4' },
  { name: 'PHP', type: 'Backend', icon: SiPhp, color: '#777bb4' },
  { name: 'MySQL', type: 'Database', icon: SiMysql, color: '#4479a1' },
  { name: 'Python', type: 'Learning', icon: SiPython, color: '#3776ab' },
  { name: 'PostgreSQL', type: 'Learning', icon: SiPostgresql, color: '#336791' },
  { name: 'Django', type: 'Learning', icon: SiDjango, color: '#092e20' },
  { name: 'Git & GitHub', type: 'Tools', icon: SiGit, color: '#f05032' },
]

export const PROJECTS = [
  { number: '01', title: 'Agency.AI', category: 'React · Tailwind CSS', description: 'A modern agency-style interface focused on clear content hierarchy, responsive layouts and polished interactions.', tags: ['React', 'Tailwind CSS'], url: 'https://agency-ai-two-livid.vercel.app', visual: 'agency', label: 'DIGITAL AGENCY' },
  { number: '02', title: 'Todo List', category: 'React · JavaScript', description: 'A focused task-management experience designed to make everyday planning simple and intuitive.', tags: ['React', 'JavaScript'], url: 'https://sulman-todo-list.vercel.app', visual: 'todo', label: 'TASK MANAGER' },
  { number: '03', title: 'Shopper E-commerce', category: 'HTML · CSS · React', description: 'An e-commerce frontend concept with product-focused layouts and a clean shopping experience.', tags: ['React', 'CSS'], url: 'https://shopper-ecommerce-store-nine.vercel.app', visual: 'shop', label: 'ONLINE STORE' },
  { number: '04', title: 'Nexcent', category: 'HTML · Tailwind CSS', description: 'A responsive landing page concept with structured sections, clear calls to action and modern styling.', tags: ['HTML', 'Tailwind CSS'], url: 'https://nexcent-pi.vercel.app', visual: 'nexcent', label: 'LANDING PAGE' },
  { number: '05', title: 'LightCode', category: 'Frontend Development', description: 'A clean web interface exploring typography, spacing and responsive component design.', tags: ['HTML', 'CSS', 'JavaScript'], url: 'https://lightcode-one.vercel.app', visual: 'light', label: 'WEB EXPERIENCE' },
  { number: '06', title: 'Discussion Forum', category: 'PHP · MySQL · Bootstrap', description: 'A forum application where users can explore topics, search discussions and interact with questions and answers.', tags: ['PHP', 'MySQL', 'Bootstrap'], url: 'http://discussion-forum.infinityfreeapp.com', visual: 'forum', label: 'COMMUNITY FORUM' },
]

export const SERVICES = [
  { icon: Monitor, title: 'Frontend Development', text: 'Modern, polished interfaces built with clean, maintainable frontend code.' },
  { icon: Smartphone, title: 'Responsive Websites', text: 'Layouts that feel natural and work beautifully across mobile, tablet and desktop.' },
  { icon: Layers3, title: 'React UI Development', text: 'Reusable components and interactive experiences with React and modern tools.' },
]

export const VALUES = [
  {
    icon: MessageSquare,
    title: 'Clear communication',
    text: 'You will always know where your project stands. No ghosting, no surprises — just honest updates.'
  },
  {
    icon: Clock,
    title: 'On-time delivery',
    text: 'Deadlines are respected. If something changes, you hear it from me first — not after the deadline.'
  },
  {
    icon: Shield,
    title: 'Clean, maintainable code',
    text: 'Built to last — easy to update, easy to hand over to another developer if needed.'
  },
  {
    icon: CheckCircle2,
    title: 'Revisions until it is right',
    text: 'I am not done until you are happy with the result. Your satisfaction is the final checkpoint.'
  }
]


export const REVEAL = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
}
