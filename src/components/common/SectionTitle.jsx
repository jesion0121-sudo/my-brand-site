import React from 'react'

const SectionTitle = ({ eyebrow, title, linkText, linkClass }) => {
  return (
    <div className='section-title'>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {linkText && <a href='#' className={linkClass}>{linkText}</a>}
      </div>
    </div>
  )
}

export default SectionTitle
