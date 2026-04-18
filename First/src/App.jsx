import React from 'react'
import {useGSAP} from '@gsap/react'
import gsap from 'gsap'
import Page1 from './pages/Page1'
import Page2 from './pages/Page2'
import Page3 from './pages/Page3'

const App = () => {
//  useGSAP(()=>{
//      gsap.to("h1",{
//       x:-100,
//       duration:3,
//       delay:0.5
//      })
//  })


  return (
    <div>
      <Page1 />
      <Page2 />
      <Page3 />
    </div>
  )
}

export default App
