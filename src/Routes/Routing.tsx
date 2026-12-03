import { Routes, Route } from "react-router-dom"
import HomePage_Components from "../Components/HomePage"
const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage_Components />}></Route>
    </Routes>
  )
}

export default Routing