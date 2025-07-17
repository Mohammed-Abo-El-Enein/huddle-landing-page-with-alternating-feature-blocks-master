import React from 'react'
import P from './p'
import Img from './img'
import Phone from './phone'
import Email from './email'
import IconSocial from './iconSocial'
import H from './H'
import Button from './button'
import Input from './Input'
import A from './a'


type Props = {}

export default function Footer({}: Props) {
  return (
    <div className='flex flex-col text-[var(--Very-Pale-Blue)] bg-[var(--Very-Dark-Cyan)] 
     lg:flex-row w-full justify-evenly text-start  lg:gap-10 lg:items-center '>


<div className="flex flex-col gap-5 w-90  mt-5 ">
    <Img src='/logo.svg' alt=''cn=' w-55 ml-7 mt-20 ' />
   

<div className=" flex gap-5 items-center ">
    <Img src='icon-location.svg' alt='' cn='w-[20px] h-[20px] mb-[60px] ml-[30px] '/>
    <P txt='Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
      incididunt ut labore et dolore magna aliqua'
       cn='m-5  ' />
      </div>

       <Phone/>
    
       <Email/>
       <br />
       
</div>
<br />


<div className=" flex flex-col gap-5  ml-[30px]  lg:mt-20">

 <A href='About Us.html' text='About Us' />
 <A href='What We Do.html' text='What We Do' />
 <A href='FAQ.html' text='FAQ' />

</div>

<br />
<div className="flex flex-col gap-5 ml-[30px]  lg:mt-20">
<A href='About Us.html' text='Career' />
 <A href='What We Do.html' text='Blog' />
 <A href='FAQ.html' text='Contact Us' />

</div>
<br />
<div className='flex justify-center  lg:mt-10'><IconSocial/></div>


    </div>
  )
}