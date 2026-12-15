import React from 'react'
import './Recruit.css'
import { useTranslation } from 'react-i18next'
import Button from '../common/Button'



const Recruit = () => {
  const {t} = useTranslation()


  return (
    <section className='section recruit' id='recruit'>
      <div className="inner">
        <h2>{t('recruit.title')}</h2>
        <p>{t('recruit.desc')}</p>
      </div>
      <div className="buttons">
        <Button className="white">{t('recruit.links')}</Button>
        <Button className="line">{t('recruit.links')}</Button>
      </div>

    </section>
  )
}

export default Recruit