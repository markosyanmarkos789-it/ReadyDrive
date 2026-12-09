import hero from "../../../assets/HeroImages/HeroImage.webp"
import { container } from "../../../db/Style"
import HeroContext from "./HeroContext"

const HeroSection = () => {
    return (
        <div className="anim animate__fadeInUp z-9 h-[80vh] sd:h-[90vh] bg-no-repeat bg-[64%_70%] bg-cover" style={{backgroundImage:`linear-gradient(to right, rgba(255,255,255,0.8), rgba(255,255,255,0), transparent), url(${hero})`}}>
            <div className={`${container} h-full`}>
                <HeroContext />
            </div>
        </div>
    )
}

export default HeroSection