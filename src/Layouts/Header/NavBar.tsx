import { Link } from "react-router-dom"

const NavBarForHeader = () => {
  return (
    <div className="hidden flex gap-[30px] items-center text-white text-[20px] min-[1024px]:flex">
      <Link className="nav-item" to={"/"}>Գլխավոր</Link>
      <Link className="nav-item" to={"/"}>Թեստեր</Link>
      <Link className="nav-item" to={"/"}>Կանոններ</Link>
      <Link className="nav-item" to={"/"}>Նշաններ</Link>


    </div>
  )
}

export default NavBarForHeader