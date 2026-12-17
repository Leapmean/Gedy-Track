import { WorldActivityData } from "../../data/landing";

export default function WorldActivity(){
    return(
        <section id="world-activity" className="bg-ink px-15 py-14 rounded-[30px]">
            <h1 className="font-bold text-5xl font-display text-shadow-md text-shadow-plum/25 transition-all duration-300 hover:-translate-y-2 text-butter ">Our recommendation activities.</h1>
            <p className="text-sand/75 text-md font-monospace mt-3 text-shadow-md text-shadow-plum/25 transition-all duration-300 hover:-translate-y-2">There are many activities that some times you haven't notice it yet.</p>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-3 ">
                {WorldActivityData.map((item) => {
                    return(
                        <article key={item.title} className="group relative h-64 overflow-hidden rounded-card bg-cover bg-center bg-no-repeat transition-all duration-500 hover:-translate-y-2 hover:shadow-xl " style={{backgroundImage: `url("${item.img}")`}}>
                        <div className="absolute inset-0 bg-gradient-to-t from-sage/75 via-sage/60 to-transparent"></div>
                        <div className="flex flex-col absolute bottom-0 right-0 left-0 z-10 px-3 py-4">
                            <h1 className="w-fit px-1 rounded-xl font-bold text-xs font-sans bg-orange-rizz text-sand hover:bg-orange-mature hover:-translate-y-2">{item.title}</h1>
                            <p className="text-sm text-leaf">{item.description}</p>
                        </div>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}