import React from 'react'

function HeaderCal(props) {
  return (
    <div>
      <h1 style={props.titleC}>
        {props.titleName}
        
      </h1>
      <img style={{display: "block", margin: "0 auto", width: "150px"}}
      src={props.imgName} alt="" />
    </div>
  )
}

export default HeaderCal
//หรือ จะใช้เเบบนี้ก็ได้
// function HeaderCal(props) {
//    const{ titleName, imgName} = props
//   return (
//     <div>
//       <h1 style={{textAlign:"center"}}>
//         {titleName}
//       </h1>
//       <img style={{display: "block", margin: "0 auto", width: "150px"}}
//       src={imgName} alt="" />
//     </div>
//   )
// }

// export default HeaderCal
