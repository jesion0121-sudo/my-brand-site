import React, { useEffect, useState } from 'react'
import './Collection.css'
import SectionTitle from '../common/SectionTitle'
import { useTranslation } from 'react-i18next'

const slides = [
  { type: 'bed', img: '/images/collection_1.png', link: 'https://dodot.kr/product/%EB%B0%94%EC%9D%BC%EB%A0%88-%EC%97%90%EC%96%B4-ss-%EC%B9%A8%EB%8C%80%EB%A7%A4%ED%8A%B8%ED%8F%AC%ED%95%A8/509/category/86/display/1/' },
  { type: 'chair', img: '/images/collection_2.png', link: 'https://dodot.kr/product/%EB%A3%A8%ED%82%A4-%ED%94%8C%EB%9F%AC%EC%8A%A4-%EC%98%A4%ED%94%BC%EC%8A%A4-%EC%B2%B4%EC%96%B4/1338/category/104/display/1/' },
  { type: 'chair', img: '/images/collection_3.png', link: 'https://dodot.kr/product/%EB%AF%B8%EC%84%BC-%EC%B2%B4%EC%96%B4-20-%ED%8C%A8%EB%B8%8C%EB%A6%AD/1285/category/103/display/1/' },
  { type: 'drawer', img: '/images/collection_4.png', link: 'https://dodot.kr/product/%EC%BD%B0%ED%8A%B8%EB%A1%9C-3%EB%8B%A8-%ED%81%B0-%EC%B1%85%EC%83%81-%EC%84%9C%EB%9E%8D%EC%9E%A5/589/category/164/display/1/' },
  { type: 'drawer', img: '/images/collection_5.png', link: 'https://dodot.kr/product/%EB%B0%94%EC%9D%BC%EB%A0%88-%EC%8A%A4%ED%8A%9C%EB%94%94%EC%98%A4-1600-2%EB%8B%A8-%EC%88%98%EB%82%A9%EC%9E%A5/714/category/94/display/1/' },
  { type: 'shelf', img: '/images/collection_6.png', link: 'https://dodot.kr/product/%EC%BD%B0%ED%8A%B8%EB%A1%9C-%EC%97%90%EC%96%B4-600-3%EB%8B%A8-%EC%B1%85%EC%9E%A5-1%EB%8B%A8-%EB%A7%A4%EA%B1%B0%EC%A7%84/1468/category/163/display/1/' },
  { type: 'table', img: '/images/collection_7.png', link: 'https://dodot.kr/product/%EC%BD%B0%ED%8A%B8%EB%A1%9C-%EC%97%90%EC%96%B4-%EB%8D%B0%EC%8A%A4%ED%81%AC-1200x600/496/category/162/display/1/' },
  { type: 'table', img: '/images/collection_8.png', link: 'https://dodot.kr/product/%EB%B0%94%EC%9D%BC%EB%A0%88-800-%EC%88%98%EB%82%A9-%ED%99%94%EC%9E%A5%EB%8C%80/866/category/87/display/1/' },
  { type: 'chair', img: '/images/collection_9.png', link: 'https://dodot.kr/product/%ED%8C%8C%EB%B8%94-%EC%97%90%EC%96%B4-%EC%98%A4%ED%94%BC%EC%8A%A4-%EC%B2%B4%EC%96%B4/626/category/104/display/1/' }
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