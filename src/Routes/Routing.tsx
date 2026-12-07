import { Routes, Route } from "react-router-dom"
import HomePage_Component from "../Components/HomePage"
import TestsPage_Component from "../Components/TestsPage"
const Routing = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage_Component />}></Route>
      <Route path="/tests" element={<TestsPage_Component />}></Route>
    </Routes>
  )
}

export default Routing