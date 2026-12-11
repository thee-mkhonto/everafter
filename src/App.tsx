import './App.css';
import {useState} from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {wedding} from './wedding';
import Countdown from './Countdown'
import { ChevronDown } from 'lucide-react';

const scenes = [
  '/images/envelope-closed.webp',
  '/images/envelope-open.webp',
  '/images/invitation-card.png',
]

const reveal ={
  hidden: {opacity: 0, y: 40},
  visible: {opacity: 1, y:0}
}

function App() {
  const [stage, setStage] = useState(0);
  function openInvitation() {
    if (stage !== 0) return;
    setStage(1)
    setTimeout(() => {
      setStage(2)
    }, 1800)
    setTimeout(() => {
      setStage(3)
    }, 4500)
  }
  if (stage === 3) {
    return (
      <main className="invitation-page">
      <section className='hero'>
        <motion.img
          src={wedding.portrait}
          alt="Wedding Portrait"
          initial={{scale: 1.15}}
          animate={{scale: 1}}
          transition={{duration: 3}}
          />

          <motion.div
          className="hero-content"
          initial={{opacity: 0, y: 30}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1, delay: 0.5}}
          >
            <p> Two families. One Love.</p>
            <h1>{wedding.bride}</h1>
            <span>&</span>
            <h1>{wedding.groom}</h1>
            <p>{wedding.date}</p>
            <motion.div
            className="scroll-indicator"
            animate={{y: [0, 6, 0]}}
            transition={{
              duration:2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            onClick={() =>{
              document.querySelector('story')?.
              scrollIntoView({ behavior:'smooth'})
            }}>
              <span> Scroll to discover</span>
              <ChevronDown size={20}
              strokeWidth={1}/> </motion.div>
          </motion.div>
      </section>
       <motion.section className="story"
       variants={reveal}
       initial="hidden"
       whileInView="visible"
       viewport={{once: true, amount: 0.2}}
       transition={{duration:1.2}}
       >
        <p className="eyebrow"> Our Journey</p>
        <h2> A love rooted in<br/> family and tradition.</h2>
        <motion.img src="/images/our-story.webp"
        alt="Our love story"
        initial={{opacity: 0, scale: 0.95}}
        whileInView={{opacity: 1, scale: 1}}
        viewport={{once:true}}
        transition={{duration: 1.5}}
        />

        <p>
          Two hearts, two families, and a lifetime
          of beautiful memories yet to be made. </p>
          </motion.section>
          <Countdown/>
          </main>
    )}
  return (
    <main className="cover" onClick={openInvitation}>
      <AnimatePresence>
        <motion.img 
        key={stage}
        src={scenes[stage]}
        alt="Wedding Invitation"
        initial={{opacity: 0, scale: 1.04}}
        animate={{opacity: 1, scale: 1}}
        exit={{opacity: 0}}
        transition={{duration: 0.9}}
        className="cover__image"
        />
      </AnimatePresence>
      {stage === 0 && (
        <motion.button
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{delay: 0.8, duration: 1}}
          onClick={openInvitation}
          className="open-button">
            Tap to open <span>→</span>
        </motion.button>
      )}
      </main>
  )
}

export default App;