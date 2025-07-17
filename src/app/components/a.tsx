import React from 'react'

type Props = {
    href?:string
    text:string 
    cn?:string
    src?:string
    alt?:string
    ccn?:string
}

export default function A({href, text, cn ,src ,alt , ccn}: Props) {
  return (
    <div>
        <a href={href} className={` text-[var(--Grayish-Blue)] ${ccn}`}>{text} <img src={src} alt={alt} className={` ${cn} `} />       </a>    
    </div>
  )
}