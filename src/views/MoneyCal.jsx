import React from 'react'
import NavBar from '../components/NavBar'
import HeaderCal from '../components/HeaderCal'
import money from "./../assets/money.png"
import Footer from '../components/Footer'
function MoneyCal() {
  return (
    <div>
    <NavBar/>
    <HeaderCal titleName="Money Cal" imgName={money}
    titleC={{textAlign:"center", color:"rgba(54, 7, 226, 0.91)"}}
    />
    <Footer emoji="😂"/>
    </div>
  )
}

export default MoneyCal
