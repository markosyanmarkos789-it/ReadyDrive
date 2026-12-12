import { useNavigate } from "react-router-dom";
import signCategories from "../../data/SignsCategories.json";
import { container } from "../../db/Style";

type SignCategory = {
    id: number;
    url: string;
    title: string;
    description: string;
    img: string;
};


const CategoriesInSignsPage = () => {
    const navigate = useNavigate()
    const navigatefor = (url: string) => {
        navigate(`/signs/${url}`)
    }
    const categories = signCategories as SignCategory[]
    return (
        <div className="py-6">
            <div className={`${container}`}>
                <div className="flex justify-center items-center gap-4 sd:gap-8 pb-[30px]">
                    <div className="h-[3px] w-full flex-1 bg-blue-500 min-w-[15px] sd:min-w-[30px] sd:min-w-[100px] shrink"></div>
                    <h3 className="font-bold text-blue-950 shrink text-[18px] xl:text-[25px] text-center">Ճանապարհային նշանները բաժանվում են 8 խմբի</h3>
                    <div className="h-[3px] w-full flex-1 bg-blue-500 min-w-[15px] sd:min-w-[30px] sd:min-w-[100px] shrink"></div>
                </div>
                <div className="grid grid-cols-1 gap-6 sd:grid-cols-2 xl:grid-cols-4">
                    {categories.map((el) => (
                        <div
                            key={el.id}
                            className="flex flex-col rounded-xl border border-blue-100 bg-[#f5f8fe] p-4"
                        >
                            <div className="flex sd:min-h-[56px] items-start gap-2.5">
                                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                                    {el.id}
                                </span>
                                <h3 className="text-base lg:text-[18px] font-semibold leading-snug text-slate-900">
                                    {el.title}
                                </h3>
                            </div>

                            <div className="my-3 flex max-h-25 min-h-25 w-full items-center justify-center">
                                <img
                                    src={el.img}
                                    alt={el.title}
                                    className="max-h-full max-w-full object-contain"
                                />
                            </div>
                            <div>
                                <p className="text-center text-sm leading-relaxed text-slate-600">
                                    {el.description}
                                </p>
                            </div>
                            <div className="flex mt-[10px] sd:h-full justify-center">
                                <button
                                    type="button"
                                    onClick={() => navigatefor(el.url)}
                                    className="group mt-auto inline-flex items-center justify-center gap-2 self-center rounded-full bg-gradient-to-r from-[#0b5ed7] to-[#084298] px-6 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:from-[#0a58ca] hover:to-[#06357a] hover:shadow active:scale-[0.98] cursor-pointer"
                                >
                                    <span>Դիտել նշանները</span>
                                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                                        <i className="fa-solid fa-arrow-right-long"></i>
                                    </span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default CategoriesInSignsPage