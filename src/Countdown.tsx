import { useState, useEffect } from 'react'
import {wedding} from './wedding'
import {motion} from 'motion/react'

function getRemaining() {
    const target = new Date(wedding.eventDate).getTime()
    const diff = Math.max(0, target - Date.now())

    return [
        Math.floor(diff / 86400000),
        Math.floor(diff / 3600000) % 24,
        Math.floor(diff / 60000) % 60,
        Math.floor(diff / 1000) % 60
    ]
}

export default function Countdown() {
    const [time, setTime] = useState(getRemaining)

    useEffect(() => {
        const timer = setInterval(() => {
            setTime(getRemaining())
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    return (
        <motion.section className="countdown"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        >
            <p className="eyebrow">The Countdown</p>
            <h2>Until we say <br/><i>I do</i></h2>

            <div className="countdown-grid">
                {time.map((value, index) => (
                    <div className="time-unit" key={index}>
                    <span>{String(value).padStart(2, '0')}</span>
                    <small>
                    {['Days', 'Hours', 'Minutes', 'Seconds'][index]}
                    </small>
                    </div>
                ))}
                </div>

                <p>Every moment brings us closer</p>
        </motion.section>
    )
}