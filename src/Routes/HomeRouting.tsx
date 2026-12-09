import { Routes,Route } from "react-router-dom"
import HomePage from "../Pages/Home/Home_Page"

const HomeRouting = () => {
    return (
        <Routes>
            <Route path="/" element={<HomePage />}></Route>
        </Routes>
    )
}

export default HomeRouting