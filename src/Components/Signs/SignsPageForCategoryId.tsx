import Footer_Layouts from "../../Layouts/Footer/Footer"
import Header_layouts from "../../Layouts/Header/Header"
import SignsInCategories from "../../Layouts/SignsPageForCategoryId/SignsInCategory"

const SignsPageForCategoryId_Component = () => {

  return (
    <div className="min-h-screen flex flex-col">
      <div className="shrink-0">
        <Header_layouts />
      </div>

      <main className="flex-1">
        <SignsInCategories />
      </main>

      <div className="shrink-0">
        <Footer_Layouts />
      </div>
    </div>
  )
}

export default SignsPageForCategoryId_Component