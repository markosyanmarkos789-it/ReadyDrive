import { Routes,Route } from "react-router-dom"
import TestsPage from "../Pages/Tests/Tests_Page"

const TestsRouting = () => {
    return (
        <Routes>
            <Route path="/tests" element={<TestsPage />}></Route>
        </Routes>
    )
}

export default TestsRouting