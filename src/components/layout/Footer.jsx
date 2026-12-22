import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import Logo from '../common/Logo'
import './Footer.css'

const menuIds = ['about', 'identity', 'collection', 'projects', 'recruit', 'review']

const Footer = () => {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const familyRef = useRef(null)

  const menus = t('footer.menus', { returnObjects: true })
  const familySites = t('footer.familySites', { returnObjects: true })
  const menuList = Array.isArray(menus) ? menus : []
  const siteList = Array.isArray(familySites) ? familySites : []

  useEffect(() => {
    const header = document.querySelector('header')
    const headerH = header ? header.offsetHeight : 0

    const onScroll = () => {
      const hero = document.querySelector('.hero')
      const heroBottom = hero ? hero.offsetHeight - headerH : 0
      setShowTop(window.scrollY > heroBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClickOutside = (e) => {
      if (familyRef.current && !familyRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const scrollToTop = (e) => {
    e.preventDefault()
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <footer className='footer'>
      <div className="inner">
        <div className="top">
          <Logo />
          <div ref={familyRef} className={isOpen ? 'family open' : 'family'}>
            <button type='button' onClick={() => setIsOpen(!isOpen)}>
              <span>FAMILY SITE</span>
              <span className="arrow" aria-hidden="true" />
            </button>
            {isOpen && (
              <ul>
                {siteList.map((site) => (
                  <li key={site}>
                    <a href="#">{site}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <ul className="fnb">
          {menuList.map((menu, index) => (
            <li key={menu}>
              <a href={`#${menuIds[index] || 'top'}`}>{menu}</a>
            </li>
          ))}
        </ul>

        <div className="bottom">
          <address>{t('footer.address')}</address>
          <div className="policy">
            <a href="#" className="strong">{t('footer.privacy')}</a>
            <a href="#">{t('footer.terms')}</a>
          </div>
        </div>

        <p className="copy">{t('footer.copy')}</p>
      </div>

      <a
        href="#top"
        onClick={scrollToTop}
        className={showTop ? 'top-btn show' : 'top-btn'}
      >
        {t('common.top')}
      </a>
    </footer>
  )
}

export default Footer
