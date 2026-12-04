const HeroContext = () => {
    return (
        <div className="flex pt-[50px] h-full">
            <div className="flex  max-w-[800px] font-[sans-sherif]">
                <div className="flex flex-col tracking-[1px]">
                    <div className="flex">
                        <div className={`flex items-center gap-[10px] p-[10px_15px] rounded-[20px] bg-[#2f7cf7]/80`}>
                            <i className="fa-solid fa-graduation-cap" style={{ color: "rgb(255, 255, 255)" }}></i>
                            <span className="text-white flex text-center text-[12px]">Քո ճանապարհը դեպի վարորդական վկայական</span>
                        </div>
                    </div>
                    <div className="text-[18px] font-bold ">
                        <p className="text-[#002953]">Պատրաստվիր</p>
                        <p className="text-[#002953]">վարորդական քննությանը</p>
                    </div>
                    <div className="text-[18px] text-[#002953]">
                        <span>Սովորիր ճանապարհային երթևեկության կանոնները,լուծիր թեստեր և ստուգիր գիտելիքդ</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HeroContext