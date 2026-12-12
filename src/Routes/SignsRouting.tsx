import { Routes,Route } from "react-router-dom"
import SignsPage from "../Pages/Signs/Signs_Page"
import Signs_PageForCategoryId from "../Pages/Signs/Signs_PageForCategoryId"

const SignsRouting = () => {
    return (
        <Routes>
            <Route path="/signs" element={<SignsPage />}></Route>
            <Route path="/signs/:url" element={<Signs_PageForCategoryId />}></Route>
        </Routes>
    )
}

export default SignsRouting