import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"
const Post = ()=>{
  let navigate = useNavigate()
  const [frm , setFrm]=useState({
    "name":'',
    "email":'',
    "subject":'',
    "desc":''
  })
  const openChanger =(e)=>{
       setFrm({
        ...frm,
        [e.target.name]:e.target.value
       })
  }
  const frmSubmt =(e)=>{
       e.preventDefault()
       console.log(frm);
       axios.post('http://localhost:1100/complaint/post',frm)
       .then(()=> alert("complaint submitted..."),navigate('/show'))
       .catch(err => alert(err))
     
  }
  return(
    <>
    <div className="main-div">
      <h4>COMPLAINT HERE , DEMOCRACY LIVE'S BETTER.</h4>
    <form onSubmit={frmSubmt} className="frm-div">
      <div className="inp-div">
      <h5>Full Name</h5>
      <input type="text" name="name" value={frm.name} onChange={openChanger}/> <br /> <br />
      </div>
      <div className="inp-div">
     <h5>Email</h5>
      <input type="text" name="email" value={frm.email}  onChange={openChanger} /> <br /> <br />
      </div>
      <div className="inp-div">
     <h5>Subject</h5>
      <input type="text" name="subject" value={frm.subject}   onChange={openChanger}/> <br /> <br />
      </div>
      <div className="inp-div">
      <h5 >Desc.</h5>
      <input type="text" name="desc" value={frm.desc}  onChange={openChanger} /> <br /> <br />
      </div>
      <button>Submit</button>
    </form>
    </div>

    </>
  )
}
export default Post