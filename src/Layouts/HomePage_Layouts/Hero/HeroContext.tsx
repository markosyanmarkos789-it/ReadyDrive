import { useNavigate } from "react-router-dom"

const HeroContext = () => {
  const navigate = useNavigate()
  const navigateTestPage = () => {
    navigate(`/tests`)
  }
  const navigateRulesPage = () => {
    navigate("/rules")
  }
  return (
    <div className="flex h-full">
      <div className="flex font-[sans-sherif] mt-[10vh] mb-[15px]">
        <div className="flex flex-col h-fit max-h-[67dvh] overflow-y-auto custom-scrollbar
                rounded-[20px] bg-white/20 backdrop-blur-sm
                px-[20px] py-[30px] gap-[15px] tracking-[1px]
                max-w-[320px] md:max-w-[500px] lg:max-w-[600px]
                xl:max-w-[700px] 2xl:max-w-[950px]">
          <div className="flex ">
            <div className={`flex items-center gap-[10px] p-[10px_15px] rounded-[20px] bg-[#2f7cf7]/80`}>
              <i className="fa-solid fa-graduation-cap text-[20px]" style={{ color: "rgb(255, 255, 255)" }}></i>
              <span className="text-white flex text-center text-[14px] xl:text-[18px]">Քո ճանապարհը դեպի վարորդական վկայական</span>
            </div>
          </div>
          <div>
            <div className="text-[18px] md:text-[25px] 2xl:text-[65px] 2xl:leading-18 lg:text-[32px] xl:text-[42px] font-bold leading-8 xl:leading-12  ">
              <p className="text-[#002953]">Պատրաստվիր</p>
              <p className="text-[#002953]">վարորդական քննությանը</p>
            </div>
            <div className="text-[16px] md:text-[19px] lg:text-[22px] xl:text-[28px] 2xl:text-[40px] text-[#002953]">
              <span className=" flex">Սովորիր ճանապարհային երթևեկության կանոնները,լուծիր թեստեր և ստուգիր գիտելիքդ</span>
            </div>
          </div>
          <div className="flex gap-[10px] flex-wrap">
            <div>
              <button onClick={navigateTestPage} className="flex items-center text-white gap-[10px] p-[8px_25px] bg-blue-500 rounded-[20px] xl:text-[22px] cursor-pointer">
                <i className="fa-solid fa-play "></i>
                <span className="font-[arial] ">Սկսել թեստը</span>
                <i className="fa-solid fa-arrow-right-long"></i>
              </button>
            </div>
            <div>
              <button onClick={navigateRulesPage} className="flex items-center text-[#2f7cf7] bg-white gap-[10px]  p-[8px_25px] border-b border-2 border-blue-500 rounded-[20px] xl:text-[22px] cursor-pointer">
                <i className="fa-solid fa-book-open"></i>
                <span className="font-[arial]">Ուսումնասիրել կանոնները</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>



  )
}

export default HeroContext