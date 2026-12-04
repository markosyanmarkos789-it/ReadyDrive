import { useState } from "react"
import { container, paddingItems } from "../../db/Style"
import NavBarForHeader from "./NavBar"
import BurgerMenu from "./BurgerMenu"
import logo from "../../assets/logo.png"
import { Link } from "react-router-dom"
const Header_layouts = () => {
  const [isOpen, setIsOpen] = useState(false)
  return (
     <div className={`${container}`}>
       <header>
         <div className="flex justify-between items-center">
           <div>
             <img width={70} src={logo} alt="" />
           </div>
           <div>
             <NavBarForHeader />
           </div>
           <div className="xl:hidden">
             <i
               className="fa-solid fa-bars text-[#0055a8] text-[30px]"
               onClick={() => setIsOpen(true)}
             ></i>
           </div>
         </div>
       </header>
       <div>
         <BurgerMenu isOpen={isOpen} setIsOpen={setIsOpen} />
       </div>
     </div>
  )
}

export default Header_layouts