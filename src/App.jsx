import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Xizmatlar from './components/Xizmatlar'

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <main className='py-20'>
        <Xizmatlar />
      </main>
    </div>
  )
}

export default App 