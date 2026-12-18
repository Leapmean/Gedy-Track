import { Link } from "react-router-dom";
import Logo from "../ui/Logo";



export default function NavBar(){
    return(
        
        <nav
            className="w-full fixed top-0 z-50 left-0 min-h-16 bg-cream border-b-[0.15px] border-ink/25 
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2
            items-center gap-y-2 p-[clamp(5px,5vw,10px)] font-heading">
            <Logo />
            
            <div className="flex justify-end gap-[clamp(10px,3vw,20px)] items-center">
            <a href="#About" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">About</a>
            <a href="#world-activity" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">Event</a>
            <Link to="/Signin" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">Sign In</Link>
            <Link to="/Signup" className="bg-orange-rizz text-leaf hover:bg-orange-mature  p-[clamp(4px,3vw,8px)] rounded-[10px]">Sign Up</Link>
            </div>
        </nav>
        
    )
}