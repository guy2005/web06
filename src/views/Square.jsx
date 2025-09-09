import React from "react";
import NavBar from "../components/NavBar";
import HeaderCal from "../components/HeaderCal";
import Squares from './../assets/stop.png'
import Footer from "../components/Footer";
function Square() {
  return (
    <div>
    <NavBar/>
    <HeaderCal titleName="Square" imgName={Squares}
    
    titleC={{textAlign:"center", color:"rgba(248, 17, 159, 0.91)"}}/>
    <Footer emoji="👿"/>
        
    </div>
  )
}

export default Square;
