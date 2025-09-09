import React from 'react'
const footStyle ={
    fontFamily: "Item",
    fontSize: "18px",
};
function Footer({emoji}) {
  return (
    <div style={{textAlign:"center", marginTop: "50px", marginBottom:"50px"}}>
      <span style={footStyle}>Created by NinnniN {emoji} </span>
      <br/>
      <span style={footStyle}>Copyright @ 2025 Southeast Asia</span>
    </div>
  )
}

export default Footer
