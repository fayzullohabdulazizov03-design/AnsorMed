import React from 'react'
import Button from './Button'
import brat from '../images/brat.png'

const Hero = () => {
    return (
        <div className='bg-cyan-500 text-white flex '>
            <div className="w-full max-w-4xl mx-auto px-5 flex justify-between items-center">
                <div className="w-full max-w-[450px]">
                    <h1 className='text-2xl font-bold mb-5'>Tabiiy davolash usullari yordamida kasalliklardan xalos bo'ling.</h1>
                    <p className='mb-5 '>Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko'p uchraydigan kasalliklarni yengishda yordam beradi. Sog'ligingizni o'z ishining professionallariga ishonib topshiring.
                    </p>
                    <Button />
                </div>

                <div className="">
                    <img src={brat} alt="bratti_qattig'i" />
                </div>
            </div>
        </div>
    )
}

export default Hero