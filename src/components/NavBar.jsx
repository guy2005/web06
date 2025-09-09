import React from 'react'
import { Link } from 'react-router-dom'
function NavBar() {
    const container = {
        display: "flex",
        justifyContent : "space-between",
        alignItems: "center",
        backgroundColor: "#fe0000",
        padding: "10px 40px"
    }
    const menu = {
        listStyleType: "none",
        display: "flex",
        gap: "15px"
    }
    const menuAction ={
        color: "rgba(245, 169, 19, 1)",
        fontWeight: "bold"
    }
    const linkAction = {
        textDecoration: "none",
        color: "rgba(167, 116, 16, 1)"
    }
  return ( 
    <div style={container}>
      <div style={{fontSize: "30px", fontWeight:"bold", color:"white"}}>DTI Cal</div>
      <ul style={menu}>
        <li style={menuAction}><Link to="/">HOME</Link></li>            
        <li style={menuAction}><Link to="/Moneycal">MONEY Cal</Link></li>
        <li style={menuAction}><Link to="/Square">SQUARE Cal</Link></li>
        <li style={menuAction}><Link to="/CarCal">CAR Cal</Link></li>
        <li style={menuAction}><Link to="/BmrCal">BMI Cal</Link></li>
      </ul>
    </div>
  )
}

export default NavBar
