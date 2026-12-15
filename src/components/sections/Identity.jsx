import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import SectionTitle from '../common/SectionTitle'
import './Identity.css'


const identity=[
  {en:'MINIMAL DESIGN', img:'./images/identity_1.png'},
  {en:'RELEVANT', img:'./images/identity_2.png'},
  {en:'REASONABLE', img:'./images/identity_3.png'},
  {en:'QUALITY', img:'./images/identity_4.png'}
]


const Identity = () => {
  const {t}=useTranslation()
  const texts = t('identity.items', {returnObjects:true})
  const [activeIndex, setActiveIndex]=useState(1)

  return (
    <section className='section gray identity' id='identity'>
      <div className="inner">
        <SectionTitle
        eyebrow="Identity"
        title={t('identity.title')} 
        linkText={t('identity.link')}
        linkClass='sm'
        />
        <ul className='cards'>
          {identity.map((item, index)=>(
          <li
          className={index==activeIndex? 'active':''}
          onMouseEnter={()=>setActiveIndex(index)}
          key={item.en}>
            <img src={item.img} alt={item.en} />
            <div className="text">
              <p>{item.index}</p>
              <h3>{texts[index].name}</h3>
              <p className="desc">
                {texts[index].desc}
              </p>
            </div>
          </li>
          ))}
        </ul>
      </div>

    </section>
  )
}

export default Identity