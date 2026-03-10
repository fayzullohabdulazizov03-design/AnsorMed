import React from 'react'
import Button from './Button'

const Header = () => {
    return (
        <header className='py-5 shadow-md'>
            <div className='w-full max-w-4xl mx-auto px-5 flex justify-between items-center'>
                <a className='text-2xl font-bold' href="#">
                    Logo
                </a>
                <div className='flex gap-4'>
                    <a href="#">Xizmatlar</a>
                    <a href="#">Dorilar</a>
                    <a href="#">Asal</a>
                    <a href="#">Kontaktlar</a>
                    <a href="#">Blog</a>
                </div>
                <Button/>
            </div>
        </header>
    )
}

export default Header