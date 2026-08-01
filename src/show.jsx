import axios from "axios"
import { useEffect, useState } from "react"

const Show =()=>{
  const[myData,setMyData]=useState([])
  useEffect(()=>{
    axios.get("http://localhost:1100/complaint/data")
    .then((res)=> setMyData(res.data)
    )
    .catch(err => console.log(err)
    )
  },[])
  const ans = myData.map((e)=>{
     return(
      <>
       <div id="data-div">
        <h6>Name - {e.name}</h6>
         <h6> Email- {e.email}</h6>
          <h6>Subject - {e.subject}</h6>
          <h6> Desc - {e.desc}</h6>
       </div>
      </>
     )
  })
  return(
    <>
    <div  id="main-data">
      <h1>ALL COMPLAINT IS HERE</h1>
        <div id="main-div-api">
           {ans}
        </div>
    </div>
    </>
  )
}
export default Show