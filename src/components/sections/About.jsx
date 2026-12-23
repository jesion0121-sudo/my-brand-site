import React, { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'
import './About.css'

const REVEAL_GAP = 180

const CountDown = ({ from, to, start, delay = 0 }) => {
  const [year, setYear] = useState(from)

  useEffect(() => {
    if (!start || from <= to) return

    const steps = from - to
    const duration = 1200
    let step = 0
    let timer

    const wait = setTimeout(() => {
      timer = setInterval(() => {
        step++
        setYear(from - step)
        if (step >= steps) clearInterval(timer)
      }, duration / steps)
    }, delay)

    return () => {
      clearTimeout(wait)
      clearInterval(timer)
    }
  }, [start, from, to, delay])

  return (
    <>
      SINCE <span className="year">{year}</span>
    </>
  )
}

const About = () => {
  const { t } = useTranslation()
  const desc = t('aboutUs.desc', { returnObjects: true })
  const descList = Array.isArray(desc) ? desc : []
  const [aboutRef, inView] = useInView(0.25)

  return (
    <section
      ref={aboutRef}
      className={inView ? 'section about in-view' : 'section about'}
      id='about'
    >
        {/* 데코 도형들 */}
        <span className="deco deco-yellow" aria-hidden="true" />
        <span className="deco deco-ring" aria-hidden="true" />
        <span className="deco deco-blue" aria-hidden="true" />
        
      <div className="inner">
        <div className="top">
          <div className="reveal" style={{ '--delay': '0ms' }}>
            <SectionTitle
              eyebrow={<CountDown from={2026} to={2006} start={inView} />}
              title={t('aboutUs.title')}
            />
          </div>
          <div className="desc">
            {descList.map((line, index) => (
              <p
                key={index}
                className="reveal"
                style={{ '--delay': `${(index + 1) * REVEAL_GAP}ms` }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
        <div
          className="visual reveal"
          style={{ '--delay': `${(descList.length + 1) * REVEAL_GAP}ms` }}
        >
          <img src="/images/aboutus.png" alt={t('aboutUs.title')} />
        </div>

      </div>
    </section>
  )
}

export default About
