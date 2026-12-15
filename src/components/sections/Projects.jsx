import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import SectionTitle from '../common/SectionTitle'
import './Projects.css'


const projectImage = [
  { img: '/images/B2B.png' },
  { img: '/images/B2C.png' }
]


const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })

  return (
    <section className='section gray projects' id='projects'>
      <div className="inner">
        <SectionTitle
          title={t('projects.title')}
          // linkText={t('projects.link')}
          // linkClass='sm'
        />
        <div className="cards">
          {projects.map((item, index) => (
            <div key={index} className='card'>
              <p className='meta'>{item.meta}</p>
              <h3 className='name'>{item.name}</h3>
              <div className='card-img'>
                <img src={projectImage[index].img} alt={item.name} />
              </div>
              <h3 className='card-title'>{item.title}</h3>
              <p className='desc'>{item.desc}</p>
              <Button className='sm'>{t('projects.button')}</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
