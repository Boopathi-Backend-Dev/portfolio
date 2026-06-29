import React from 'react'
import Navbar from './Navbar'
import Hero from './Hero'
import TechStack from './TechStack'
import Progress from './Progress'
import Experience from './Experience'
import Contact from './Contact'
import ScrollToTop from './ScrollToTop'

const Route = () => {
  return (
    <>
    <Navbar></Navbar>
    <Hero></Hero>
   <TechStack></TechStack>
   <Progress></Progress>
   <Experience></Experience>
   <Contact></Contact>
   <ScrollToTop></ScrollToTop>
    
    </>
  )
}

export default Route