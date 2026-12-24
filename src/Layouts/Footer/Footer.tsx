import { container } from "../../db/Style"
import logo from "../../assets/Logo/logo(white).png"
import { NavLink } from "react-router-dom"
const Footer_Layouts = () => {
  return (
    <div className="bg-[#002953] ">
      <div className={`${container} py-[20px]`}>
        <div className="flex flex-col justify-between items-center gap-[10px]">
          <div className="flex text-center items-center gap-[20px]">
            <div>
              <img width={70} height={70} src={logo} alt="" />
            </div>
            <div className="flex flex-col items-center">
              <b className="text-white">ReadyDrive</b>
              <span className="text-gray-400">Սովորիր․ պատրաստվիր</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-[15px]">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `group relative text-white/50 hover:after:w-full after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:h-[1px] after:bg-white after:transition-all after:duration-300
                  ${isActive ? "text-white/100 after:w-full" : "after:w-0"}`
                }
              >
                Գլխավոր
              </NavLink>
              <NavLink
                to="/tests"
                className={({ isActive }) =>
                  `group relative text-white/50 hover:after:w-full after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:h-[1px] after:bg-white after:transition-all after:duration-300
                  ${isActive ? "text-white/100 after:w-full" : "after:w-0"}`
                }
              >
                Թեստեր</NavLink>
              <NavLink
                to="/rules"
                className={({ isActive }) =>
                  `group relative text-white/50 hover:after:w-full after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:h-[1px] after:bg-white after:transition-all after:duration-300
                  ${isActive ? "text-white/100 after:w-full" : "after:w-0"}`
                }
              >Կանոններ</NavLink>
              <NavLink
                to="/signs"
                className={({ isActive }) =>
                  `group relative text-white/50 hover:after:w-full after:content-[''] after:absolute after:-bottom-[3px] after:left-0 after:h-[1px] after:bg-white after:transition-all after:duration-300
                  ${isActive ? "text-white/100 after:w-full" : "after:w-0"}`
                }
              >Նշաններ</NavLink>
          </div>
          <div className=" text-gray-400 text-[15px] tracking-[1px]">
            <span>© 2026 Ready Drive</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer_Layouts