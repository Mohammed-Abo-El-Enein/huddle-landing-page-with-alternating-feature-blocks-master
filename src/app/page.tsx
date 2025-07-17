import Image from "next/image";
import Nav from "./components/nav";
import HeroSection from "./components/HeroSection";
import Stats from "./components/Stats";
import H from "./components/H";
import P from "./components/p";
import Button from "./components/button";
import Footer from "./components/footer";
import Card from "./components/card";


export default function Home() {
  return (
    <div className="m-0 p-0 flex flex-col justify-center items-center" >
   
   <div className="w-full h-auto bg-no-repeat bg-cover mb-[100px] -z-0 bg-[var(--Very-Pale-Cyan)]
                  bg-[url(/bg-hero-mobile.svg)] 
                  lg:bg-[url(/bg-hero-desktop.svg)] lg:h-[718]">
    <Nav />
    <HeroSection />
  </div>

  

  <div className="flex flex-col gap-5 items-center  ">
     <Card cn="lg:flex-row-reverse"
     src="illustration-grow-together.svg "
     h2="Grow Together"
     text="Generate meaningful discussions with your audience and build a strong, loyal community. 
          Think of the insightful conversations you miss out on with a feedback form."
     />
       
       <div className='mb-5'></div>
    <Card cn="lg:flex-row"
    src="illustration-flowing-conversation.svg"
    h2="Flowing Conversations"
    text=" You wouldn't paginate a conversation in real life, so why do it online? Our threads have 
          just-in-time loading for a more natural flow."
      ccn="m-1"
    />




     <div className='mb-5'></div>

  <Card cn="lg:flex-row-reverse"
  src="illustration-your-users.svg"
  h2="Your Users"
  text=" It takes no time at all to integrate Huddle with your app's authentication solution. This means, 
         once signed in to your app, your users can start chatting immediately."
    ccn="m-3"
/>


       </div>


       <div className="flex flex-col  justify-evenly gap-1.5  border-Grayish-Blue items-center h-[170px]  w-[90%]
        rounded-2xl mt-[70px]  relative z-10 mb-[-66px] lg:max-w-[800px] bg-white shadow-[0px_0px_20px_var(--Grayish-Blue)]">
         <H h3="Ready To Build Your Community?" cn="text-[18px] font-bold text-[var(--Very-Dark-Cyan)] mt-3"/>
         <Button/>
         
       </div>

       <Footer/>

 




    
    </div>
  );
}
