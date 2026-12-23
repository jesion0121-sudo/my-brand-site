import React from 'react'
import './Review.css'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'

const reviewImgs = [
  { img: '/images/review_1.png', link: '#' },
  { img: '/images/review_2.png', link: '#' },
  { img: '/images/review_3.png', link: '#' },
  { img: '/images/review_4.png', link: '#' },
  { img: '/images/review_5.png', link: '#' }
]

const Review = () => {
  const { t } = useTranslation()
  const reviewItems = t('review.items', { returnObjects: true })

  return (
    <section className='section review' id='review'>
      <div className="inner">
        <SectionTitle
          title={t('review.title', { returnObjects: true })}
          linkText={t('review.link')}
          linkClass='sm'
        />
        <ul className="frames">
          {reviewImgs.map((item, index) => (
            <li key={index}>
              <div className="photo">
                <img src={item.img} alt={reviewItems[index].title} />
              </div>
              <div className="info">
                <h4>{reviewItems[index].title}</h4>
                <p>{reviewItems[index].desc}</p>
                <a href={item.link}>{t('review.item_link')}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Review
