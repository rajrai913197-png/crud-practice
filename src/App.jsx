import { Routes, Route } from "react-router-dom";
import Post from "./post";
import Show from "./show"
const App = ()=>{
  return(
    <>
    <Routes>
      <Route path="/" element={<Post />} />
      <Route path="/show" element={<Show />} />
      
    </Routes>
    </>
  )
}
export default App;