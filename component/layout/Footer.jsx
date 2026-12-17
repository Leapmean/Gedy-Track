import { Link } from "react-router-dom"
import Logo from "../ui/Logo"

export default function Footer(){

    return(

        <footer className="border-t-[0.20px] border-plum/75 w-full px-[clamp(10px,3vw,25px)] py-[clamp(10px,3vw,25px)] bg-sage grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
            <div className="flex flex-col gap-2">
            <Logo />
            <prep className="text-ink/50 font-sans text-sm">Walk, Enjoy every seconds of your life.<br></br>
                No need to go far away in here is enogh!</prep>
            </div>
            <div className="flex justify-end gap-[clamp(10px,3vw,20px)] items-center">
                <a href="#About" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">About</a>
                <a href="#world-activity" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">Event</a>
                <button to="/" className="hover:bg-yellow-green p-[clamp(4px,3vw,8px)] rounded-[10px]">Sign In</button>
                <button to="/" className="bg-orange-rizz text-leaf hover:bg-orange-mature  p-[clamp(4px,3vw,8px)] rounded-[10px]">Sign Up</button>
            </div>
            
        
        </footer>
    )
}