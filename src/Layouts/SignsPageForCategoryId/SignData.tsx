type ChildComp = {
    title: string,
    img: string,
    description: string,
    onClose: () => void
}

const SignData = ({ title, img, description, onClose }: ChildComp) => {
    return (
        <div className="fixed z-999 top-0 w-full h-[100vh]">
            <div className="overflow-y-auto bg-white/70 backdrop-blur-md left-0 h-[100vh] w-full flex justify-center items-center">
                <div className="flex h-full items-center">
                    <div className="flex overflow-y-auto font-[sans-sherif] mx-[10px] mb-[15px]">
                        <div className="flex flex-col h-fit max-h-[67dvh] overflow-y-auto border-2 border-gray-300
                                        rounded-[20px] bg-white/20 backdrop-blur-sm
                                        px-[20px] py-[30px] gap-[15px] tracking-[1px]
                                        max-w-[320px] md:max-w-[500px] lg:max-w-[600px]
                                        xl:max-w-[700px] 2xl:max-w-[950px] items-center">
                            <div className="absolute right-5 text-[40px] top-0">
                                <button className="cursor-pointer" onClick={onClose}>
                                    ✕
                                </button>
                            </div>

                            <div className="w-[150px]"><img src={img} alt="" /></div>
                            <div className="text-center"><span>{title}</span></div>
                            <div><span>{description}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SignData