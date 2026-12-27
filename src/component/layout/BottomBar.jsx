import { Link } from "react-router-dom";
import { Home, Compass, Activity, User} from "lucide-react";
import Logo from "../ui/Logo";

export default function BottomBar(){
    const nav = [
        {
            to:"/Home",
            label: "Home",
            icon: Home,
        },
        {
            to:"/Discover",
            label: "Discover",
            icon: Compass,
        },
        {
            to:"/Journey",
            label: "My Journey",
            icon: Activity,
        },
        {
            to:"/Profile",
            label: "My Profile",
            icon: User,
        }
    ]
    return(
        
        <footer className="border-t-[0.20px] border-plum/75 w-full bg-sage">
            <div className="mx-auto max-w-6xl px-4 py-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:items-center">
                <div className="flex flex-col items-center gap-3 sm:items-start">
                    <Logo />
                    <prep className="text-ink/50 font-sans text-sm">Walk, Enjoy every seconds of your life. <br></br>No need to go far away in here is enogh!</prep>
                </div>
                <div className="flex flex-wrap  justify-center gap-3 sm:justify-end">
                {   nav.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link key={item.label} to={item.to} className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-ink transition duration-300 hover:bg-yellow-green active:bg-yellow-green focus:bg-yellow-green">
                                <Icon size={16} />
                                <span>{item.label}</span>
                            </Link>
                            );
                        })}

                </div>
            </div>
            <div className="mt-8 border-t border-ink/15 pt-5 text-center text-xs text-ink/50">© {new Date().getFullYear()} Gedy-Track. All rights reserved.</div>
            </div>
        </footer>
        
    )
}