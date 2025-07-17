import React from 'react'
import Button from './button'
import H from './H'
import P from './p'

type Props = {}

export default function HeroSection({}: Props) {
  return (
    <div className='flex flex-col  justify-center items-center gap-8 mt-20
                    lg:flex-row  lg:ml-5  '>

            <div className=' flex flex-col  lg:items-start '>
              <H h1=' Build The Community Your Fans Will Love ' cn=''/>

           
               <P cn='text-[15px] pl-13 pr-13 text-[var(--Very-Dark-Cyan)] text-center lg:text-start lg:pl-8 lg:pr-28'
                txt='Huddle re-imagines the way we build communities. You have a voice, but so does your audience. 
                     Create connections with your users as you engage in genuine discussion.'/>


          <Button/>
          </div>

          <img src="/illustration-mockups.svg" alt="" className='w-[80%] lg:w-[50%] m-5'></img>

    </div>
  )
}