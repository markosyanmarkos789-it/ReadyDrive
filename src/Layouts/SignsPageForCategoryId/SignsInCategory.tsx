import { useParams } from "react-router-dom";
import data from "../../data/SignsCategories.json"
import { useState } from "react";
import SignData from "./SignData";
import { container } from "../../db/Style";

type SignType = {
    id: number,
    img: string,
    title: string,
    description: string,
}

const SignsInCategories = () => {
    const { url } = useParams()

    const filterData = data.find((el) => url === el.url);
    const fil = filterData?.signs;

    const [selectedSign, setSelectedSign] = useState<SignType | null>(null);
    if (selectedSign !== null) {
        document.body.style.overflowY = "hidden";
    } else{
        document.body.style.overflowY = "auto";
    }
    return (
        <>
            <div className={`${container} py-[20px_40px]`}>
                <div className="flex justify-center items-center gap-4 sd:gap-8 pb-[30px]">
                    <div className="h-[3px] w-full flex-1 bg-blue-500 min-w-[15px] sd:min-w-[30px] sd:min-w-[100px] shrink"></div>
                    <h3 className="font-bold text-blue-950 shrink text-[18px] xl:text-[25px] text-center">Սեղմեք նշանի վրա իմանալու համար նշանակությունը</h3>
                    <div className="h-[3px] w-full flex-1 bg-blue-500 min-w-[15px] sd:min-w-[30px] sd:min-w-[100px] shrink"></div>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-10 gap-2">
                    {fil?.map((el) => (
                        <div className="cursor-pointer" key={el.id} onClick={() => setSelectedSign(el)}>
                            <div className="flex justify-center">
                                <img className="h-[70px] md:h-[100px] max-w-[80px] md:max-w-[120px]" src={el.img} alt="" />
                            </div>
                        </div>

                    ))}
                </div>
            </div>
            {selectedSign && (
                <SignData
                    title={selectedSign.title}
                    img={selectedSign.img}
                    description={selectedSign.description}
                    onClose={() => setSelectedSign(null)}
                />
            )}
        </>
    )
}

export default SignsInCategories