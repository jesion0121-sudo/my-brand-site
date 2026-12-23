import React, { useEffect, useState } from 'react'
import './Collection.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'

const slides = [
  { type: 'bed', img: '/images/collection_1.png', link: '/#' },
  { type: 'chair', img: '/images/collection_2.png', link: '/#' },
  { type: 'chair', img: '/images/collection_3.png', link: '/#' },
  { type: 'drawer', img: '/images/collection_4.png', link: '/#' },
  { type: 'drawer', img: '/images/collection_5.png', link: '/#' },
  { type: 'shelf', img: '/images/collection_6.png', link: '/#' },
  { type: 'table', img: '/images/collection_7.png', link: '/#' },
  { type: 'table', img: '/images/collection_8.png', link: '/#' },
  { type: 'chair', img: '/images/collection_9.png', link: '/#' }
]

// const track = [...slides, ...slides]

const Collection = () => {
  const { t } = useTranslation()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const autoSlides = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 2500)
    return () => clearInterval(autoSlides)
  }, [])

  const getOffset = (index) => {
    const len = slides.length
    let diff = (index - current + len) % len
    if (diff > len / 2) diff -= len
    return diff
  }

  return (
    <section className='section  collection'
      id='collection'>
      <div className="inner">
        <SectionTitle
          title={
            <>
              {t('collection.title')}{' '} <span className="highlight">{t('collection.highlight')}</span>
            </>
          }
          desc={t('collection.desc', { returnObjects: true })}
        />
        <div className="slider">
          <ul className="slides">
            {slides.map((item, index) => {
              const offset = getOffset(index)
              return (
                <li
                  key={index}
                  className={offset === 0 ? 'active' : ''}
                  style={{
                    transform: `translateX(${offset * 312}px) scale(${offset === 0 ? 1 : 0.85})`,
                    opacity: Math.abs(offset) > 3 ? 0 : 1,
                    zIndex: slides.length - Math.abs(offset),
                    pointerEvents: Math.abs(offset) > 3 ? 'none' : 'auto',
                  }}
                >
                  <a href={item.link || '#'} target="_blank" rel="noopener noreferrer">
                    <img src={item.img} alt={item.type} />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Collection