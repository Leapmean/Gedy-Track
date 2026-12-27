import { useState } from "react";
import { Link } from "react-router-dom";
import GedyLogo from "../../asset/GedyLogo.png"

export default function Hero(){
    const [username] = useState(
        localStorage.getItem("gedyUsername" || "Guest")
    );
    return(
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-3 bg-butter-deep rounded-[30px] overflow-hidden">
                <div className="py-10 px-8 space-y-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold uppercase tracking-wider text-sand">Today's Gentle Innovation</span>
                    <h1 className="font-display text-ink text-5xl mt-3">Hello, {username}!</h1>
                    <p className="font-sans text-plum/50 text-lg mt-3">Are you ready to discover something new today?</p>
                    <p className="mt-6 font-sans text-plum text-lg">Life is more than just following the same routine. There're always something new to discover.</p>
                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                        <Link to="/Discover" className="rounded-full border border-plum/15 bg-orange-rizz hover:bg-orange-mature hover:text-leaf px-6 py-3 text-sm font-display text-sand transition-all duration-300 hover:-translate-y-1">Explore Activity</Link>
                        <Link to="/Journey" className="rounded-full border border-plum/15 bg-leaf hover:bg-sage hover:text-leaf px-6 py-3 text-sm font-display text-plum transition-all duration-300 hover:-translate-y-1">Continue My Journey</Link>
                    </div>
                </div>
                <div className="relative flex justify-center items-center py-8">
                    <div className="absolute h-72 w-72 rounded-full bg-[#82966A]/20 blur-3xl" />
                        <div className="relative z-10 rounded-full border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-700 hover:rotate-6 hover:scale-105">
                            <img src={GedyLogo} alt="Gedy-Track Logo" className="w-48 rounded-full sm:w-64 lg:w-72" />
                        </div> 
                          
                </div>
            </div>
        </div>
    )
}