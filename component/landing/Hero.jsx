import { Link } from "react-router-dom";
import GedyLogo from "../../asset/GedyLogo.png";

export default function Hero() {
    return (
        <section className="relative mt-28 md:mt-15 grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12 rounded-card bg-ink px-5 py-8 sm:px-10 sm:py-12 lg:px-12 lg:py-14 overflow-hidden
        ">
    {/* LEFT CONTENT */}
            <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
    {/* Badge */}
                <span className="inline-flex items-center gap-2 rounded-full bg-orange px-4 py-2 text-xs font-semibold uppercase tracking-wider text-leaf">Explore Our City
                </span>
    {/* Heading */}
                <h1 className="mt-7 max-w-xl font-display font-black text-4xl leading-[1.1] text-leaf sm:text-5xl lg:text-6xl ">Make Everyday a Little<span className="text-sage/60">{" "}More Adventurous.</span>
                </h1>

    {/* Description */}
                <p className="mt-6 max-w-md text-sm sm:text-base leading-relaxed text-sand/65">
                    Discover new interests, try something different, challenge yourself, and collect every little achievement along the way.
                </p>
                {/* Buttons */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start ">
                    <Link to="/activities" className="group inline-flex items-center gap-3 rounded-full bg-orange-rizz px-6 py-3 text-sm font-semibold text-sand shadow-md shadow-plum/15 transition-all duration-300 hover:-translate-y-1 hover:bg-orange hover:shadow-lg">
                        Explore Activities
                        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                    </Link>
                    <Link to="/login" className="rounded-full border border-plum/15 bg-leaf hover:bg-sage hover:text-leaf px-6 py-3 text-sm font-display text-plum transition-all duration-300 hover:-translate-y-1">
                        Sign In
                    </Link>
                </div>

    {/* Divider */}
                <div className="mt-10 w-full max-w-md border-t border-leaf-deep/15"></div>

    {/* Highlights */}
                <div className="mt-6 grid grid-cols-3 w-full max-w-md gap-3 text-left">
                    <div>
                        <h3 className="font-heading font-bold text-sand">Discover</h3>
                        <p className="mt-1 text-xs text-butter/55">Find new interests</p>
                    </div>
                    <div className="border-x border-butter/15 px-3">
                        <h3 className="font-heading font-bold text-sand">Challenge</h3>
                        <p className="mt-1 text-xs text-butter/55">Try something new</p>
                    </div>
                    <div>
                        <h3 className="font-heading font-bold text-sand">Collect</h3>
                        <p className="mt-1 text-xs text-butter/55">Track your progress</p>
                    </div>
                </div>
            </div>
    {/* RIGHT IMAGE */}
            <div className="relative flex justify-center items-center py-8">
                <div className="absolute h-72 w-72 rounded-full bg-[#82966A]/20 blur-3xl" />
                    <div className="relative z-10 rounded-full border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-700 hover:rotate-6 hover:scale-105">
                        <img src={GedyLogo} alt="Gedy-Track Logo" className="w-48 rounded-full sm:w-64 lg:w-72" />
                        </div>
                    <div className="absolute bottom-0 right-0 rounded-2xl bg-[#E9E5D6] px-5 py-4 text-[#173D2D] shadow-xl -rotate-6 animate-[float_4s_ease-in-out_infinite]">
                            <p className="text-xs font-bold uppercase tracking-widest">Your next chapter</p>
                            <p className="font-display text-xl font-bold">Starts here.</p>
                        </div>
                    </div>
                
        </section>
    );
}
