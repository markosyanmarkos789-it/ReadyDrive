import { Link } from "react-router-dom"
type BurgerMenuProps = {
    isOpen: boolean,
    setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const BurgerMenu = ({ isOpen, setIsOpen }: BurgerMenuProps) => {
    return (
        <div className={`
          fixed z-[999] right-0 top-0 h-screen w-[250px] overflow-y-auto  flex flex-col gap-[70px] p-[30px_0_80px_40px] pt-[30px] pl-[40px] backdrop-blur-[15px] bg-[#0f2b4880] transition-transform duration-300
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}>
            <div className="flex flex-col h-full justify-between gap-[20px]">
                <div className="flex flex-col gap-[70px]">
                    <div>
                        <img
                            src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABoAAAAaCAYAAACpSkzOAAAACXBIWXMAAAsTAAALEwEAmpwYAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAACLSURBVHgBzdJLCoAwDEXR4Eq6/011KU+EFhzYfB/BguAk90iNAJjrGUI+T3P3Zb2Ajb0QbGiwsWOTiZktBuZuVLDwbAZLf2BksHzlngBAWiItREO0IB1RMD5ywMLIJX86LVfXsgwt6+0JlbFIII1lBsMzlatwz4Lwc80GAzFbTETF2MgJ2xAV+cDmDaWLPW7ovWELAAAAAElFTkSuQmCC"
                            alt="close"
                            className="text-white cursor-pointer"
                            onClick={() => setIsOpen(false)}
                        />
                    </div>
                    <nav className="flex flex-col text-[20px] gap-[20px] mb-[20px]">
                        <div><Link className="navBurger-item" to={"/"}>Գլխավոր</Link></div>
                        <div><Link className="navBurger-item" to={"/"}>Թեստեր</Link></div>
                        <div><Link className="navBurger-item" to={"/"}>Կանոններ</Link></div>
                        <div><Link className="navBurger-item" to={"/"}>Նշաններ</Link></div>
                    </nav>
                </div>
                <div className=" text-white text-[15px] tracking-[1px]">
                    <span>© 2026 Ready Drive</span>
                </div>
            </div>
        </div>
    )
}
export default BurgerMenu