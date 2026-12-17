
import HomeRouting from "./HomeRouting"
import TestsRouting from "./TestsRouting"
import SignsRouting from "./SignsRouting"
import RulesRouting from "./RulesRouting"
import { Routes } from "react-router-dom"

const Routing = () => {
  return (

    <>
      <Routes>
        {HomeRouting}
        {TestsRouting}
        {SignsRouting}
        {RulesRouting}
      </Routes>
    </>
  )
}

export default Routing