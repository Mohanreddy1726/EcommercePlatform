import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Odio corporis exercitationem asperiores, qui nam sequi alias repellat rem. Ex, maiores laudantium. Soluta sint doloribus rem culpa eum esse quaerat aliquam.</p>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsam, voluptatum molestias omnis, dignissimos provident, architecto sed aspernatur sapiente voluptate at optio. Voluptate ab quas vitae, quibusdam deserunt rerum reprehenderit autem!</p>
            <b className='text-gray-800'>Our Mission</b>
            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Fugit neque eligendi soluta incidunt sed maxime nostrum facilis ipsum, necessitatibus, voluptatem, dolorem alias vitae? Eligendi, debitis. Commodi error explicabo perferendis labore.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
          <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
              <b>Quality Assurance:</b>
              <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis, tempore, fuga voluptatem non assumenda molestiae</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
              <b>Convenience:</b>
              <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis, tempore, fuga voluptatem non assumenda molestiae</p>
          </div>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
              <b>Exceptional Customer Service:</b>
              <p className='text-gray-600'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Reiciendis, tempore, fuga voluptatem non assumenda molestiae</p>
          </div>
      </div>
      <NewsLetterBox />
    </div>
  )
}

export default About
