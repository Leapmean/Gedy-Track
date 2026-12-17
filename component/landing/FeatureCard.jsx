import { Feature } from "../../data/landing";

export default function FeatureCard(){
    return(
        <section>
            <h3 className="font-bold text-3xl font-heading text-shadow-md text-shadow-plum/25 transition-all duration-300 hover:-translate-y-2">There's more to discover.</h3>
            <p className="text-ink/75 text-md font-monospace mt-3 text-shadow-md text-shadow-plum/25 transition-all duration-300 hover:-translate-y-2">Four gentle ways that <b>Gedy-Track</b> help you to collect your every adventure.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mt-3">
                {Feature.map(({img, title, description, bg}) => {
                    return(
                        <article className={[ bg, "group relative overflow-hidden rounded-card border      border-ink/5 p-4 sm:p-5 shadow-md shadow-plum/50",
                            "flex items-center gap-4 sm:block",
                            "transform-gpu transition-all duration-500 ease-out",
                            "hover:-translate-y-2 hover:scale-[1.03] hover:rotate-[1deg]",
                            "hover:shadow-xl hover:shadow-plum/15",
                            "hover:border-plum/20",
                            "active:scale-[0.98]"].join(" ")}>
                                                    
                            <i className={[img, "relative z-10 text-3xl text-orange-rizz/75",
                            "transition-all duration-500 ease-out",
                            "group-hover:-translate-y-1 group-hover:rotate-12",
                            "group-hover:scale-125 group-hover:text-orange-mature"].join(" ")}>
                            </i>
                            <h1 className="font-heading text-orange-mature font-bold text-lg transition-all duration-300 group-hover:translate-x-1">{title}</h1>
                            <p className="text-orange-mature/75 text-sm">{description}</p>
                        </article>
                    )
                })}
            </div>
        </section>
    )
}