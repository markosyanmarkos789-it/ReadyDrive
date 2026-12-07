import { Link, NavLink } from "react-router-dom"

const NavBarForHeader = () => {
  return (
    <div className="hidden flex gap-[30px] items-center text-white text-[20px] min-[1024px]:flex">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `relative tracking-[1px] text-[#0055a8]
    after:content-[''] after:absolute after:-bottom-[3px]
    after:left-0 after:w-0 after:h-[0.5px]
    after:bg-[#0055a8] after:transition-[width] after:duration-300 after:ease-in-out
    hover:after:w-full ${isActive ? "after:w-full" : ""}`
        }
      >
        Գլխավոր
      </NavLink>
      <NavLink
        to="/tests"
        className={({ isActive }) =>
          `relative tracking-[1px] text-[#0055a8] after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:w-0 after:h-[0.5px]
           after:bg-[#0055a8] after:transition-[width] after:duration-300 after:ease-in-out
           hover:after:w-full ${isActive ? "after:w-full" : ""}`
        }
      >Թեստեր</NavLink>
      <NavLink
        to="/rules"
        className={({ isActive }) =>
          `relative tracking-[1px] text-[#0055a8] after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:w-0 after:h-[0.5px]
           after:bg-[#0055a8] after:transition-[width] after:duration-300 after:ease-in-out
           hover:after:w-full ${isActive ? "after:w-full" : ""}`
        }
      >Կանոններ</NavLink>
      <NavLink
        to="/signs"
        className={({ isActive }) =>
          `relative tracking-[1px] text-[#0055a8] after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:w-0 after:h-[0.5px]
           after:bg-[#0055a8] after:transition-[width] after:duration-300 after:ease-in-out
           hover:after:w-full ${isActive ? "after:w-full" : "after:w-0"}`
        }
      >Նշաններ</NavLink>
    </div>
  )
}

export default NavBarForHeader