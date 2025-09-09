import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import Sedan from './../assets/sedan.png'
import Footer from '../components/Footer'
function CarCal() {
  return (
    <div>
    <NavBar/>
    <HeaderCal titleName="Car Cal" imgName={Sedan}
    titleC={{textAlign:"center", color:"rgba(24, 241, 140, 0.91)"}}
    />
    <Footer emoji= "😍"/>
    </div>
  )
}

export default CarCal
