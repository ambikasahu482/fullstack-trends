import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
      <Title text1={'ABOUT'} text2={'US'}/>
      </div>

      <div className='my-10 flex flex-col md:flex-row gap-16'>
          <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
          <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
           <p>“Shopping with us means more than getting a product — it means being part of a community that values honesty, quality and connection.”</p>
           <p>Join us in shaping a smarter way to shop and sell: where items gain new life, people build meaningful businesses and every transaction opens a door to opportunity.”</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>Our marketplace brings together millions of buyers and sellers across the globe to discover items, share stories and unlock new possibilities.</p>
          </div>
      </div>
      <div className='text-xl py-4'>
           <Title text1={'WHY'} text2={'CHOSE US'}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>Our Quality Assurance team ensures every product meets our highest standards before it reaches you.We follow rigorous testing and inspection procedures to guarantee performance, durability and reliability.</p>
       </div>

       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>With intuitive search, smart filters and one‑tap checkout, we’ve removed the hassle so you can focus on the joy of shopping.</p>
       </div>

       <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>We’re committed to delivering exceptional customer service at every touchpoint — because your satisfaction isn’t just a goal, it’s our guarantee.</p>
       </div>

      </div>
      <NewsletterBox/>
    </div>
  )
}

export default About


