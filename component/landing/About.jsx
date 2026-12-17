import GedyLogo from "../../asset/GedyLogo.png"

export default function About(){
    return(
        <section id="About">
            <div className="px-[clamp(15px,4vw,30px)] py-10 sm:px-4 rounded-[30px]">
                <h1 className="text-sage font-display font-black text-4xl leading-[0.8] sm:text-3xl lg:text-5xl transition-all duration-300 hover:-translate-y-1">About Gedy-Track</h1>
                <p className="text-sage/75 mt-5 transition-all duration-300 hover:-translate-y-1">Get to know us</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2">
                <div className="px-5 py-7 border-r-4 border-ink/75 sm:border-0 flex items-center           justify-center ">
                    <img src={GedyLogo} alt="GedyLogo" className="relative z-10 rounded-full border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-700 hover:rotate-6 hover:scale-105" />
                </div>
                <div className=" ">
                    <h2 className="text-orange-mature text-4xl font-bold font-display relative z-10 rounded-[40px] border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-900 hover:rotate-6 hover:scale-105">Life is more than just following the same routine. There's always something new to discover.</h2>
                    <p className="text-orange-mature px-3 py-4 text-md relative z-10 rounded-[40px] border border-white/20 bg-white/10 p-5 backdrop-blur-sm shadow-2xl shadow-black/20 transition-transform duration-900 hover:rotate-6 hover:scale-105 mt-5">Gedy-Track is a lifestyle and activity discovery platform designed to encourage people to explore new interests, try different experiences, and make the most of their everyday lives. Whether it's painting, hiking, gardening, baking, or learning a new skill, we make it easier to discover activities that inspire you to step outside your comfort zone. Through daily and weekly challenges, activity tracking, and personal achievements, Gedy-Track helps turn small experiences into meaningful progress.</p>
                </div>
            </div>

            </div>

            <div className="flex flex-col items-center bg-plum px-10 py-18 rounded-[30px] mt-5">
                <h2 className="text-sage text-lg font-bold font-sans mt-3">Our Mission</h2>
                <h3 className="text-sand text-7xl text-center font-display">Make everday a chance to become more</h3>
                <p className="mt-3 text-sand px-[clamp(15px,3vw,30px)] py-4 rounded-[30px] text-xl font-display text-center">We believe personal growth doesn't always come from big achievements. Sometimes, it starts with trying something new, taking a small step, or discovering a hobby you never knew you would love.Our mission is to make everyday life more exciting by encouraging people to explore, experience, and grow at their own pace.</p>
            </div>
                
        </section>
    )
}