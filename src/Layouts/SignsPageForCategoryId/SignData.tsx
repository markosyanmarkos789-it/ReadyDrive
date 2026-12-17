type ChildComp = {
    title: string,
    img: string,
    description: string,
    onClose: () => void
}

const SignData = ({ title, img, description, onClose }: ChildComp) => {
    return (
        <div className="fixed z-[999] inset-0 w-full h-dvh
                bg-white/70 backdrop-blur-md
                flex justify-center items-center p-[15px]">

            <div className="relative flex flex-col
                    w-full max-w-[950px]
                    custom-scrollbar
                    max-h-[67dvh] overflow-y-auto
                    border-2 border-gray-300
                    rounded-[20px] bg-white/20 backdrop-blur-sm
                    px-[20px] py-[30px] gap-[15px]
                    tracking-[1px] items-center">

                <div className="absolute right-5 top-0 text-[40px]">
                    <button className="cursor-pointer" onClick={onClose}>
                        ✕
                    </button>
                </div>

                <div className="w-[150px] flex justify-center ">
                    <img className="max-h-[150px]" src={img} alt="" />
                </div>

                <div className="text-center font-bold">{title}</div>

                <div>{description}</div>

            </div>
        </div>
    )
}

export default SignData