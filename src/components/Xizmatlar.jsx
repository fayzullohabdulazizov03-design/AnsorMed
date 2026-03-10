import React from 'react'
import { xizmatlar } from '../data'
import Button from './Button'

const Xizmatlar = () => {
    return (
        <div className='w-full max-w-4xl mx-auto px-5'>
            <h2 className='text-center font-bold text-3xl mb-16'>Xizmatlar</h2>

            <ul className='flex flex-col gap-y-10 mb-16'>
                {
                    xizmatlar.map((xizmat) => {
                        return (
                            <li className='flex items-center'>
                                <img className='mr-5' width={200} src={xizmat.img} alt={xizmat.description} />
                                <div>
                                    <h3>{xizmat.title}</h3>
                                    <p>{xizmat.description}</p>
                                </div>
                            </li>
                        )
                    })
                }
            </ul>

            <div className="flex justify-center">
                <Button />
            </div>
        </div >
    )
}

export default Xizmatlar