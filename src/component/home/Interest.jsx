import { interest } from "../../data/Home";


export default function Interest(){
    return(
        <section id="interest">
            <h1 className="font-display font-bold text-4xl text-plum">Explore by interest</h1>
            <div className="flex flex-wrap justify-between">
                <p className="text-plum/75">Choose a mood or curiousity to start your next small advanture.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                {interest.map(({name, text, Icon, iconBg}) =>
                {
                    return(
                        <article key={name} className="group relative flex flex-col bg-white border border-sage/70 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                            <div className={`grid h-10 w-10 place-items-center rounded-xl ${iconBg}`}><Icon size={22} />
                            </div>
                            <p className="font-display font-bold text-lg text-plum mb-2">{name}</p>
                            <p className="text-sm text-plum/65 leading-relaxed">{text}</p>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}