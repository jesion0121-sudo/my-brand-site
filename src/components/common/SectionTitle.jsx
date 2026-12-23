import React from 'react'
import './SectionTitle.css'

const SectionTitle = ({ eyebrow, title, linkText, linkClass, desc }) => {
  const descList = !desc ? [] : Array.isArray(desc)? desc : [desc]
  return (
    <div className='section-title'>
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
        {linkText && <a href='#' className={linkClass}>{linkText}</a>}
        {descList.map((item,index)=>(
        <p key={index} className="title-desc">{item}</p>
        ))}
      </div>
    </div>
  )
}

export default SectionTitle
