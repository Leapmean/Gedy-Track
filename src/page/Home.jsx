import { useState } from "react";
import Topbar from "../component/layout/TopBar";
import BottomBar from "../component/layout/BottomBar";
import Hero from "../component/home/Hero";
import Recommend from "../component/home/Recommend";
import Interest from "../component/home/Interest";

export default function Home(){
    const [username] = useState(
        localStorage.getItem("gedyUsername" || "Guest")
    );
    return(
        <div className="min-h-screen bg-cream flex flex-col">
            <Topbar />
            <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-5 py-10 pt-45 md:pt-25 sm:space-y-14">
                <Hero />
                <Interest />
                <Recommend />
            </main>
            <BottomBar />
        </div>
    )
}