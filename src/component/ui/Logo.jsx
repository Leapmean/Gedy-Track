import { Link } from "react-router-dom";
import GedyLogo from "../../asset/GedyLogo.png"


export default function Logo(){
    return(
        <Link to="/" 
            className="flex items-center gap-[clamp(5px,5vw,8px)]">
            <img 
            src={GedyLogo} 
            alt="GedyLogo" 
            className="w-[clamp(42px,3vw,52px)] object-contain rounded-[15px]" 
            />
            <span 
            className="font-heading font-bold text-sm text-plum">
                Gedy-Track
            </span>
            
        </Link>
    )
}