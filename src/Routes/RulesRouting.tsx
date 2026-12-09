import { Routes, Route } from "react-router-dom"
import RulesPage from "../Pages/Rules/Rules_Page"

const RulesRouting = () => {
    return (
        <Routes>
            <Route path="/rules" element={<RulesPage />}></Route>
        </Routes>
    )
}
export default RulesRouting