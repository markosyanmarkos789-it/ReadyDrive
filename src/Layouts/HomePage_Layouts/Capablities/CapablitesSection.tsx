import { container } from "../../../db/Style"
import test from "../../../assets/OportunitesImage/Tests.png"
import sings from "../../../assets/OportunitesImage/signs.png"
import rules from "../../../assets/OportunitesImage/rules.png"
import { useNavigate } from "react-router-dom"
const OurCapablities_Layouts = () => {
    const navigate = useNavigate();
    const navigateTestsPage = () => {
        navigate("/tests")
    }

    const navigateSignsPage = () => {
        navigate("/signs")
    }

    const naviateRulesPage = () => {
        navigate("/rules")
    }
    return (
        <div className="bg-white relative z-88">
            <div className={`${container}`}>
                <div className="py-[40px] flex flex-col gap-[20px]">
                    <div className="flex items-center justify-center gap-5">
                        <div className="w-[20%] h-[2px] bg-blue-500"></div>

                        <h2 className="text-2xl font-bold text-blue-950 text-center">
                            Մեր հնարավորությունները
                        </h2>

                        <div className="w-[20%] h-[2px] bg-blue-500"></div>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6  justify-items-center">
                        <div className="flex m-[10px] max-w-[470px] flex-col w-fit text-center rounded-[20px] bg-gray-100 py-[20px]">
                            <div>
                                <img className="rounded-[20px]" src={test} alt="" />
                            </div>
                            <div className="px-[20px] flex flex-col h-full justify-between w-[100%] ">
                                <div className="pb-[10px]">
                                    <div className="text-[25px]">Թեստեր</div>
                                    <div className="text-[20px] text-gray-500">Ստուգիր գիտելիքներդ և պատրաստվիր քննությանը Թեստերի միջոցով</div>
                                </div>
                                <div className="flex items-center justify-center gap-5">
                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                    <button onClick={navigateTestsPage}>
                                        <div className=" cursor-pointer rounded-[50px] bg-blue-500 flex justify-center w-[40px] h-[40px] items-center">
                                            <i className="fa-solid fa-arrow-right-long text-white "></i>
                                        </div>
                                    </button>

                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                </div>
                            </div>
                        </div>
                        <div className="flex m-[10px] max-w-[470px] flex-col w-fit text-center rounded-[20px] bg-gray-100 py-[20px]">
                            <div>
                                <img className="rounded-[20px]" src={sings} alt="" />
                            </div>
                            <div className="px-[20px] flex flex-col h-full justify-between w-[100%]">
                                <div className=" pb-[10px]">
                                    <div className="text-[25px]">Ճանապարհային նշաններ</div>
                                    <div className="text-[20px] text-gray-500">Ծանոթացիր Ճանապարհային նշաններին և դրանց նշանակությանը</div>
                                </div>
                                <div className="flex items-center justify-center gap-5">
                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                    <button onClick={navigateSignsPage}>
                                        <div className=" cursor-pointer rounded-[50px] bg-blue-500 flex justify-center w-[40px] h-[40px] items-center">
                                            <i className="fa-solid fa-arrow-right-long text-white "></i>
                                        </div>
                                    </button>

                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                </div>
                            </div>
                        </div>
                        <div className="flex m-[10px] max-w-[470px] flex-col w-fit text-center rounded-[20px] bg-gray-100 py-[20px] ">
                            <div>
                                <img className="rounded-[20px]" src={rules} alt="" />
                            </div>
                            <div className="px-[20px]  flex flex-col h-full justify-between w-[100%]">
                                <div className="pb-[10px]">
                                    <div className="text-[25px]">Ճանապարհային Կանոններ</div>
                                    <div className="text-[20px] text-gray-500">Սովորիր երթևեկության Կանոնները հեշտ և պարզ ձևով</div>
                                </div>
                                <div className="flex items-center justify-center gap-5">
                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                    <button onClick={naviateRulesPage}>
                                        <div className=" cursor-pointer rounded-[50px] bg-blue-500 flex justify-center w-[40px] h-[40px] items-center">
                                            <i className="fa-solid fa-arrow-right-long text-white "></i>
                                        </div>
                                    </button>

                                    <div className="w-[50%] h-[2px] bg-blue-500"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurCapablities_Layouts