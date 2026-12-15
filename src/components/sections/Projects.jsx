import React from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'
import SectionTitle from '../common/SectionTitle'
import useInView from '../../hooks/useInView'
import './Projects.css'

const projectImages = ['/images/B2B.png', '/images/B2C.png']
const REVEAL_GAP = 160

const Projects = () => {
  const { t } = useTranslation()
  const projects = t('projects.items', { returnObjects: true })
  const projectList = Array.isArray(projects) ? projects : []
  const [projectsRef, inView] = useInView(0.2)

  return (
    <section
      ref={projectsRef}
      className={inView ? 'section gray projects in-view' : 'section gray projects'}
      id='projects'
    >
      <div className="inner">
        <div className="reveal" style={{ '--delay': '0ms' }}>
          <SectionTitle title={t('projects.title')} />
        </div>

        <div className="cards">
          {projectList.map((item, index) => (
            <article
              key={item.name}
              className="card reveal"
              style={{ '--delay': `${(index + 1) * REVEAL_GAP}ms` }}
            >
              <div className="card-head">
                <p className="meta">{item.meta}</p>
                <h3 className="name">{item.name}</h3>
              </div>

              <div className="card-img">
                <img src={projectImages[index]} alt={item.name} />
              </div>

              <div className="card-body">
                <div className="card-text">
                  <h4 className="card-title">{item.title}</h4>
                  <p className="card-desc">{item.desc}</p>
                </div>

                <div className="card-foot">
                  <Button className="sm">{t('projects.button')}</Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
