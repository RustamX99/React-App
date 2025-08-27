import React from 'react'

const App = () => {
  return (
    <section className='w-screen h-dvh pl-5'>
      <h1 className='text-3xl font-extrabold mt-10'>Welcome to React JS</h1>
      <h2 className='text-xl font-semibold mt-10'>This is my first React app</h2>
      <ul className='mt-6'>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>React</li>
      </ul>
      <h4 className='font-bold text-lg mt-6'>What is React</h4>
      <p className='mt-5'>React nima? React - bu Facebook tomonidan yaratilingan ochiq kodli JavaScript kutubxonasi bolib asosan foydalanuvchi interfeyslarini (UI) yaratish uchun mo'ljallangan U yagona sahifali ilovalar (single-page application) va dinamik sezgir web-ilovalarni ishlab chiqishda keng qo'lanilinadi.</p>
      <h4 className='font-bold text-lg mt-6'>What is single page application(SPA)</h4>
      <p className='mt-5'>SPA (Single-page application) - bu bitta sahifali web-ilova bolib, unda sahifa kontenti dinamik ravishda yangilanadi va foydalanuvchining har bir amalida butun sahifani qaytadan yuklash talab qilinmaydi. JavaScript yordamida faqat kerakli kontenti ozgartiriladi, bu esa ilovani tezkor va foydalanuvchi uchun qulay qiladi.</p>
    </section>
  )
}

export default App