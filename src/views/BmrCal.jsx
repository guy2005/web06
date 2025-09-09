import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import Bmi from './../assets/bmi.png'
import Footer from '../components/Footer'
function BmrCal() {
  return (
    <div>
    <NavBar/>
    <HeaderCal titleName="Bmi Cal" imgName={Bmi} 
      titleC={{textAlign:"center", color:"rgba(226, 7, 7, 0.91)"}}
    />
    
    <Footer emoji="😀"/>

    </div>
  )
}

export default BmrCal
