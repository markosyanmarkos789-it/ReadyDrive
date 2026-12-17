import { Route } from "react-router-dom"
import SignsPage from "../Pages/Signs/Signs_Page"
import Signs_PageForCategoryId from "../Pages/Signs/Signs_PageForCategoryId"

// const SignsRouting = () => {
//     return (
//         <>
//             <Route path="/signs" element={<SignsPage />}></Route>
//             <Route path="/signs/:url" element={<Signs_PageForCategoryId />}></Route>
//         </>
//     )
// }

const SignsRouting = [
    <Route key="signs" path="/signs" element={<SignsPage />}></Route>,
    <Route key="signs-category" path="/signs/:url" element={<Signs_PageForCategoryId />}></Route>
]

export default SignsRouting