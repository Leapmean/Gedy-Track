import { Link } from "react-router-dom";
import { Home, Compass, Activity, User} from "lucide-react";
import Logo from "../ui/Logo";

export default function NavBar(){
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
        
        <nav className="w-full fixed top-0 left-0 z-50 bg-cream border-b border-ink/20 font-heading">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-3 sm:px-6">
                <Logo />
                <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3">
                    {nav.map((item) => {
                        const Icon = item.icon;
                        return (
                            <Link key={item.label} to={item.to}className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition duration-300 hover:bg-yellow-green">
                                <Icon size={18} />
                                <span>{item.label}</span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </nav>
        
    )
}