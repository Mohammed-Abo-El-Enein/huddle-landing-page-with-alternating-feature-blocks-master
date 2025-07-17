import React from 'react'
import H from './H'

type Props = {
    src: string
    alt?: string
    cn?:string
    h2:string
    text:string
    ccn?:string
}

export default function Card({src, alt , cn ,h2,text,ccn}: Props) {
  return (
    <div className={`flex flex-col  justify-center items-center  w-[90%] lg:h-[440px] rounded-2xl
    shadow-[0px_0px_20px_var(--Grayish-Blue)] bg-white
    `}>

       <div className={`flex flex-col  justify-around items-center mt-5 mb-5 w-[90%] lg:gap-5  ${cn}`}>
        <img className={`max-w-[350px] max-h-[400px]  lg:max-w-[450px] lg:max-h-[500px]  mt-2.5 `}src={src} alt={alt} />
        
        <br />
        <div className='flex flex-col  justify-center items-center text-center lg:items-start lg:text-start m-4  lg:w-[34%] lg:m-0'>

        <h2 className={`text-xl font-bold text-[var(--Very-Dark-Cyan)]  mb-1 `}>{h2}</h2>
       
        <p className={` text-gray-500 text-[15px] leading-relaxed  ${ccn}`}>{text}</p>
        </div>

          </div>
       
    </div>
  )
}